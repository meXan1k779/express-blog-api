import swaggerJsdoc from 'swagger-jsdoc';
import { z } from 'zod';
import { createTaskSchema, imageSchema, taskSchema, updateTaskSchema } from '../schemas/task.schema';
import { errorSchema } from '../schemas/error.schema';
import { healthSchema } from '../schemas/health.schema';

export const openapiSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: { title: 'Notes API', version: '1.0.0' },
    servers: [{ url: '/api' }],
    components: {
      schemas: {
        // одна схема — и для валидации, и для документации
        CreateTask: z.toJSONSchema(createTaskSchema, { target: 'openapi-3.0', io: 'input' }),
        UpdateTask: z.toJSONSchema(updateTaskSchema, { target: 'openapi-3.0', io: 'input' }),
        Task: z.toJSONSchema(taskSchema, { target: 'openapi-3.0', io: 'output' }),
        ImageUpload: z.toJSONSchema(imageSchema, { target: 'openapi-3.0', io: 'output' }),
        TaskList: {
          type: 'object',
          properties: {
            data: { type: 'array', items: { $ref: '#/components/schemas/Task' } },
            meta: {
              type: 'object',
              properties: {
                total: {type: 'integer'},
                page: {type: 'integer'},
                pages: {type: 'integer'},
                limit: {type: 'integer'},
                hasNext: {type: 'boolean'},
              },
              required: ['total', 'page', 'pages', 'limit', 'hasNext'],
            },
          },
          required: ['data', 'meta'],
        },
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