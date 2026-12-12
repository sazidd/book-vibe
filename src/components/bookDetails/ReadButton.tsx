"use client";
import { BooksContext } from '@/context/BookContext';
import { IBook } from '@/type/books.type';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';

const ReadButton = ({ book }: { book: IBook }) => {

    const { readBooks, setReadBooks } = useContext(BooksContext);

    const handleReadBook = () => {
        console.log("read book button triggered", book);

        setReadBooks([...readBooks, book]);
        toast.success(`You have read'"${book.bookName}"`)
    };
    return (
        <button className="btn btn-success text-white rounded-xl px-8" onClick={() => handleReadBook()}>
            Read
        </button>
    );
};

export default ReadButton;