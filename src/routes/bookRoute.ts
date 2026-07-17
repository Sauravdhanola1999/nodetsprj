import { Router } from "express";
import { BookController } from "../controllers/bookController";
import { validate } from "../middlewares/validate";
import { createBookSchema, getBookSchema, getBooksSchema } from "../validators/bookValidator";

const bookRouter = Router();
const bookController = new BookController();

bookRouter.post("/create", validate(createBookSchema), bookController.createBook);
bookRouter.get("/", validate(getBooksSchema), bookController.getBooks);
bookRouter.get("/:id", validate(getBookSchema), bookController.getBook);


export default bookRouter;