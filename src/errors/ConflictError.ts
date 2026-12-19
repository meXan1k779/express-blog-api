import { AppError } from "./AppError";

export class ConflictError extends AppError {
  constructor(resource: string) {
    super(`${resource} уже существует`, 409);
  }
}