import { Book, IBook } from "../models/Book";

export class BookService {
  async getBooks(): Promise<IBook[]> {
    const books = await Book.find();
    return books;
  }

  async createBook(data: Partial<IBook>): Promise<IBook> {
    const book = await Book.create(data);
    return book;
  }

  async getBook(id: string): Promise<IBook | null> {
    const book = await Book.findById(id);
    return book;
  }
}
