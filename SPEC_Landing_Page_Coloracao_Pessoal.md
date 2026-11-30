# SPEC — Landing Page de Coloração Pessoal

## 1. Contexto do projeto

**Marca:** Tuany Marques Miranda — Consultoria de Imagem e Estilo  
**Produto:** Teste de Coloração Pessoal  
**Tipo de página:** Landing page de captura de leads  
**Origem do tráfego:** Instagram Ads e Facebook Ads  
**Público-alvo:** Feminino  
**Local do atendimento:** Porteirinha — MG  
**Idioma:** Português brasileiro (pt-BR)

## 2. Objetivo

Desenvolver uma landing page de alta conversão destinada à captura de potenciais clientes interessadas em realizar o teste de coloração pessoal.

A página deverá capturar exclusivamente dois dados:

- Nome.
- Número de WhatsApp.

Após o cadastro, a equipe comercial realizará o atendimento, apresentará as informações sobre o serviço e conduzirá o processo de venda e agendamento.

A página não deverá realizar vendas, pagamentos ou agendamentos diretamente.

### 2.1. Objetivos estratégicos

- Despertar o desejo de valorizar a própria beleza.
- Criar identificação emocional com o público feminino.
- Demonstrar os benefícios da coloração pessoal.
- Transmitir credibilidade, autoridade e sofisticação.
- Reduzir a fricção no processo de cadastro.
- Maximizar a taxa de conversão dos anúncios.
- Manter continuidade visual entre anúncio, Instagram e landing page.

## 3. Posicionamento e conceito criativo

A comunicação não deverá vender simplesmente um teste de coloração pessoal, mas a transformação estética e emocional que a descoberta das cores pode proporcionar.

### Conceito central

> O segredo não é mudar a sua beleza. É saber valorizá-la.

### Pilares emocionais

- Beleza sem esforço.
- Feminilidade.
- Autoconfiança.
- Fotogenia.
- Elegância.
- Autoconhecimento.
- Valorização da beleza natural.

### Personalidade da marca

- Feminina.
- Sofisticada.
- Clássica.
- Acolhedora.
- Aspiracional.
- Especializada.
- Elegante.
- Atemporal.

### Direção estética

Classic Luxury, Editorial Beauty e Timeless Elegance.

A página deverá remeter à estética de uma marca premium de cosméticos, moda ou consultoria de imagem, evitando a aparência de uma landing page genérica de marketing digital.

## 4. Design system

### 4.1. Paleta de cores

| Token | HEX | Aplicação |
|---|---|---|
| primary | #650B10 | Cor principal, títulos e CTAs |
| primary-dark | #3C0507 | Hover e fundos escuros |
| primary-light | #942029 | Destaques secundários |
| background | #FFF5E9 | Fundo predominante |
| surface | #F4DECE | Seções secundárias |
| surface-secondary | #E9CCBE | Elementos de apoio |
| gold | #BC8D46 | Linhas, molduras e ornamentos |
| gold-light | #E5C38E | Detalhes sobre fundos escuros |
| text | #301916 | Textos corridos |
| white | #FFFFFF | Campos e superfícies neutras |

### Distribuição cromática

- 55% marfim.
- 20% bordô.
- 15% champanhe.
- 5% dourado.
- 5% marrom espresso.

O bordô deverá funcionar como cor de assinatura da marca.

O dourado deverá ser utilizado predominantemente como elemento ornamental, evitando seu uso em textos pequenos sobre fundos claros.

### 4.2. Tipografia

Utilizar fontes disponíveis no Google Fonts ou hospedadas localmente.

**Fonte principal: Cormorant Garamond**

Aplicações:

- Headlines.
- Títulos de seções.
- Frases emocionais.
- Assinatura da marca.
- Palavras de destaque.

Pesos: 400, 500 e 600.

Priorizar o uso de itálico em frases aspiracionais.

**Fonte secundária: Montserrat**

Aplicações:

- Textos corridos.
- Subtítulos.
- Labels.
- Campos de formulário.
- Botões.
- Informações complementares.

