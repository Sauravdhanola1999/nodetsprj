import { Book, IBook } from "../models/Book";
import { AppError } from "../utils/appError";

export class BookService {
  async getBooks(
    page: number,
    limit: number,
  ): Promise<{ books: IBook[]; total: number }> {
    const skip = (page - 1) * limit;
    const [books, total] = await Promise.all([
      Book.find().skip(skip).limit(limit),
      Book.countDocuments(),
    ]);
    return { books, total };
  }

  async createBook(data: Partial<IBook>): Promise<IBook> {
    const book = await Book.create(data);
    return book;
  }

  async getBook(id: string): Promise<IBook | null> {
    const book = await Book.findById(id);
    return book;
  }

  async deleteBook(id: string): Promise<IBook> {
    const book = await Book.findByIdAndDelete(id);
    if (!book) {
      throw new AppError("Book not found", 404);
    }

    return book;
  }
}
