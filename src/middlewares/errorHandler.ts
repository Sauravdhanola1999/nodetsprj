import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/appError";
import { sendError } from "../utils/response";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  if (err instanceof AppError && err.isOperational) {
    sendError(res, message, statusCode);
    return;
  }

  // Handle common Mongoose / Database errors
  if (err.name === "ValidationError") {
    sendError(res, err.message, 400);
    return;
  }
  
  if (err.name === "CastError") {
    sendError(res, `Invalid path ${err.path}: ${err.value}`, 400);
    return;
  }

  // Log unexpected system errors
  console.error("❌ Unexpected Error:", err);
  sendError(res, "Internal Server Error", 500);
};