Pesos: 400, 500 e 600.

### Escala tipográfica

| Elemento | Mobile | Desktop |
|---|---|---|
| H1 | 40–44px | 64–72px |
| H2 | 30–34px | 44–48px |
| H3 | 24px | 28px |
| Texto corrido | 15–16px | 16–18px |
| Eyebrow | 10–11px | 12px |
| Botão | 14px | 15px |
| Input | 16px | 16px |
| Texto auxiliar | 12px | 13px |

### Regras tipográficas

- Headlines com line-height entre 1.05 e 1.15.
- Textos corridos com line-height entre 1.5 e 1.7.
- Subtítulos institucionais em caixa alta.
- Letter-spacing entre 0.15em e 0.25em nos elementos institucionais.
- Evitar excesso de negrito.
- Priorizar contraste entre títulos serifados e textos sans-serif.

### 4.3. Texturas e elementos visuais

Utilizar referências visuais presentes na identidade do Instagram:

- Cetim vermelho vinho.
- Seda champanhe.
- Papel marfim levemente texturizado.
- Linhas douradas finas.
- Molduras clássicas.
- Iluminação quente e difusa.
- Sombras suaves.
- Ornamentos botânicos delicados.
- Cartelas de coloração pessoal.
- Elementos associados ao universo da beleza.

As texturas devem ser discretas e não prejudicar a legibilidade.

### 4.4. Bordas e espaçamentos

- Border-radius de inputs: 6px.
- Border-radius de botões: 6px.
- Border-radius de cards: 8px.
- Margem lateral mobile: 24px.
- Espaçamento entre elementos: múltiplos de 8px.
- Espaçamento entre seções mobile: 40–48px.
- Espaçamento entre seções desktop: 64–80px.
- Largura máxima do conteúdo desktop: 1120px.
- Largura máxima do formulário: 440px.
- Sombras suaves com baixa opacidade.

### 4.5. Restrições estéticas

Não utilizar:

- Gradientes neon.
- Glassmorphism.
- Sombras excessivas.
- Emojis na interface.
- Botões excessivamente arredondados.
- Elementos visuais típicos de dashboards.
- Cores que descaracterizem a identidade.
- Animações chamativas.
- Pop-ups intrusivos.
- Carrosséis automáticos.
- Excesso de cards ou ornamentos.
- Imagens genéricas com estética de banco de imagens corporativo.

## 5. Arquitetura da página

A landing page deverá ser composta por seis seções curtas:

1. Identificação da marca.
2. Hero section com promessa e formulário.
3. Demonstração visual do antes e depois.
4. Benefícios da coloração pessoal.
5. Apresentação da consultora.
6. CTA final e rodapé.

A arquitetura deverá ser compacta, permitindo que a visitante compreenda a oferta e realize o cadastro sem precisar navegar por toda a página.

Não implementar menu de navegação.

## 6. Especificação das seções

### 6.1. Header

**Objetivo:** Identificar a marca e transmitir credibilidade.

**Conteúdo:**

Tuany Marques Miranda

CONSULTORIA DE IMAGEM E ESTILO

**Estilo:**

- Nome em Cormorant Garamond Italic.
- Subtítulo em Montserrat.
- Fundo marfim.
- Texto bordô.
- Alinhamento centralizado.
- Linha divisória dourada fina.
- Altura reduzida.

### 6.2. Hero section

**Objetivo:** Despertar desejo, comunicar a proposta de valor e capturar a lead.

**Eyebrow:**

COLORAÇÃO PESSOAL · PORTEIRINHA – MG

**Headline:**

Descubra as cores que realçam a sua beleza.

**Subheadline:**

Saiba quais cores de roupas, maquiagens, cabelos e acessórios valorizam a sua beleza natural e deixam você ainda mais bonita, sem esforço.

**Imagem principal:**

Retrato feminino com estética editorial premium ou composição visual associada à coloração pessoal.

**Informação complementar:**

Atendimento presencial em Porteirinha – MG.

Caso o evento possua data e local específicos confirmados, apresentar essas informações de forma discreta e destacada.

