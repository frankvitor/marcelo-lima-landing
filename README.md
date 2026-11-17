# Marcelo Lima · Landing page de Mentoria e Assessoria em Leilões

Página única com as duas ofertas lado a lado (“quero aprender” x “quero que façam por mim”), feita em **Next.js + Tailwind CSS**.

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Em modo dev aparece uma **faixa amarela** no topo listando os placeholders que ainda faltam preencher (ela nunca aparece no site publicado).

Para testar a versão final: `npm run build && npm start`.

## Onde editar os textos

Todo o texto fica na pasta `content/`, separado do layout:

| Arquivo | O que tem |
| --- | --- |
| `content/site.ts` | **WhatsApp, Instagram**, título/descrição para Google e redes, mensagens automáticas do WhatsApp |
| `content/compartilhado.ts` | Hero, dores, erros, simulação, diagnóstico gratuito |
| `content/ofertas.ts` | Mentoria e Assessoria (preço, entregáveis, processo, para quem é/não é) |
| `content/sobre.ts` | Seção do Marcelo (e a foto) |
| `content/depoimentos.ts` | Depoimentos (escondidos até `mostrar: true`) |
| `content/faq.ts` | Perguntas frequentes |

Obs.: nos valores em reais aparece `R$ 400.000`. O ` ` é um espaço que não quebra linha, para o “R$” nunca ficar sozinho no fim da linha. Pode manter esse padrão ao trocar valores.

Cores e fontes ficam em `app/globals.css` (bloco `@theme`). As seções ficam em `components/sections/`, e a ordem delas na página em `app/page.tsx`.

## Placeholders para preencher antes de divulgar

- [ ] Número do WhatsApp: `content/site.ts` → `contato.whatsapp` (só dígitos, com 55 + DDD)
- [ ] Instagram: `content/site.ts` → `contato.instagram`
- [ ] Foto do Marcelo: salvar em `public/img/marcelo.jpg` e em `content/sobre.ts` trocar `foto: null` por `foto: "/img/marcelo.jpg"`
- [ ] Depoimentos reais: `content/depoimentos.ts` e `mostrar: true`
- [ ] Domínio final: `content/site.ts` → `site.url`
- [ ] Validar as respostas do FAQ com o Marcelo

Quando terminar um item, apague a linha correspondente em `placeholdersPendentes` (`content/site.ts`) para a faixa amarela sumir.

Regra de conteúdo: **não mencionar tempo de experiência do Marcelo.**

## Separar em duas páginas (se um dia quiser)

As seções `Mentoria` e `Assessoria` são independentes. Basta criar `app/mentoria/page.tsx` e `app/assessoria/page.tsx` com as mesmas seções de `app/page.tsx`, usando só a oferta daquela página.

## Publicar na Vercel

1. Entre em https://vercel.com com sua conta do GitHub.
2. **Add New → Project** e escolha o repositório `marcelo-lima-landing`.
3. A Vercel detecta Next.js sozinha. Clique em **Deploy**.
4. Cada push na branch `main` publica de novo automaticamente. Cada PR ganha um link de pré-visualização.
5. Para usar domínio próprio: **Project → Settings → Domains**.
