import { Request, Response } from "express";
import { BookService } from "../services/bookServices";
import { IBook } from "../models/Book";
import { catchAsync } from "../utils/catchAsync";
import { sendSuccess } from "../utils/response";
import { AppError } from "../utils/appError";

export class BookController {
  private bookService = new BookService();

  getBooks = catchAsync(async (req: Request, res: Response): Promise<void> => {
    const page = parseInt(req.query.page as string || "1", 10);
    const limit = parseInt(req.query.limit as string || "10", 10);

    const { books, total } = await this.bookService.getBooks(page, limit);
    const totalPages = Math.ceil(total / limit);

    sendSuccess<IBook[]>(
      res,
      "Books retrieved successfully",
      books,
      200,
      {
        page,
        limit,
        total,
        totalPages,
      }
    );
  });

  createBook = catchAsync(
    async (req: Request, res: Response): Promise<void> => {
      const { name, author, publishYear, description } = req.body;
      const book = await this.bookService.createBook({
        name,
        author,
        publishYear,
        description,
      });
      sendSuccess<IBook>(res, "Book created successfully", book, 201);
    },
  );

  getBook = catchAsync(
    async (req: Request, res: Response): Promise<void> => {
      const bookId = req.params.id;
      const book = await this.bookService.getBook(bookId as string);

      if (!book) {
        throw new AppError("Book not found", 404);
      }

      sendSuccess<IBook>(res, "Book retrieved successfully", book, 200);
    },
  );

  deleteBook = catchAsync(
    async (req: Request, res: Response):Promise<void>=> {
          const book = await this.bookService.deleteBook(req.params.id as string);
       sendSuccess<IBook>(res, "Book deleted successfully", book, 200);
    }
  )
}