**Formulário:**

Título:

Descubra suas cores

Descrição:

Deixe seus dados e receba pelo WhatsApp todas as informações sobre o teste de coloração pessoal.

Campos:

- Seu nome.
- Seu WhatsApp.

CTA:

Quero descobrir minhas cores

Microcopy:

Utilizaremos seus dados para entrar em contato sobre o teste de coloração pessoal.

**Layout desktop:**

- Duas colunas.
- Proposta de valor e imagem na coluna esquerda.
- Formulário na coluna direita.
- Alinhamento vertical centralizado.

**Layout mobile:**

- Eyebrow.
- Headline.
- Subheadline.
- Formulário.
- Imagem de apoio, quando houver.

Priorizar a exibição do formulário ou de um CTA que leve diretamente ao formulário sem exigir uma rolagem extensa.

### 6.3. Demonstração visual

**Objetivo:** Evidenciar visualmente os possíveis benefícios da coloração pessoal.

**Título:**

As cores certas fazem toda a diferença.

**Subtítulo:**

As cores que você usa próximas ao rosto podem influenciar a percepção de luminosidade, harmonia e beleza da sua imagem.

**Composição:**

Duas imagens lado a lado da mesma mulher.

Imagem esquerda:

- Cores menos harmônicas.

Imagem direita:

- Cores que valorizam sua beleza.

**Labels:**

- Cores menos favoráveis.
- Cores que valorizam você.

**Diretrizes:**

- Utilizar a mesma modelo.
- Manter enquadramento e iluminação equivalentes.
- Manter expressão facial equivalente.
- Não alterar artificialmente características da pele ou do rosto.
- Evidenciar principalmente a diferença entre as cores utilizadas.
- Identificar imagens geradas como demonstrações ilustrativas, quando aplicável.

**Texto de apoio:**

Não se trata de mudar quem você é, mas de descobrir como valorizar a beleza que já existe em você.

### 6.4. Benefícios

**Título:**

Mais beleza. Menos esforço.

Apresentar quatro benefícios de forma compacta.

**Beleza natural**

Descubra as cores que favorecem a harmonia e a luminosidade do seu rosto.

**Maquiagem mais harmônica**

Saiba quais tons de batons, blushes e maquiagens mais valorizam você.

**Mais segurança ao se vestir**

Escolha roupas e acessórios com mais confiança e assertividade.

**Uma imagem mais harmoniosa**

Descubra combinações que podem favorecer sua aparência pessoalmente e nas fotografias.

**Estilo visual:**

- Ícones lineares discretos.
- Ícones bordô ou dourado.
- Títulos serifados.
- Fundo champanhe.
- Grid de duas colunas quando houver espaço suficiente.
- Sem excesso de bordas ou cards.

### 6.5. Apresentação da consultora

**Objetivo:** Gerar confiança e humanizar a oferta.

**Título:**

Quem vai ajudar você a descobrir suas cores?

**Nome:**

Tuany Marques Miranda

**Identificação:**

Consultora de Imagem e Estilo

**Texto:**

Acredito que a verdadeira beleza está em descobrir o que valoriza a sua essência.

Por meio da consultoria de imagem e da coloração pessoal, ajudo mulheres a construírem uma imagem mais harmônica, feminina e alinhada com quem elas são.

**Imagem:**

Fotografia real e profissional da Tuany Marques Miranda.

**Direção fotográfica:**

- Vestuário em tons neutros ou champanhe.
- Iluminação quente.
- Expressão acolhedora.
- Cenário refinado.
- Tratamento natural.

Não inventar certificações, depoimentos, números de clientes atendidas ou credenciais profissionais.

### 6.6. CTA final

**Objetivo:** Converter visitantes que percorreram toda a página.

**Fundo:** Bordô profundo, com textura discreta de cetim.

**Headline:**

A sua beleza merece ser valorizada.

**Texto:**

Descubra as cores que mais favorecem você e transforme a maneira como enxerga sua própria beleza.

**CTA:**

Quero descobrir minhas cores

