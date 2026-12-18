export class AppError extends Error {

  statusCode: number;
  isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message);              // передаём message в родительский Error
    this.statusCode = statusCode;
    this.isOperational = true;   // «ожидаемая» ошибка, а не баг в коде
  }
}