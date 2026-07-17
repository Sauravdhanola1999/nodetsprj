import { model, Schema } from "mongoose";

interface IBook {
    name: string,
    author: string,
    publishYear: number,
    description: string,
}

const BookSchema = new Schema<IBook>({
    name: {
        type: String,
        required: true
    }, 
    author: {
        type: String,
        required: true,
        trim: true
    },
    publishYear: {
        type: Number,
        required: true,
    },
    description: {
        type: String,
        trim: true
    }
})


const Book = model<IBook>("Book", BookSchema)

export {IBook, Book}