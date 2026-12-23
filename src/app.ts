import express from 'express';
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import config from './config'
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from './middleware/errorHandler';
import { notFoundHandler } from './middleware/notFoundHandler';
import { rateLimit } from './middleware/rateLimit';
import { router as healthRouter } from './routes/health.routes'
import { openapiSpec } from './docs/swagger';
import { router as v1Router } from './routes/v1.routes'
import { createWriteStream, mkdirSync } from 'node:fs';
import path from 'node:path';


const app = express();

mkdirSync(config.logsDir, { recursive: true })
const accessLogStream = createWriteStream(path.join(config.logsDir, 'access.log'), { flags: 'a' })

app.use(helmet())

app.use(morgan('dev'))
app.use(morgan('combined', { stream: accessLogStream }))

app.use(cors({
  origin: config.cors.origins,
  credentials: true,
  methods: ['GET','POST','PUT','PATCH','DELETE'],
  allowedHeaders: ['Content-Type','Authorization'],
}));

app.use(express.json({limit: config.jsonLimit}))

app.use('/uploads', express.static(config.uploadsDir));

app.use('/api/health', healthRouter)

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(openapiSpec));
app.get('/api/openapi.json', (_req, res) => { res.json(openapiSpec); });

app.use(rateLimit(config.rateLimit))

app.use('/api/v1', v1Router)

app.use(notFoundHandler);

app.use(errorHandler);

export default app