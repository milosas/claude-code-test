# n8n Workflow Konfigūracija

## Žingsnis 1: Sukurti Webhook Node

1. Atidaryti n8n ir sukurti naują workflow
2. Pridėti **Webhook** node:
   - HTTP Method: `POST`
   - Path: `image-process`
   - Response Mode: `Last Node`
3. Nukopijuoti webhook URL ir įdėti į `App.jsx` failą (pakeisti `N8N_WEBHOOK_URL` konstantą)

## Žingsnis 2: Pridėti AI Klasifikaciją

Pridėti **OpenAI** node (arba kitą AI providerį):

### OpenAI Vision nustatymai:
- Resource: `Chat`
- Operation: `Complete`
- Model: `gpt-4o` arba `gpt-4o-mini`
- Messages:
  - Role: `User`
  - Content Type: `Image`
  - Image: `{{ $json.image }}`
  - Text:

```
Klasifikuok šią nuotrauką į vieną iš kategorijų:
- Gamta (peizažai, augalai, gyvūnai)
- Žmonės (portretai, grupės)
- Maistas
- Architektūra (pastatai, interjerai)
- Transportas
- Kita

Atsakyk JSON formatu: {"category": "kategorija", "confidence": 0.95, "description": "trumpas aprašymas"}
```

## Žingsnis 3: Vaizdo Redagavimas

Pridėti **Edit Image** node:

1. Operation: `Resize`
   - Width: `800`
   - Height: `600`
   - Option: `Contain` (išlaikyti proporcijas)

2. Arba naudoti išorinį API (pvz., Cloudinary, ImageKit):
   - Pridėti **HTTP Request** node
   - Siųsti nuotrauką į redagavimo API
   - Gauti apdorotą nuotrauką atgal

## Žingsnis 4: Respond to Webhook

Pridėti **Respond to Webhook** node:

Atsakymo formatas:
```json
{
  "category": "{{ $node['OpenAI'].json.category }}",
  "processedImage": "data:image/jpeg;base64,{{ $node['Edit Image'].binary.data.toString('base64') }}",
  "metadata": {
    "originalSize": "{{ $node['Webhook'].json.filename }}",
    "processedAt": "{{ $now.toISOString() }}",
    "confidence": "{{ $node['OpenAI'].json.confidence }}"
  }
}
```

## Pilna Workflow Schema

```
[Webhook]
    ↓
[OpenAI - Klasifikacija]
    ↓
[Edit Image - Resize]
    ↓
[Respond to Webhook]
```

## CORS Konfigūracija

Jei naudojate n8n self-hosted, pridėkite CORS nustatymus:

1. Aplinkos kintamieji:
```
N8N_CORS_ALLOWED_ORIGINS=http://localhost:5173
```

2. Arba nginx/reverse proxy konfigūracijoje:
```
add_header Access-Control-Allow-Origin "http://localhost:5173";
add_header Access-Control-Allow-Methods "GET, POST, OPTIONS";
add_header Access-Control-Allow-Headers "Content-Type";
```

## Testavimas

1. Paleisti React app: `npm run dev`
2. Aktyvuoti n8n workflow (toggle "Active")
3. Įkelti nuotrauką per landing page
4. Patikrinti n8n execution log

## Alternatyvūs AI Provideriai

- **Anthropic Claude**: Vision galimybės
- **Google Gemini**: Multimodal modelis
- **Replicate**: Įvairūs vaizdo apdorojimo modeliai
- **Hugging Face**: Nemokama klasifikacija
