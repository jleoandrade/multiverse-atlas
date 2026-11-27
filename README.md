# Atlas do Multiverso — site trilíngue (EN · PT · ES)

Mapa interativo do multiverso Marvel, com uma página indexável para cada título em cada idioma.
Fatos verificados em 27 de novembro de 2026.

## O que tem aqui

| Pasta / arquivo | Para que serve |
|---|---|
| `dist/` | **O site pronto.** É só publicar esta pasta. |
| `data/titles.mjs` | Os 100 títulos (títulos nos 3 idiomas, sinopse, por que importa, pós-créditos, conexões). `dloc` guarda datas por idioma (ex.: estreia no Brasil). |
| `data/characters.mjs` | As 164 fichas de personagem. **Gerado** por `tools/chars.mjs` a partir de `research/chars_c*.json` (a pesquisa) mais as correções listadas no próprio script — corrija lá e rode `node tools/chars.mjs`. |
| `data/ui.mjs` | Textos dos 6 modelos de mapa, do seletor, de “Siga um personagem” e das fichas. |
| `data/i18n.mjs` | Textos das páginas-guia, do FAQ, das fontes e dos metadados de SEO. |
| `src/styles.css`, `src/app.js` | Visual e interatividade (6 modelos, filtros, personagens, checklist, contagem). Sem frameworks. |
| `build.mjs` | Gera todas as páginas, sitemap, robots, dados estruturados, manifest, llms.txt. `--preview` gera a prévia em arquivo único. |
| `og.py` | Gera as 816 imagens de compartilhamento (1200×630) e os ícones. |

**Páginas geradas (816 + embed + 404):** início com o mapa, guia do filme, ordem para assistir, personagens, multiverso explicado, lançamentos, checklist, sobre/imprensa — mais uma página por título e uma por personagem — tudo em `/`, `/pt/` e `/es/`.

### Os 6 modelos de mapa
Vertical, Metrô em tela cheia, Raias, Órbita, História e Eras. Na primeira visita, a página inicial pergunta qual a pessoa prefere; depois os seis viram abas e a escolha fica salva no navegador. Links diretos: `?view=metro` (ou `vertical`, `lanes`, `orbit`, `story`, `eras`) e `?follow=loki` para já chegar seguindo um personagem. O mapa de metrô só captura roda, arrasto e pinça em tela cheia — a página nunca fica presa.

## Publicar (5 minutos)

O preview dentro do Claude é privado e **não é indexado pelo Google**. Para aparecer em buscas, o site precisa estar no seu domínio.

**Opção A — Vercel (recomendada)**
1. Instale o Node 18+ e rode, dentro de `dist/`: `npx vercel --prod`
2. No painel da Vercel, em *Settings → Domains*, conecte seu domínio.

**Opção B — Netlify sem linha de comando:** arraste a pasta `dist/` para app.netlify.com/drop.

### Antes de publicar: troque o domínio
O site foi gerado com o endereço provisório `https://multiverse-atlas.vercel.app`. Esse endereço aparece no sitemap, nas tags canônicas e no hreflang — precisa ser o seu:

```bash
npm install
pip install playwright && python3 -m playwright install chromium   # só na primeira vez
SITE_URL=https://www.seudominio.com npm run build
```


## Versões
Versão atual: **2.0.2**. O histórico está em `CHANGELOG.md`, e o número fica em `package.json`.
Cada entrega vem num zip com o número no nome, como `multiverse-atlas-v2.0.2.zip`. Regra: o primeiro número muda em reformulações grandes, o segundo quando entra conteúdo novo e o terceiro em correções.
No GitHub Desktop, depois do Push, dá para marcar a versão: aba History › botão direito no último commit › Create Tag › `v2.0.2`.

## Atualizar o conteúdo
1. Edite `data/titles.mjs` (e `data/i18n.mjs` / `data/ui.mjs` se mudar algum texto). Para personagens, edite `tools/chars.mjs` e rode `node tools/chars.mjs`.
2. Atualize `LAST_VERIFIED` no fim de `data/titles.mjs`.
3. Rode `npm run build` e publique `dist/` de novo.

