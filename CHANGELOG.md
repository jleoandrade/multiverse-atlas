# Histórico de versões

O número da versão fica em `package.json` e no nome do zip (`multiverse-atlas-vX.Y.Z.zip`).
X muda em reformulações grandes, Y quando entra conteúdo novo e Z em correções.

## v2.0.2 — 27 nov 2026
- Rodapé: “Guia feito por fã” (EN “Fan-made guide”, ES “Guía hecha por un fan”).
- Página Sobre: “feito por um fã”; a seção Autor fica só com “Criado e mantido por Jorge Andrade.”.
- Segurança, após revisão do código:
  - Cabeçalhos de segurança na Vercel: Content-Security-Policy sem scripts inline, proteção contra o site ser exibido dentro de outros sites (exceto a página /embed/, feita para isso), HSTS, Permissions-Policy, Cross-Origin-Opener-Policy, nosniff e Referrer-Policy.
  - Nenhum script inline: a configuração de cada página virou um bloco JSON e o script de início foi para `assets/boot.js`.
  - IDs vindos do endereço (`?t=`, `?follow=`, `#t-`, `#c-`) só abrem itens que existem de verdade; a prévia ignora âncoras com caracteres inválidos.
  - Links das fontes passam a ser validados (só https) e escapados; ganham `noreferrer`.
  - `og-jobs.json`, que trazia caminhos do computador local, não fica mais dentro de `dist/`.

## v2.0.1 — 27 nov 2026
- Rodapé: “Guia feito por Jorge Andrade”, nos 3 idiomas.
- Página Sobre: a linha de contato com e-mail foi trocada pelo crédito do autor.
- Dados estruturados do guia do filme: autor Jorge Andrade.
- Projeto pronto para o GitHub (`.gitignore`) e histórico de versões.

## v2.0.0 — 27 nov 2026
- Os 6 modelos de mapa à escolha: pergunta na 1ª visita, depois abas; a escolha fica salva. Links `?view=` e `?follow=`.
- Rolagem corrigida: o mapa de metrô só captura gestos em tela cheia.
- 164 fichas de personagem nos 3 idiomas e “Siga um personagem” nos 6 modelos.
- 100 títulos (novos: Vingadores: Ultimato Encore, Seu Amigão da Vizinhança T2, X-Men ’97 T3).
- Fatos verificados em 27 nov 2026; em português, o título nacional Vingadores: Doutor Destino e a estreia de 16 dez no Brasil.
- 816 páginas e 816 imagens de compartilhamento.

## v1.0.0 — 2 out 2026
- Primeira versão: mapa de metrô, guia do filme, ordem para assistir, multiverso, lançamentos, checklist e uma página por título (97 títulos), nos 3 idiomas.
