"""Import public portraits by supplied Lattes IDs; preserve existing images on failure."""
import base64
import hashlib
import io
import json
import pathlib
import re
import urllib.request
import urllib.error
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parents[1]
URL = 'https://busca-cv-lattes-api.cnpq.br/busca-textual-api/v1/foto-perfil/'
IDS = {'lucas': '2335475405623609', 'wesley': '5509610744649925',
       'adriana': '1592264167514623', 'elton': '9102409359799540'}
MAX = 5_000_000

def fetch(identifier):
    request = urllib.request.Request(URL + identifier, headers={
        'Accept': 'image/*, application/json',
        'User-Agent': 'Matrix-Lab-TCC/1.0 (public academic portraits)'
    })
    try:
        with urllib.request.urlopen(request, timeout=15) as response:
            mime = response.headers.get_content_type()
            raw = response.read(MAX + 1)
            print(identifier, 'HTTP', response.status, mime, len(raw), 'bytes')
            if len(raw) > MAX:
                raise ValueError('response too large')
    except urllib.error.HTTPError as exc:
        print(identifier, 'HTTP', exc.code)
        if exc.code in (404, 204):
            return None
        raise
    if not raw:
        return None
    if mime == 'application/json':
        value = json.loads(raw)
        if value is None or value == {}:
            return None
        if isinstance(value, dict):
            value = next((value[k] for k in ('foto', 'fotoPerfil', 'imagem', 'base64', 'data') if isinstance(value.get(k), str)), None)
        if not isinstance(value, str):
            return None
        if value.startswith('data:image/'):
            value = value.split(',', 1)[1]
        raw = base64.b64decode(value, validate=True)
    elif not mime.startswith('image/'):
        print(identifier, 'not an image response')
        return None
    with Image.open(io.BytesIO(raw)) as image:
        image.verify()
    with Image.open(io.BytesIO(raw)) as image:
        image = ImageOps.exif_transpose(image).convert('RGB')
        if min(image.size) < 64 or max(image.size) > 4096:
            return None
        image.thumbnail((320, 320), Image.Resampling.LANCZOS)
        digest = hashlib.sha256(image.tobytes()).hexdigest()
        print(identifier, 'decoded', image.size, 'pixel hash', digest[:16])
        result = io.BytesIO()
        image.save(result, format='WEBP', quality=90, method=6)
        return digest, result.getvalue()

def main():
    # Compare against a non-existent ID to reject generic placeholder images.
    try:
        sentinel = fetch('0000000000000000')
    except urllib.error.HTTPError as exc:
        if exc.code in (400, 404, 422):
            sentinel = None
        else:
            print('Could not validate placeholder response; keeping existing portraits:', exc)
            return
    except Exception as exc:
        print('Could not validate placeholder response; keeping existing portraits:', exc)
        return
    candidates = {}
    for name, identifier in IDS.items():
        try:
            item = fetch(identifier)
            if item and (not sentinel or item[0] != sentinel[0]):
                candidates[name] = item
            else:
                print(name, 'no validated portrait')
        except Exception as exc:
            print(name, 'preserved:', type(exc).__name__, str(exc))
    approved = []
    for name, (digest, image) in candidates.items():
        if sum(item[0] == digest for item in candidates.values()) != 1:
            print(name, 'duplicate/placeholder; preserved')
            continue
        path = ROOT / 'src/assets/committee' / (name + '.webp')
        if path.read_bytes() != image:
            path.write_bytes(image)
            approved.append(name)
            print(name, 'imported from Lattes', URL + IDS[name])
    if not approved:
        print('No replacement made.')
        return
    committee = ROOT / 'src/features/committee.js'
    source = committee.read_text(encoding='utf-8')
    # Preserve the full profile and accordion layout. Record provenance per person.
    names = ', '.join({'lucas':'Lucas', 'wesley':'Wesley', 'adriana':'Adriana', 'elton':'Elton'}[n] for n in approved)
    old = 'Fotografias fornecidas pelo autor, com autorização de republicação informada. A consulta direta ao Lattes não permitiu confirmar ou obter outros retratos.'
    new = 'Fotografias obtidas do Lattes nesta importação: ' + names + '. Demais retratos preservados conforme fornecimento anterior e autorização de republicação informada.'
    if old in source:
        source = source.replace(old, new)
        committee.write_text(source, encoding='utf-8')
    index = ROOT / 'index.html'
    source = index.read_text(encoding='utf-8')
    index.write_text(source.replace('V1.0.2', 'V1.0.3'), encoding='utf-8')
    print('Imported:', names)

if __name__ == '__main__':
    main()
