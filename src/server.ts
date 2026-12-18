import config from './config'
import app from './app'
import { mkdirSync } from 'node:fs';

mkdirSync(config.uploadsDir, { recursive: true })

const server = app.listen(config.port, () => console.log(`http://localhost:${config.port}`));

const shutDown = () => {
  console.log('Получен сигнал, закрываем сервер...');

  server.close(() => {
    console.log('HTTP-сервер закрыт');
    process.exit(0);
  });

  setTimeout(() => {
    console.error(`Не успели закрыться за ${config.shutdownTimeoutMs} мс, выходим принудительно`);
    process.exit(1);
  }, config.shutdownTimeoutMs).unref();
};

process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);