**Comportamento:**

Ao clicar, realizar scroll suave até o formulário principal e posicionar o foco no campo de nome.

Respeitar as preferências de movimento reduzido do dispositivo.

Não duplicar o formulário.

### 6.7. Footer

**Conteúdo:**

Tuany Marques Miranda

Consultoria de Imagem e Estilo

Porteirinha – Minas Gerais

Política de Privacidade

Instagram: @tuanymarquesmiranda

**Estilo:**

- Fundo marfim.
- Tipografia pequena.
- Linha divisória dourada.
- Layout minimalista.

## 7. Formulário de captura

### 7.1. Campos

| Campo | Tipo | Obrigatório | Autocomplete |
|---|---|---|---|
| name | text | Sim | name |
| whatsapp | tel | Sim | tel-national |

### 7.2. Nome

Label:

Seu nome

Placeholder:

Como podemos chamar você?

Validações:

- Campo obrigatório.
- Remover espaços desnecessários.
- Aceitar nomes compostos.
- Aceitar caracteres acentuados, hífens e apóstrofos.
- Não exigir sobrenome.
- Mínimo de 2 caracteres.
- Máximo de 100 caracteres.

### 7.3. WhatsApp

Label:

Seu WhatsApp

Placeholder:

(00) 00000-0000

Requisitos:

- Teclado numérico apropriado em dispositivos móveis.
- Máscara de telefone brasileiro.
- Aceitar colagem de números com ou sem formatação.
- Aceitar números com ou sem prefixo +55.
- Validar DDD e estrutura do número.
- Normalizar para o formato E.164 antes de persistir.
- Não confundir validação do formato com confirmação de que o número possui WhatsApp ativo.

Exemplo:

+5538999999999

### 7.4. Comportamento do botão

**Estado padrão:**

Quero descobrir minhas cores

**Estado de carregamento:**

Enviando...

Durante o envio:

- Desabilitar o botão.
- Exibir indicador discreto de carregamento.
- Impedir múltiplos envios simultâneos.
- Preservar os valores preenchidos.

O botão deverá ser reabilitado caso ocorra algum erro recuperável.

### 7.5. Mensagens de validação

Nome não informado:

Informe seu nome para continuar.

WhatsApp inválido:

Informe um número de WhatsApp válido, incluindo o DDD.

Falha no envio:

Não conseguimos enviar seus dados. Por favor, tente novamente.

As mensagens devem aparecer próximas aos respectivos campos e serem acessíveis a leitores de tela.

## 8. Fluxo de conversão

1. A visitante visualiza o anúncio no Instagram ou Facebook.
2. Clica no anúncio.
3. Acessa a landing page.
4. Visualiza a proposta de valor.
5. Preenche nome e WhatsApp.
6. Envia o formulário.
7. O backend valida os dados.
8. O lead é registrado de forma persistente.
9. A conversão é registrada nas ferramentas de analytics configuradas.
10. A visitante visualiza a mensagem de confirmação.
11. A equipe comercial entra em contato pelo WhatsApp.

Não exibir sucesso antes da confirmação do backend.

## 9. Estado de sucesso

Após a conclusão do cadastro, substituir o formulário por um estado de confirmação.

**Título:**

Você deu o primeiro passo!

**Mensagem:**

Seu cadastro foi realizado com sucesso. Em breve, entraremos em contato pelo WhatsApp para apresentar todas as informações sobre o teste de coloração pessoal.

**Texto complementar:**

Prepare-se para descobrir as cores que mais valorizam a sua beleza.

**CTA secundário opcional:**

Conheça meu trabalho no Instagram

**Estilo:**

- Ícone de confirmação discreto.
- Título em Cormorant Garamond Italic.
- Texto bordô.
- Fundo marfim.
- Ornamento dourado.
- Sem redirecionamento automático.

Um botão adicional para iniciar uma conversa no WhatsApp poderá ser disponibilizado caso o número comercial seja configurado.

## 10. Backend e persistência

### 10.1. Endpoint sugerido

POST /api/leads

