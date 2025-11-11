# n8n Form Submission

Aplicatie React pentru trimiterea formularului către n8n și precompletarea automată a PDF-urilor.

## Instalare

```bash
npm install
```

## Rulare în modul development

```bash
npm run dev
```

## Build pentru producție

```bash
npm run build
```

## Integrare cu n8n

Pentru a integra formularul cu n8n:

1. Creează un webhook în n8n
2. Actualizează URL-ul webhook-ului în `src/components/Form.jsx` (linia comentată)
3. Configurează workflow-ul n8n pentru a procesa datele și a genera PDF-ul

## Structura proiectului

```
├── src/
│   ├── components/
│   │   ├── Form.jsx       # Componenta principală a formularului
│   │   └── Form.css       # Stiluri pentru formular
│   ├── App.jsx            # Componenta principală
│   ├── App.css            # Stiluri globale
│   ├── main.jsx           # Punctul de intrare
│   └── index.css          # Reset CSS
├── index.html
├── package.json
└── vite.config.js
```

