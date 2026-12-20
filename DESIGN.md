# Design: "Detectado"

Plano de design do portfólio, feito com o processo da skill **frontend-design** (Anthropic):
brief, tokens, layout, princípios e revisão do plano contra o brief antes de escrever código.

## Brief

- **Quem**: Arthur Cintra de Lacerda, técnico em Desenvolvimento de Sistemas (SENAI, Franca/SP),
  aprendiz técnico na Seara, começando Ciência da Computação no Uni-Facef em fev/2027.
- **Foco**: IA e cibersegurança. Projetos reais: PC Sentinel (sensores de hardware), V.E.R.D.E.
  (visão computacional com YOLOv8), Carômetro/SIGO e Osíris (equipe), IoT com ESP32.
- **Público**: recrutadores e líderes técnicos contratando estágio ou júnior (Brasil, com versão em inglês).
- **Trabalho principal da página**: mostrar projetos reais rápido e levar a um e-mail.

## Conceito

A página usa a linguagem visual de um detector de objetos: **caixa delimitadora + aba com classe e
confiança**, como o YOLOv8 desenha (e como o V.E.R.D.E. mostra os resíduos). Ela aparece **uma vez,
com força**, no topo: a selfie do Arthur com `pessoa 0.97` e `celular 0.91`, exatamente o que o
YOLOv8 devolveria nessa foto. No resto da página a mesma linguagem vira estrutura discreta: molduras
com cantos nas mídias e abas que carregam fatos reais (individual, equipe de 4, em finalização).

## Cores

| Nome | Claro | Escuro | Uso |
| --- | --- | --- | --- |
| Fundo | `#F5F6F7` | `#131416` | Fundo da página (cinza frio de tela de anotação, não creme) |
| Superfície | `#FFFFFF` | `#1C1D20` | Mídias, diálogo, campos |
| Tinta | `#15171A` | `#EDEEF0` | Texto principal |
| Grafite | `#5A5F67` | `#A0A5AD` | Texto secundário |
| Linha | `#D3D6DA` | `#2E3035` | Divisões de listas |
| Detecção | `#D7262B` | `#FF5C5C` | Caixas, abas, links e botão principal (o vermelho da classe 0 do Ultralytics, escurecido para contraste AA) |
| Celular | `#3DDB86` | `#3DDB86` | Só a caixa `celular` do topo (cor da classe 67 na paleta do Ultralytics) |

Contraste: texto vermelho sobre o fundo claro 4,6:1; texto branco na aba vermelha 5,0:1;
no escuro, texto escuro sobre `#FF5C5C` 6,1:1.

## Tipografia

Uma família só: **Archivo Variable** (Omnibus-Type, OFL), com eixo de largura `wdth` 62–125.
A largura faz a hierarquia:

- **Display** (nome, títulos de seção, e-mail grande): `wdth 125`, peso 800, espaçamento -0,02em, entrelinha 0,9.
- **Leitura**: `wdth 100`, peso 400, 17px, entrelinha 1,6, linhas de até ~68 caracteres.
- **Rótulos** (abas, datas, metadados): `wdth 87,5`, peso 600, 13px, algarismos tabulares, caixa normal.
- Escala: 13 · 15 · 17 · 21 · 28 · 40 · 56 · 80 · 96–150 (nome no topo).

## Layout

Alinhado à esquerda, grade de 12 colunas, largura máxima ~1200px.

```
Arthur Cintra                       Projetos  Sobre  Habilidades  Trajetória  Contato   EN  ◐
─────────────────────────────────────────────────────────────────────────────────────────
ARTHUR                                        ┌ pessoa 0.97 ───────────┐
CINTRA                                        │        ┌ celular 0.91 ┐│
Desenvolvedor em formação. IA e               │        └──────────────┘│
cibersegurança.                               │                        │
Lead (3 linhas)                               └────────────────────────┘
[Ver projetos] [Enviar e-mail]  GitHub GitLab LinkedIn   legenda: caixas ao estilo YOLOv8 → V.E.R.D.E.

Projetos
┌⌐ mídia 7/12 ─────────────── ¬┐   PC Sentinel                 (linhas alternam mídia esq./dir.)
│                              │   individual · vídeo
└L ─────────────────────────── ┘   resumo, tecnologias, [Ver detalhes] [GitHub] [Baixar]

Outros projetos      lista com régua: nome | descrição | tecnologias | links
Sobre mim            3 parágrafos + lista de fatos (dl)
Habilidades          categoria → itens (lista de definição, duas colunas)
Trajetória           datas em algarismos tabulares → cargo, lugar, descrição
Contato              e-mail enorme em Archivo Expanded + Enviar / Copiar + redes
```

## Princípios

1. **Uma ousadia só**: a detecção no topo é o momento memorável, com uma única animação de entrada
   (as caixas "travam" no alvo e a confiança sobe de 0,00 até o valor). O resto é quieto.
2. **Fatos reais nos rótulos**: equipe, status, datas. Fora a piada do topo, nada de números inventados.
3. **Prova antes de discurso**: print, vídeo, releases e código perto de cada projeto.
4. **A largura da letra faz a hierarquia**, não cor nem caixas decorativas.
5. **Base de qualidade sem alarde**: PT/EN completos, foco visível, `prefers-reduced-motion`,
   contraste AA, responsivo até 320px, diálogo acessível com link direto (`#projeto/slug`).

## Revisão do plano contra o brief

Testei o prompt genérico ("portfólio de dev júnior") e o resultado típico é o site antigo: fundo quase
preto, verde neon, cartão de terminal, rótulos `// sobre` em monoespaçada e grade de cards. O que mudei:

- **Cor**: troquei o "preto + verde neon" pelo vermelho de detecção do Ultralytics sobre cinza claro,
  porque vem do trabalho real do Arthur (YOLOv8), não de uma tendência.
- **Cartão de terminal**: saiu. No lugar, a foto com caixas de detecção, que só faz sentido para ele.
- **Rótulos acima de cada título**: cortados. Seções abrem direto no título.
- **Grade de cards iguais**: virou linhas grandes alternadas para os 4 projetos e listas com régua
  para o resto.
- **Descartado**: abas de detecção em todos os títulos (seria o mesmo "rótulo decorativo" disfarçado),
  um segundo acento azul para projetos em equipe (cor extra sem retorno) e vídeo em autoplay na lista
  (movimento que a pessoa não pediu; o vídeo fica no diálogo do PC Sentinel).