### 10.2. Payload

- name: string.
- whatsapp: string.
- source: string opcional.
- utm_source: string opcional.
- utm_medium: string opcional.
- utm_campaign: string opcional.
- utm_content: string opcional.
- utm_term: string opcional.
- fbclid: string opcional, quando sua coleta estiver autorizada.
- submission_id: identificador de idempotência.

### 10.3. Modelo de dados sugerido

Tabela: leads

| Campo | Tipo | Descrição |
|---|---|---|
| id | UUID | Identificador |
| name | VARCHAR(100) | Nome da lead |
| whatsapp | VARCHAR(20) | Telefone normalizado |
| source | VARCHAR(100) | Origem |
| utm_source | TEXT | Origem da campanha |
| utm_medium | TEXT | Meio |
| utm_campaign | TEXT | Campanha |
| utm_content | TEXT | Criativo |
| utm_term | TEXT | Segmentação |
| fbclid | TEXT | Identificador de clique opcional |
| status | VARCHAR(30) | Status comercial |
| submission_id | UUID | Controle de idempotência |
| privacy_notice_version | VARCHAR(30) | Versão do aviso de privacidade |
| created_at | TIMESTAMP | Data de cadastro |
| updated_at | TIMESTAMP | Última atualização |

### 10.4. Status comerciais sugeridos

- new.
- contacted.
- negotiating.
- scheduled.
- converted.
- lost.

A interface de gerenciamento comercial não faz parte do escopo inicial.

### 10.5. Regras de negócio

- Validar os dados no frontend e no backend.
- Normalizar o WhatsApp antes de persistir.
- Implementar idempotência para prevenir duplicidade causada por reenvios.
- Não impedir automaticamente novos interesses legítimos de um mesmo telefone.
- Implementar rate limiting.
- Implementar proteção antispam, preferencialmente invisível.
- Armazenar datas em UTC.
- Não expor dados das leads em endpoints públicos.
- Não armazenar credenciais no frontend.
- Não registrar informações pessoais desnecessariamente em logs.
- Retornar mensagens de erro sem expor detalhes internos.
- Registrar o lead antes de disparar eventos de conversão.
- Garantir que falhas nas integrações de marketing não invalidem um cadastro já persistido.

## 11. Tracking e analytics

Preparar a aplicação para integração com:

- Meta Pixel.
- Meta Conversions API.
- Google Analytics 4.

As integrações deverão ser opcionais e configuráveis, respeitando as escolhas de privacidade aplicáveis.

### 11.1. Eventos

| Evento | Gatilho |
|---|---|
| PageView | Carregamento da página |
| ViewContent | Visualização da oferta |
| FormStart | Primeira interação com o formulário |
| Lead | Cadastro persistido com sucesso |
| Contact | Clique no WhatsApp, quando disponível |

### 11.2. Regras

- O evento Lead deverá ser disparado somente após a confirmação de sucesso do backend.
- Evitar conversões duplicadas.
- Compartilhar o mesmo event_id entre Meta Pixel e Conversions API, quando ambos forem utilizados.
- Preservar os parâmetros UTM durante a sessão, conforme a configuração de privacidade.
- Associar os parâmetros da campanha ao lead quando permitido.
- Não enviar nome ou telefone em URLs ou parâmetros comuns de analytics.
- Qualquer uso de identificadores pessoais em integrações publicitárias deverá ser avaliado e implementado separadamente.
- O formulário deverá funcionar mesmo quando cookies de publicidade forem recusados.

### 11.3. KPIs

- Total de visitantes.
- Total de leads.
- Taxa de conversão da landing page.
- Taxa de início do formulário.
- Taxa de abandono do formulário.
- Custo por lead.
- Conversões por campanha.
- Conversões por criativo.
- Taxa de erro no envio.

## 12. Responsividade

Desenvolvimento obrigatoriamente mobile-first.

### Breakpoints sugeridos

| Dispositivo | Largura |
|---|---|
| Mobile | Até 639px |
| Tablet | 640–1023px |
| Desktop | 1024px ou superior |

