import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} не найден`, 404);
  }
}