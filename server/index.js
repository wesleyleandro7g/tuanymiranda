import { landingPath, loadConfig } from './config.js';
import { createApp } from './app.js';

const config = loadConfig();
const app = createApp(config);
app.listen(config.port, config.host, () => {
  const address = app.address();
  if (address && typeof address !== 'string') console.log('Aplicação em http://' + config.host + ':' + address.port + landingPath);
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => app.close());
