# L&R Lashes & Beauty — site

Página única da L&R Lashes & Beauty, da Leandra Rodrigues (Av. José Giorgi, 280, sala 24, Granja Viana, Cotia/SP), criada pela Solodev Studio.

É feita em HTML, CSS e JavaScript puros, sem dependências e sem etapa de build.

- **Repositório:** `tiagosantoro-web/lr-lashes-beauty`. O GitHub Pages publica direto do ramo `main`, pasta raiz.
- **No ar:** https://tiagosantoro-web.github.io/lr-lashes-beauty/
- **Para atualizar:** basta fazer commit e push no `main`.

## Arquivos

- `index.html`: página completa. Cada seção tem comentários `INÍCIO`/`FIM`.
- `style.css`: estilos com prefixo `lr-`, organizados em 21 blocos. A parte responsiva fica no final.
- `script.js`: configuração (`lrConfig`) e comportamento.
  - Fica isolado numa função, sem variáveis globais.
  - Cuida do WhatsApp, curso, horários, menu, lightbox, formulário e animações.
- `assets/img/`: fotos em WebP (versões grande e menor), prévia de compartilhamento e ícones.
- `assets/fonts/`: Instrument Serif (títulos) e DM Sans (textos), com licença SIL Open Font, hospedadas no próprio site.
- `_fontes/`: fotos originais e o script `gerar-imagens.cjs`. Esta pasta fica fora do Git.

## GreatPages

O conteúdo fica entre os comentários `INÍCIO/FIM DO CONTEÚDO PARA IMPORTAÇÃO NO GREATPAGES`, dentro de `<div class="lr-page">`.

O CSS não tem seletores globais:

- Tudo começa com `.lr-` ou `:where(.lr-page)`.
- As fontes usam nomes próprios (`LR Instrument Serif`, `LR DM Sans`).
- O `<body>` e o `<html>` não são estilizados.

As âncoras usam o prefixo `lr-` (`#lr-servicos`, `#lr-cursos`…) para não colidir com IDs da plataforma.

Na importação, os caminhos `assets/...` precisam apontar para onde as imagens e fontes forem hospedadas.

## Seções

1. **Faixa superior e cabeçalho:** "a partir das 07h" e o menu. "Cursos" aparece destacado em rosé.
2. **Hero:** título e subtítulo do briefing, os botões AGENDAR HORÁRIO e CONHECER OS SERVIÇOS, a nota do Google e um cartão "Antes do trabalho?".
3. **Serviços:** 4 cartões, cada um com um botão de WhatsApp e uma mensagem própria. No celular, viram carrossel de deslizar.
4. **Resultados:**
   - Galeria com lightbox.
   - Bloco de **antes e depois** reservado para fotos reais.
5. **Sobre a Leandra:** 3 pilares, sem tempo de experiência nem formação.
6. **Por que escolher a L&R:** os 7 diferenciais das avaliações e o "a partir das 07h".
7. **Avaliações:** 5,0 e 50 avaliações, os elogios mais citados e um espaço para depoimentos reais.
8. **Cursos:** área com cara de página de vendas.
   - Benefícios e o quadro "Informações da turma".
   - Um cartão sobre a avaliação da aluna.
   - Botão QUERO CONHECER O CURSO, com a mensagem exata do briefing.
9. **O espaço:** endereço, estacionamento, mapa, rota e Google Maps.
10. **Horários:**
    - Tabela com destaque no dia de hoje e status "Aberto agora / Fechado", calculado no horário de Brasília.
    - Formulário (nome, serviço, período, incluindo "Bem cedo · 7h") que monta a mensagem do WhatsApp.
11. **Chamada final, rodapé e botão flutuante.**

A ordem segue a lógica de venda: os serviços e os resultados vêm logo depois do topo, e a apresentação da Leandra vem em seguida.

## Configuração (início do `script.js`)

- **`whatsappNumber`:** `5511971289319`.
- **`messages`:** textos de cada botão. `curso` é a mensagem exigida no briefing.
- **`instagram`:** `leandra_lashbeauty`. Confirmado na ficha do Google, tem o mesmo WhatsApp.
- **`googleRating`:** `{ nota: "5,0", total: 50 }`.
- **`horarios`:** usados no status "Aberto agora".
- **`depoimentos`:** **só textos originais das avaliações**, com autorização. Vazio mostra um aviso discreto.
- **`curso`:** modalidade, carga horária, certificado, material, conteúdo e depoimento da aluna.
  - Vazio mostra "Informações pelo WhatsApp".
  - Nada foi inventado.

## Fotos

As fotos atuais são **ilustrativas** (Unsplash, licença livre) e todas têm a etiqueta "Ilustrativa". A galeria de resultados avisa que elas não são trabalhos da Leandra.

Para trocar:

1. Coloque os originais em `_fontes/`.
2. Ajuste `_fontes/gerar-imagens.cjs`.
3. Rode `node _fontes/gerar-imagens.cjs`.

Fotos do Unsplash usadas (pelo ID): G5JpTUgLDQ4, LKdiP1Q6IRU, kA74I2XMiSQ, Wude2F3CMss, Jp4POW00eE0, -k0_8bZ4L8c, GEct9d7zgos, hxp1rPHSUzI, EwP_w2XE7MM, R5CX8XDQLV0, qtoMPyiIBPA, ovoL0_g977E, U88HKDGynE4, nvduJhsSr1g, ahYsYDAT6RA.

## Pendências da Leandra

Procure `PENDENTE` no código.

- Logo oficial. Hoje é um monograma "L&R" provisório.
- Foto profissional e história da Leandra.
- Fotos reais dos procedimentos, **antes e depois**, do estúdio e dos cursos.
- Estilos de extensão de cílios oferecidos.
- Depoimentos reais: texto original das avaliações do Google, com autorização. Isso inclui a avaliação da aluna do curso.
- Curso: modalidade, carga horária, certificado, material, conteúdo programático e trabalhos das alunas.
- Domínio próprio ou GreatPages: depois dele, trocar as URLs de `og:url`, `og:image`, `canonical` e dos dados estruturados.

## Testado

- Larguras de 375, 480, 768, 1024 e 1440 px, sem rolagem lateral.
- Menu do celular, lightbox, carrossel de serviços.
- Status de horário e formulário (validação e mensagem).
- Botão flutuante.
- 13 links de WhatsApp, Maps, rota, Instagram e mapa embutido.
- Nenhum erro no console.