Momentos que pedem atualização imediata: novo anúncio de elenco, mudança de data, a estreia (16/12/2026 no Brasil, 18/12 nos EUA) e as semanas seguintes — quando o filme sair, o status dos personagens e as cenas pós-créditos precisam ser revistos.

## Segurança
O site é estático: não tem servidor, banco de dados, login, formulário que envie dados, cookies nem rastreadores. O que fica salvo (modelo de mapa escolhido e checklist) fica só no navegador da pessoa.

O `dist/vercel.json` envia cabeçalhos de segurança em todas as páginas:
- **Content-Security-Policy:** só carrega scripts, estilos, fontes e imagens do próprio site; nenhum script inline.
- **Proteção contra clickjacking:** nenhuma página pode ser exibida dentro de outro site, exceto `/embed/`, `/pt/embed/` e `/es/embed/`, que existem para isso.
- **HSTS, Permissions-Policy, Cross-Origin-Opener-Policy, X-Content-Type-Options e Referrer-Policy.**

Depois de publicar, confira em securityheaders.com (digite o endereço do site). Se usar a Netlify em vez da Vercel, o `netlify.toml` tem os mesmos cabeçalhos, menos a proteção contra exibição em outros sites, porque a Netlify não permite abrir exceção para a página de incorporação.

Regras para manter: textos novos entram nos arquivos de `data/` e passam pelo escape do `build.mjs`; não cole scripts de terceiros (analytics, anúncios) sem ajustar a Content-Security-Policy; links de fontes precisam ser `https://`.

## Lançamento de SEO — checklist
- [ ] **Google Search Console:** adicione o domínio, verifique por DNS e envie `https://SEU-DOMINIO/sitemap.xml`.
- [ ] **Bing Webmaster Tools:** importe do Search Console (o Bing também alimenta DuckDuckGo e buscadores com IA).
- [ ] Teste uma página de título e o guia do filme no **Teste de pesquisa aprimorada** do Google (dados estruturados: Movie, TVSeries, FAQ, ItemList, BreadcrumbList).
- [ ] Rode o **PageSpeed Insights** na home em celular.
- [ ] Compartilhe um link no WhatsApp/X para conferir a imagem de prévia.

### O que já está feito no código
- Página estática real para cada título em cada idioma (o Google lê o texto sem precisar de JavaScript).
- `hreflang` entre EN, PT-BR e ES + `x-default`, canônicas, sitemap com alternâncias de idioma.
- Títulos e descrições escritos para buscas reais: “o que assistir antes de Vingadores: Doutor Destino”, “ordem para assistir Marvel”, “orden para ver Marvel”, “Marvel watch order”.
- Dados estruturados (Schema.org), Open Graph e Twitter Cards com imagem própria por página.
- `llms.txt` para buscadores de IA; manifest para instalar como app; fontes hospedadas no próprio site.
- Sem anúncios, sem rastreadores, sem cadastro — páginas leves.

## Para aparecer em sites de notícias
Ninguém garante posição no Google ou cobertura da imprensa; o que aumenta muito a chance:
- **Widget incorporável:** a página *Sobre* traz o código `<iframe>` do mapa. Ofereça-o a sites e blogs de cultura pop — cada incorporação gera um link de volta.
- **Kit de imprensa:** a descrição curta está na página *Sobre*, nos 3 idiomas.
- **Timing:** divulgue nas semanas de trailer e de estreia, quando jornalistas procuram “o que ver antes de Vingadores: Doutor Destino”.
- **Comunidades:** r/marvelstudios, r/MCUTheories, grupos e fóruns brasileiros e latino-americanos — leia as regras de autopromoção de cada um antes de postar.
- **Atualidade:** mantenha a data “Fatos verificados em…” sempre recente; páginas atualizadas ganham preferência em temas de lançamento.

## Avisos
Guia feito por Jorge Andrade, sem vínculo com Marvel, Disney, Sony ou Warner Bros. Discovery. O site não usa pôsteres, logos ou arte oficial — só texto, linhas e formas originais. Evite usar “Marvel” no nome do domínio para não ter problema de marca registrada.
