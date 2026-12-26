# Finance — PWA

Controle financeiro pessoal (HTML/JS offline) com suporte a instalação no Android/Chrome.

## Como publicar (recomendado)

### Opção A — GitHub Pages
1. Crie um repositório no GitHub.
2. Envie **todo o conteúdo desta pasta** (`index.html`, `sw.js`, `manifest.json`, ícones).
3. Em Settings → Pages → Source: branch `main` / root.
4. Abra `https://SEU_USUARIO.github.io/NOME_REPO/` no **Chrome** do celular.
5. Menu ⋮ → **Instalar app** ou **Adicionar à tela inicial**.

### Opção B — Netlify / Cloudflare Pages
Arraste esta pasta no deploy. Use o URL HTTPS gerado.

## Importante
- PWA **não instala** a partir de `file://` ou `content://` (limitação do navegador).
- Dados ficam no aparelho (localStorage + cifra AES-GCM se configurou senha).
- Na 1ª abertura online, o service worker cacheia o app para uso offline.

## Arquivos
- `index.html` — aplicativo completo
- `chart.umd.min.js` — Chart.js 4.4.1 (gráficos sem internet)
- `sw.js` — service worker (cache offline)
- `manifest.json` — metadados de instalação
- `icon-192.png` / `icon-512.png` — ícones Android
- `apple-touch-icon.png` — iOS “Adicionar à tela de início”
