# Coloração Pessoal · Tuany Marques Miranda

Landing page da campanha de teste presencial em Porteirinha, MG. Os botões do hero e da seção final abrem a conversa com a equipe no WhatsApp pelo número +55 38 99873-9798.

## Execução local

Requer Node.js 24 ou superior. O aplicativo usa HTML renderizado no servidor, CSS e módulos JavaScript nativos.

```sh
npm ci
cp .env.example .env
npm run dev
```

Acesse [a página da campanha](http://127.0.0.1:3000/). Links antigos em `/coloracao-pessoal` redirecionam para `/` preservando os parâmetros do link. A política de privacidade interna fica em `/privacidade`.

```sh
npm test
npx playwright install chromium
npm run test:browser
npm run test:mobile
npm run lint
npm run typecheck
npm run build
```

Para exercitar o perfil iPhone no WebKit, instale com `npx playwright install webkit` e rode `MOBILE_ENGINE=webkit npm run test:mobile`. Com a aplicação em execução, `npm run screenshots` captura as seis resoluções e `npm run audit` gera os relatórios do Lighthouse. As saídas ficam em `validation/`. Use `CHROME_PATH` para escolher uma instalação do Chrome ou `SCREENSHOT_URL` e `AUDIT_URL` para usar outro endereço.

## Publicação

### Vercel

Importe este repositório na Vercel com a raiz do projeto no diretório que contém `vercel.json`. A configuração publica os arquivos de `public/` e encaminha as páginas para a função Node. Mantenha a exposição automática das variáveis de sistema da Vercel ativa para usar o domínio de produção como URL canônica. Configure `SITE_URL` para escolher uma origem HTTPS específica e `PRIVACY_CONTACT_URL` para usar outro canal de privacidade. O contato padrão na Vercel é o Instagram da Tuany.

### Servidor Node

1. Execute `npm run build` e publique o conteúdo de `dist/`. Inicie com `npm start` no diretório publicado. O runtime usa apenas módulos do Node.
2. Configure `NODE_ENV=production`, `SITE_URL` com a origem HTTPS definitiva e `PRIVACY_CONTACT_URL` com o canal oficial de privacidade. Termine o TLS na hospedagem ou no proxy.
3. Revise a política interna ou configure `PRIVACY_POLICY_URL` para usar a política oficial externa. Valide a abertura do destino em um dispositivo com o aplicativo WhatsApp.
4. Se houver uma base histórica da versão com formulário, mantenha o arquivo em acesso privado e aplique a política de retenção da operação. O servidor atual funciona sem banco de dados.

### Opções de campanha

| Variável | Efeito |
|---|---|
| `CONTACT_WHATSAPP` | Destino dos CTAs. Padrão `5538998739798`. |
| `CAMPAIGN_VARIANT` | `default`, `a`, `b`, `c` ou `d`. Identificada nos eventos opcionais. |
| `CAMPAIGN_HEADLINE`, `CAMPAIGN_CTA` | Substituem o título e o texto dos CTAs. |
| `CAMPAIGN_IMAGE` | `portrait` usa o retrato com flores. `wardrobe` usa a fotografia do guarda-roupa. |
| `EVENT_DATE`, `EVENT_LOCATION` | Datas e local específicos confirmados. |

### Medição opcional

- `GA4_ID` habilita a escolha de medição no Google Analytics. Os eventos são `page_view`, `view_content` e `contact`.
- `ENABLE_META=true` e `META_PIXEL_ID` habilitam a escolha de medição no Meta Pixel. Os eventos são `PageView`, `ViewContent` e `Contact`.
- As tags dependem de escolha explícita nas preferências de privacidade. O link direto funciona com a medição desativada. O evento de contato representa o clique e a conversa ocorre no WhatsApp.

Os originais ficam em `assets/` e os derivados publicados em `public/media/`. Consulte o [relatório de validação](validation/RELATORIO.md) para o inventário visual e as capturas.
