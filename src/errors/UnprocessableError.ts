import { AppError } from "./AppError";

export class UnprocessableError extends AppError {
  constructor(resource: string) {
    super(`${resource} не существует`, 422);
  }
}