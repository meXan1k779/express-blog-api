import swaggerJsdoc from 'swagger-jsdoc';
import { z } from 'zod';
import { errorSchema } from '../schemas/error.schema';
import { healthSchema } from '../schemas/health.schema';
import { createUserSchema, updateUserSchema, userSchema } from '../schemas/user.schema';
import { articleListSchema, articleSchema, createArticleSchema, updateArticleSchema } from '../schemas/article.schema';

export const openapiSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.3',
    info: { title: 'Blog API', version: '1.0.0' },
    servers: [{ url: '/api' }],
    components: {
      schemas: {
        Error: z.toJSONSchema(errorSchema, { target: 'openapi-3.0', io: 'output' }),
        HealthData: z.toJSONSchema(healthSchema, { target: 'openapi-3.0', io: 'output' }),
        User: z.toJSONSchema(userSchema, { target: 'openapi-3.0', io: 'output' }),
        UserList: z.toJSONSchema(userSchema.array(), { target: 'openapi-3.0', io: 'output' }),
        CreateUser: z.toJSONSchema(createUserSchema, { target: 'openapi-3.0', io: 'output' }),
        UpdateUser: { ...z.toJSONSchema(updateUserSchema, { target: 'openapi-3.0', io: 'output' }), minProperties: 1 },
        Article: z.toJSONSchema(articleSchema, { target: 'openapi-3.0', io: 'output' }),
        CreateArticle: z.toJSONSchema(createArticleSchema, { target: 'openapi-3.0', io: 'input' }),
        UpdateArticle: { ...z.toJSONSchema(updateArticleSchema, { target: 'openapi-3.0', io: 'output' }), minProperties: 1 },
        ArticleList: z.toJSONSchema(articleListSchema, { target: 'openapi-3.0', io: 'output' }),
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
        Conflict: {
          description: 'Данные уже существуют',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Error' },
            },
          },
        },
        Unprocessable: {
          description: 'Данного автора не существует',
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