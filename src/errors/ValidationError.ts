import { AppError } from "./AppError";

export class ValidationError extends AppError {
  fields?: string[];

  constructor(message: string, fields?: string[]) {
    super(message, 400);
    this.fields = fields;
  }
}