### Requisitos

- Suportar telas a partir de 320px.
- Não apresentar scroll horizontal.
- Botões principais com altura mínima de 52px.
- Áreas interativas com tamanho adequado ao toque.
- Campos de formulário com fonte mínima de 16px.
- Formulário facilmente utilizável com uma mão.
- Imagens responsivas.
- Headlines com tamanho fluido.
- Evitar deslocamentos inesperados de layout.
- Garantir compatibilidade com o navegador interno do Instagram e Facebook.
- Garantir compatibilidade com Safari iOS e Chrome Android.

## 13. Performance

### Metas

| Métrica | Objetivo |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 95 |
| Lighthouse Best Practices | ≥ 95 |
| LCP | ≤ 2,5s |
| CLS | ≤ 0,1 |
| INP | ≤ 200ms |

### Requisitos técnicos

- Utilizar imagens WebP ou AVIF.
- Evitar imagens desnecessariamente pesadas.
- Definir dimensões explícitas das imagens.
- Aplicar lazy loading abaixo da primeira dobra.
- Priorizar o carregamento da imagem principal quando necessário.
- Carregar apenas os pesos tipográficos utilizados.
- Preferir fontes WOFF2.
- Minimizar dependências JavaScript.
- Evitar bibliotecas pesadas para interações simples.
- Utilizar cache para recursos estáticos.
- Não bloquear a renderização por scripts de terceiros.
- Carregar ferramentas de marketing de acordo com a configuração de privacidade.

## 14. Acessibilidade

Adotar WCAG 2.2 AA como referência.

- Utilizar HTML semântico.
- Garantir contraste adequado entre texto e fundo.
- Utilizar labels visíveis nos campos.
- Permitir navegação por teclado.
- Implementar estados de foco visíveis.
- Fornecer textos alternativos para imagens relevantes.
- Marcar ornamentos como elementos decorativos.
- Não comunicar erros exclusivamente por cores.
- Utilizar regiões acessíveis para mensagens de sucesso e erro.
- Respeitar prefers-reduced-motion.

## 15. SEO e compartilhamento

**Title:**

Teste de Coloração Pessoal em Porteirinha | Tuany Marques Miranda

**Meta description:**

Descubra as cores que valorizam sua beleza natural com o teste de coloração pessoal de Tuany Marques Miranda, em Porteirinha – MG.

**Open Graph title:**

Descubra as cores que realçam a sua beleza

**Open Graph description:**

Conheça o teste de coloração pessoal e descubra quais cores mais valorizam você.

**Open Graph image:**

Imagem institucional na proporção 1200 × 630px, seguindo a identidade visual da campanha.

**Slug sugerido:**

/coloracao-pessoal

**Requisitos adicionais:**

- Definir lang como pt-BR.
- Definir URL canônica.
- Configurar favicon.
- Configurar metadados de compartilhamento.
- Utilizar uma única H1.
- Garantir estrutura semântica dos títulos.

## 16. Privacidade e segurança

- Disponibilizar política de privacidade acessível.
- Informar claramente a finalidade da coleta de dados.
- Coletar apenas os dados necessários para o atendimento.
- Utilizar HTTPS.
- Restringir acesso aos dados capturados.
- Definir política de retenção e exclusão de dados.
- Não compartilhar dados com terceiros sem fundamento adequado.
- Não utilizar caixas de consentimento previamente marcadas.
- Separar autorizações de marketing futuro quando necessárias.
- Permitir o exercício dos direitos relacionados aos dados pessoais.
- Avaliar a base legal e as configurações de tratamento de dados conforme a LGPD antes da publicação.

## 17. Configurações da campanha

Centralizar as informações variáveis da campanha para evitar alterações diretas nos componentes da interface.

