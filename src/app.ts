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
import { router as tasksRouter } from './routes/tasks.routes'
import { openapiSpec } from './docs/swagger';


const app = express();

app.use(helmet())

app.use(morgan(config.isProd ? 'combined' :
'dev'))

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

app.use('/api/tasks', tasksRouter);

app.use(notFoundHandler);

app.use(errorHandler);

export default app