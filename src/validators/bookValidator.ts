import { z } from "zod";
import { Types } from "mongoose";

export const createBookSchema = z.object({
  body: z.object({
    name: z.string({ required_error: "Name is required" }).min(1, "Name cannot be empty"),
    author: z.string({ required_error: "Author is required" }).min(1, "Author cannot be empty"),
    publishYear: z.number({ required_error: "Publish year is required" })
      .int("Publish year must be an integer")
      .min(1000, "Publish year must be at least 1000")
      .max(new Date().getFullYear() + 1, "Publish year cannot be in the future"),
    description: z.string().optional(),
  }),
});

export const getBookSchema = z.object({
  params: z.object({
    id: z.string().refine((val) => Types.ObjectId.isValid(val), {
      message: "Invalid Book ID format",
    }),
  }),
});

export const getBooksSchema = z.object({
  query: z.object({
    page: z.string()
      .optional()
      .refine((val) => !val || (!isNaN(Number(val)) && Number(val) > 0), {
        message: "Page must be a positive integer",
      }),
    limit: z.string()
      .optional()
      .refine((val) => !val || (!isNaN(Number(val)) && Number(val) > 0), {
        message: "Limit must be a positive integer",
      }),
  }),
});