| Configuração | Valor inicial |
|---|---|
| brandName | Tuany Marques Miranda |
| serviceName | Teste de Coloração Pessoal |
| city | Porteirinha |
| state | MG |
| locale | pt-BR |
| instagramUrl | https://www.instagram.com/tuanymarquesmiranda/ |
| headline | Descubra as cores que realçam a sua beleza. |
| ctaText | Quero descobrir minhas cores |
| eventDate | Configurável |
| eventLocation | Configurável |
| contactWhatsapp | A definir |
| privacyPolicyUrl | A definir |
| metaPixelId | A definir |
| googleAnalyticsId | A definir |

Uma das referências visuais apresenta atendimento nos dias 10 e 11 de dezembro, na Drogaria Minas Bahia. Essas informações deverão ser confirmadas antes de serem publicadas.

Não exibir informações opcionais que não estejam configuradas.

Não inventar preços, descontos, vagas limitadas ou prazos promocionais.

## 18. Estratégia de testes A/B

Preparar a estrutura para permitir alterações independentes de headlines, imagens e CTAs sem modificar os componentes principais.

### Variante A — Beleza sem esforço

Headline:

Descubra como ficar ainda mais bonita, sem esforço.

### Variante B — Fotogenia

Headline:

As cores certas podem transformar a maneira como você aparece nas fotos.

### Variante C — Descoberta pessoal

Headline:

Você já descobriu quais cores mais valorizam a sua beleza?

### Variante D — Harmonia visual

Headline:

Sua beleza ganha destaque quando você conhece suas cores.

**Variante padrão:**

Descubra as cores que realçam a sua beleza.

Manter consistência entre a promessa do anúncio e a headline da landing page.

A variante deverá ser identificável nos dados da campanha para permitir análise posterior de conversão.

## 19. Fora do escopo

Não implementar nesta primeira versão:

- Checkout.
- Pagamentos.
- Área de login.
- Área de clientes.
- Sistema de agendamento.
- Chatbot.
- Blog.
- Quiz de coloração pessoal.
- CRM completo.
- Newsletter.
- Menu de navegação.
- Catálogo de serviços.
- Campos adicionais de qualificação.
- Contadores regressivos artificiais.
- Depoimentos fictícios.

## 20. Critérios de aceite

### Interface

- [ ] A página segue a identidade visual bordô, champanhe, marfim e dourado.
- [ ] A tipografia serifada está combinada com Montserrat.
- [ ] A interface transmite uma estética premium e feminina.
- [ ] O layout é responsivo.
- [ ] Não existe scroll horizontal.
- [ ] A oferta e a localização são facilmente identificáveis.
- [ ] O formulário possui somente nome e WhatsApp.
- [ ] Os CTAs são visualmente destacados.
- [ ] As imagens seguem a direção artística definida.

### Funcionalidade

- [ ] O formulário valida os campos corretamente.
- [ ] O telefone é normalizado antes da persistência.
- [ ] O lead é salvo no backend.
- [ ] Os parâmetros de campanha permitidos são associados ao lead.
- [ ] O envio possui estado de carregamento.
- [ ] Reenvios acidentais não geram duplicidade.
- [ ] Erros são apresentados corretamente.
- [ ] O estado de sucesso é apresentado após persistência.
- [ ] O CTA final direciona ao formulário.
- [ ] Os eventos de conversão não são duplicados.

### Qualidade

- [ ] A página atende às metas de performance.
- [ ] A interface é acessível.
- [ ] Os dados são transmitidos de forma segura.
- [ ] Existe política de privacidade publicada.
- [ ] Nenhuma credencial é exposta no frontend.
- [ ] A página funciona no navegador interno do Instagram.
- [ ] A página funciona sem scripts de marketing.
- [ ] Não existem erros JavaScript no console.
- [ ] Não existem informações comerciais fictícias.

## 21. Diretriz final de implementação

Priorizar simplicidade, elegância, velocidade e conversão.

Cada elemento visual deverá contribuir para pelo menos um dos seguintes objetivos:

- Despertar desejo.
- Comunicar valor.
- Transmitir confiança.
- Facilitar o cadastro.

Elementos que não contribuam para esses objetivos deverão ser removidos.

A experiência final deverá transmitir a sensação de estar acessando uma marca premium de beleza feminina, com uma jornada de conversão simples e sem distrações.
