# Relatório de validação · Coloração Pessoal

## Arquitetura e design

O diretório inicial continha a SPEC e dez imagens JPEG. A aplicação usa Node.js, HTML semântico renderizado no servidor, CSS com tokens centralizados e módulos JavaScript nativos. Os dois CTAs levam diretamente ao WhatsApp da equipe. O pacote de produção inclui o servidor e os recursos públicos, com as dependências de teste e os originais mantidos no projeto.

Os materiais de marca usam bordô e marfim como contraste principal, champanhe nas áreas intermediárias, espresso nos textos e dourado em filetes, molduras, cabides e pequenos ornamentos. A iluminação é quente e suave, com brilho direcional no cetim, na porcelana e no metal. A profundidade aparece nas dobras dos tecidos, nos fundos desfocados e nos enquadramentos próximos. Os títulos serifados em itálico têm peso visual maior que os subtítulos em caixa alta com espaçamento amplo. A assinatura tipográfica, as linhas finas e o retrato com flores retomam essa hierarquia. A voz da campanha usa linguagem acolhedora em segunda pessoa.

O hero usa um arco com filete dourado e uma faixa de cores discreta. Em desktop, a promessa, a localização e o botão ficam à esquerda do retrato. Em mobile, o botão aparece acima da imagem. A demonstração usa dois retratos com o mesmo tamanho de recorte e legendas textuais. O guarda-roupa acompanha quatro benefícios organizados por filetes. O retrato da consultora e o cetim do CTA retomam o mesmo repertório fotográfico e cromático.

### Inventário visual

Os nomes abaixo omitem o prefixo `snapgram.io_`. Todos os originais permanecem em `assets/`.

| Arquivo | Conteúdo visual e aplicação |
|---|---|
| `403495420149.jpg` | Natureza-morta com xícara marfim, louça dourada, livro vinho e flores desfocadas. Referência institucional de materiais, luz suave e profundidade. |
| `bc9ewz7asnl0.jpg` | Post com figura de corpo inteiro, blusa branca, saia escura, ambiente amadeirado e balança ao fundo. Referência publicitária de contraste bordô, filetes curvos e serifas em itálico. |
| `fexwc0w7qboh.jpg` | Post bordô com duas fotos sobrepostas da mesma mulher, batom vinho e coral, filetes dourados e ícones lineares. Os recortes originais das faces são publicados como demonstração ilustrativa de batons, com pequenas diferenças de pose preservadas. Sem retoque de pele ou alteração de cor. |
| `lelnz70v8wzq.jpg` | Post de moda com blusa bordô, espelho de moldura dourada, cabides e tipografia sobre faixa vinho. Referência para a relação entre bordô e interiores champanhe e para o contorno em arco. |
| `quahxhtxdmmy.jpg` | Material publicitário com texto à esquerda, cetim claro e composição de guarda-roupa à direita. Referência de hierarquia, comprimentos de linha e contraste editorial entre foto e texto. |
| `s9jeq34gn3ny.jpg` | Fotografia institucional de roupas claras em renda e tecidos vinho em cabides dourados. Publicada na seção de benefícios e disponível como alternativa do hero. |
| `v27wyt5jjs0z.jpg` | Retrato quadrado com flores em tons marfim, cenário dourado desfocado e luz quente. Publicado no hero e na imagem Open Graph. |
| `y8xrqqoda1i2.jpg` | Peça tipográfica de coloração pessoal sobre cetim vinho, com título itálico e subtítulo espaçado. Uma faixa de tecido abaixo do texto foi recortada para o CTA final. |
| `zeyvifedsv90.jpg` | Peça institucional com seda champanhe, título bordô em itálico e descrição em caixa alta. Referência para a assinatura tipográfica, os tons claros e os filetes. |
| `zyf8wogs40ig.jpg` | Post com a consultora sorrindo, blazer branco e fundo champanhe. O retrato foi recortado dentro da área fotográfica para a seção de apresentação. |

Os recortes foram exportados em WebP, com dimensões explícitas e metadados removidos. Os retratos institucionais e a fotografia de guarda-roupa têm tamanhos responsivos. Cormorant Garamond e Montserrat são servidas em WOFF2 localmente. A imagem de compartilhamento mede 1200 × 630 px. A assinatura HTML usa o nome indicado na SPEC e o favicon usa um ornamento linear da página.

## Validação da versão com contato direto

O hero e a seção final abrem `https://wa.me/5538998739798`. A página oferece o mesmo destino com ou sem JavaScript. A rota anterior de cadastro retorna 404. Os eventos opcionais medem cliques de contato após autorização. A política de privacidade descreve o atendimento pelo WhatsApp.

- Passaram 2 testes de configuração e HTTP e 4 testes de navegador, além de lint, checagem de tipos e build.
- A navegação para o endereço foi verificada com o endpoint externo interceptado no Chromium com perfil Pixel 7 e no WebKit com perfil iPhone 13.
- O CTA do hero ficou inteiro na primeira dobra nas seis capturas. O Lighthouse local registrou performance 97 no mobile e 100 no desktop, com 100 nas demais categorias nos dois perfis. [Sumário JSON](lighthouse.json)

### Movimento na página

A entrada do cabeçalho e do hero usa deslocamento curto. Na rolagem, os retratos, benefícios, apresentação da consultora e bloco final são revelados uma vez. Os botões respondem a ponteiro e toque. O pulso infinito do WhatsApp pausa fora da área visível, em aba oculta e durante a interação.

A implementação usa CSS e `IntersectionObserver`, com entrada de 440 ms no mobile e 520 ms no desktop, intervalos de 55–75 ms e transições de botão de 180 ms. A preferência por movimento reduzido mantém conteúdo, botões e foco disponíveis em estado estático.

Nas gravações, os movimentos curtos preservaram a hierarquia do texto e do botão principal. Os testes conferiram a revelação única, a pausa e retomada do pulso, a reversão ao retirar o ponteiro, a navegação por teclado e o toque em Chromium e WebKit com perfis móveis. A avaliação visual cobre a hierarquia, o ritmo e a consistência da composição. Desempenho em aparelhos físicos permanece sem avaliação.

[Gravação desktop](motion/desktop.webm) · [Gravação mobile](motion/mobile.webm) · [Estilos](../public/site.css) · [Observação de visibilidade](../public/motion.js)

### Capturas de tela

[375 × 812](screenshots/375x812.png) · [390 × 844](screenshots/390x844.png) · [430 × 932](screenshots/430x932.png) · [768 × 1024](screenshots/768x1024.png) · [1440 × 900](screenshots/1440x900.png) · [1920 × 1080](screenshots/1920x1080.png)

[Página completa mobile](screenshots/390x844-completa.png) · [Página completa desktop](screenshots/1440x900-completa.png)

## Publicação

Consulte o [README](../README.md) para configuração do destino, HTTPS, política de privacidade e medição opcional. A abertura do aplicativo e o recebimento de mensagens dependem da validação em um dispositivo real.
