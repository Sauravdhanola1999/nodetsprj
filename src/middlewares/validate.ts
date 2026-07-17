import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodError } from "zod";
import { AppError } from "../utils/appError";

export const validate = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        // Extract validation issues from Zod and format them into a single string message
        const errorMessages = error.errors.map((err) => {
          // Remove "body." or "query." prefixes if present for cleaner messages
          const path = err.path.filter((p) => p !== "body" && p !== "query" && p !== "params").join(".");
          return path ? `${path}: ${err.message}` : err.message;
        }).join("; ");
        
        next(new AppError(errorMessages, 400));
      } else {
        next(error);
      }
    }
  };
};
