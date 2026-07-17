import { Response } from "express";
import { ApiResponse } from "../interfaces/apiResponse";

export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode = 200,
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  }
): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...pagination,
    data,
  } as ApiResponse<T>);
};

export const sendError = (res: Response, message: string, statusCode = 500): Response => {
  return res.status(statusCode).json({
    success: false,
    message,
  } as ApiResponse);
};
