import { AppError } from "./AppError";

export class NotFoundError extends AppError {
  constructor(resource: string) {
    super(`${resource} не найдена`, 404);
  }
}