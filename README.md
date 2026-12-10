# Marcelo Lima · Landing pages de Mentoria e Assessoria em Leilões

Dois sites separados, cada um com **uma única oferta** e um único objetivo: levar a pessoa ao **diagnóstico gratuito no WhatsApp**.

| Site | Pasta | Oferta | Roda em |
| --- | --- | --- | --- |
| Mentoria | `apps/mentoria` | Mentoria em Leilões, R$ 6.000, 5 vagas | http://localhost:3000 |
| Assessoria | `apps/assessoria` | Assessoria em Leilões, R$ 10.000 | http://localhost:3001 |

O que é igual nos dois (cores, fontes, botões, layout das seções, contato, dados do Marcelo, simulação) fica em `packages/base`, para não precisar mudar duas vezes.

```
apps/
  mentoria/     ← site da Mentoria (Next.js)
    app/page.tsx         ordem das seções
    content/pagina.ts    TODO o texto da página
    public/img/          logo, imagem de compartilhamento (og.jpg), foto
  assessoria/   ← site da Assessoria (mesma estrutura)
packages/
  base/         ← compartilhado pelos dois
    theme.css            cores e fontes
    components/secoes.tsx  seções da landing page (hero, dor, preço, FAQ...)
    components/ui.tsx      botões, títulos, ícones
    content/contato.ts     WhatsApp e Instagram
    content/marcelo.ts     nome, credencial e foto do Marcelo
    content/simulacao.ts   simulação de números
```

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo. Na raiz do repositório:

```bash
npm install            # uma vez só, instala os dois sites
npm run dev:mentoria   # http://localhost:3000
npm run dev:assessoria # http://localhost:3001
```

Em modo dev aparece uma **faixa amarela** no topo com os placeholders que faltam preencher (ela nunca aparece no site publicado).

Para testar a versão final: `npm run build` (gera os dois).

## Roteiro de cada página (fluxo de landing page)

Sem menu de navegação: só logo e botão de CTA no topo, barra de CTA fixa no celular e botão do WhatsApp no computador.

**Mentoria:** faixa de urgência (5 vagas) → hero com promessa e CTA → dor → os 4 erros e o custo de errar → CTA → o que você leva → simulação → é/não é para você → quem é o Marcelo → depoimentos → preço e vagas → como funciona o diagnóstico → FAQ → CTA final.

**Assessoria:** faixa de urgência → hero com promessa e CTA → dor → sozinho x com assessoria → as 5 etapas → CTA → o custo de errar → simulação → é/não é para você → quem é o Marcelo → depoimentos → preço → como funciona o diagnóstico → FAQ → CTA final.

Para mudar a ordem, mexa em `apps/<site>/app/page.tsx`. Para mudar texto, `apps/<site>/content/pagina.ts`.

Obs.: nos valores em reais aparece `R$ 400.000`. O ` ` é um espaço que não quebra linha, para o “R$” nunca ficar sozinho no fim da linha.

## Placeholders para preencher antes de divulgar

- [ ] Número do WhatsApp e Instagram: `packages/base/content/contato.ts`
- [ ] Foto do Marcelo: salvar `public/img/marcelo.jpg` nos dois sites e em `packages/base/content/marcelo.ts` trocar `foto: null` por `foto: "/img/marcelo.jpg"`
- [ ] Domínio de cada site: `site.url` em `apps/<site>/content/pagina.ts`
- [ ] Depoimentos reais: `depoimentos` em `apps/<site>/content/pagina.ts` e `mostrar: true`
- [ ] Mentoria: formato, duração e datas da turma
- [ ] Validar as respostas do FAQ com o Marcelo

Quando terminar um item, apague a linha em `placeholdersPendentes` (`apps/<site>/content/pagina.ts` ou `placeholdersCompartilhados` em `packages/base/content/contato.ts`).

Regra de conteúdo: **não mencionar tempo de experiência do Marcelo.**

## Publicar na Vercel (dois projetos, um repositório)

Faça isto **duas vezes**, uma para cada site:

1. Em https://vercel.com: **Add New → Project** e escolha o repositório `marcelo-lima-landing`.
2. Em **Root Directory**, clique em *Edit* e escolha `apps/mentoria` (na segunda vez, `apps/assessoria`).
3. Dê um nome ao projeto (ex.: `marcelo-mentoria` e `marcelo-assessoria`) e clique em **Deploy**.
4. Domínio próprio: **Project → Settings → Domains** (ex.: `mentoria.seudominio.com.br` e `assessoria.seudominio.com.br`).

Cada push na `main` publica os dois sites de novo. Cada PR ganha um link de pré-visualização para cada site.
