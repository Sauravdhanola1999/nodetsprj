export class AppError extends Error {
  public readonly isOperational: boolean;

  constructor(public message: string, public statusCode: number, isOperational = true) {
    super(message);
    this.isOperational = isOperational;
    
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}
