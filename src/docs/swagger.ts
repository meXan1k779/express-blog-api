import swaggerJsdoc from 'swagger-jsdoc';
import { z } from 'zod';
import { errorSchema } from '../schemas/error.schema';
import { healthSchema } from '../schemas/health.schema';

export const openapiSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: { title: 'Blog API', version: '1.0.0' },
    servers: [{ url: '/api' }],
    components: {
      schemas: {
        Error: z.toJSONSchema(errorSchema, { target: 'openapi-3.0', io: 'output' }),
        HealthData: z.toJSONSchema(healthSchema, { target: 'openapi-3.0', io: 'output' })
      },
      responses: {
        ValidationError: {
          description: 'Некорректные данные запроса',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
        NotFound: {
          description: 'Данного id не существует',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
        TooManyRequests: {
          description: 'Слишком много запросов',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
        TooLargeFile: {
          description: 'Слишком большой файл',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
      }
    },
  },
  apis: ['./src/routes/*.ts'],      // где искать комментарии @openapi
});