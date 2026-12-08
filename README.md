# FAS Advocacia — site institucional

Site estático (HTML + CSS + JavaScript puro), sem build, sem dependências, sem `npm install`.

## Rodar localmente

Abra `index.html` no navegador, ou sirva a pasta com Python (recomendado, URLs relativas funcionam melhor):

```powershell
cd "C:\Users\josue\Downloads\Nova pasta (17)\site"
python -m http.server 8000
```

Acesse: http://localhost:8000

## Publicar

Qualquer hospedagem estática serve: GitHub Pages, Netlify Drop, Vercel, Cloudflare Pages.
Basta enviar o conteúdo da pasta `site/` (o `index.html` na raiz).

Antes de publicar, veja **Dados pendentes** abaixo e troque o domínio em `robots.txt`,
`sitemap.xml`, `<link rel="canonical">` e Open Graph.

## Estrutura

```
site/
├── index.html          # conteúdo e estrutura semântica
├── styles.css          # design system, responsividade, motion
├── script.js           # menu, reveal, parallax, validação e WhatsApp
├── assets/
│   ├── fabi.webp       # retrato institucional (216 KB)
│   ├── principal.webp  # balança dourada (148 KB)
│   ├── logo.webp       # monograma FAS (63 KB)
│   └── favicon.png     # 12 KB
├── robots.txt
└── sitemap.xml
```

Imagens convertidas de PNG para WebP com Pillow: **9,3 MB → 439 KB**.

## Dados pendentes — substituir antes de publicar

Todos os abaixo estão marcados no código com `placeholder` ou comentário `PENDENTE`.
**Nenhuma credencial, prazo ou resultado foi inventado.**

| # | Onde | O que preencher |
|---|------|-----------------|
| 1 | `script.js` → `CONFIG.whatsapp` | Número real em formato `55DDDNUMEROS` (sem espaços, sem `+`) |
| 2 | `index.html` → contato e rodapé | Texto do telefone/WhatsApp exibido |
| 3 | `index.html` → contato | E-mail real (hoje `contato@fasadvocacia.com.br`) |
| 4 | `script.js` → `CONFIG.email` | E-mail real |
| 5 | `index.html` → seção Sobre | Formação acadêmica |
| 6 | `index.html` → seção Sobre | Especializações |
| 7 | `index.html` → seção Sobre e rodapé | OAB/UF e número de inscrição |
| 8 | `index.html` → contato | Cidade/UF e endereço profissional, se aplicável |
| 9 | ~~`index.html` → `<head>`~~ | ~~Domínio real~~ ✅ Configurado para `https://josue2016-del.github.io/fas-advocacia/`. Se comprar um domínio próprio, trocar canonical/OG/JSON-LD/robots/sitemap |
| 10 | `index.html` → JSON-LD | Atualizar telefone, e-mail e endereço com os dados reais |

## Formulário

O formulário valida nome, telefone, e-mail, área e mensagem, exige consentimento,
tem honeypot contra spam e **abre o WhatsApp com a mensagem pronta**. Nenhum dado é
armazenado ou enviado para servidor. Para usar e-mail em vez de WhatsApp, troque o
`submit` em `script.js` por uma chamada a um serviço como Formspree.

## Decisões de implementação

- **Stack estática**: o ambiente travava com processos Node (shadcn MCP crashou com OOM), então não há build step, framework nem dependências.
- **Direção visual**: `prompt.txt` (mais recente) para paleta/motion; `PRD.txt` para estrutura, ética/OAB e SEO.
- **Hero**: apenas o retrato da advogada, sem linha dourada ao lado. A logo fica pequena no header (topo-esquerdo) e no rodapé.
- **Imagem limpa**: `fabi.webp` foi reprocessado do PNG original — alpha endurecido (franja removida, sujeito opaco) e recorte no bbox. 1.031.367 px opacos / 506.146 px transparentes. Gerado por `_clean_fabi.py` na pasta raiz. A frase "Compromisso com seus direitos." fica em linha própria, com revelação editorial da esquerda para a direita + traço dourado de 96px — sem brilho exagerado.
- **Sobre**: balança dourada (`principal.webp`) em vez de repetir a foto da advogada.
- **Hover**: ao passar o mouse nos cards, borda dourada e luz dourada que segue o cursor (`--mx`/`--my` via JS, `transform`/`opacity` via CSS). Desligado em telas de toque e com `prefers-reduced-motion`.
- **Motion**: apenas `transform`/`opacity`, `IntersectionObserver`, light sweep lento e parallax sutil. Tudo desligado com `prefers-reduced-motion`.
- **Acessibilidade**: skip link, focus visível, labels, `aria-live`, contraste verificado, alvos de toque ≥ 44px.
- **Ética**: sem promessas de resultado, sem depoimentos, sem credenciais inventadas, aviso institucional no rodapé.

## Revisão recomendada

O conteúdo deve ser revisado pela advogada antes da publicação, conforme o PRD
(Estatuto da Advocacia, Código de Ética e Disciplina da OAB e Provimento 205/2021).
