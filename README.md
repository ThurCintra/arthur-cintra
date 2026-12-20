# arthur-cintra

Código do meu portfólio: [arthur-cintra.vercel.app](https://arthur-cintra.vercel.app)

![Prévia do site: meu nome em letras grandes e a minha foto com caixas de detecção no estilo do YOLOv8](public/og-image.png)

## O que tem no site

- Página única em português e inglês, com tema claro e escuro.
- Projetos com janela de detalhes e link direto para cada um (`/#projeto/pc-sentinel`, `/#projeto/verde`...).
- Foto com caixas de detecção no estilo do YOLOv8, o detector que uso no [V.E.R.D.E.](https://github.com/ThurCintra/V.E.R.D.E).
- Navegação por teclado, contraste AA e animações desligadas para quem prefere menos movimento.

## Rodar no seu computador

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão final na pasta dist
npm run lint
```

## Onde mudar o conteúdo

| Arquivo | O que tem |
| --- | --- |
| `src/data/profile.js` | Nome, e-mail, redes e o texto do "Sobre mim" |
| `src/data/projects.js` | Projetos em destaque e outros projetos |
| `src/data/skills.js` | Habilidades por categoria |
| `src/data/timeline.js` | Trajetória |
| `src/i18n/ui.js` | Textos da interface em português e inglês |

As decisões de design (cores, tipografia e layout) estão em [DESIGN.md](DESIGN.md).

## Feito com

React 19, Vite 6, Tailwind CSS 4 e a fonte Archivo (variável, com largura ajustável). Hospedado na Vercel.
