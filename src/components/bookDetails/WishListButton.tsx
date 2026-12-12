"use client";
import { BooksContext } from '@/context/BookContext';
import { IBook } from '@/type/books.type';
import React, { useContext } from 'react';
import { toast } from 'react-toastify';

const WishListButton = ({ book }: { book: IBook }) => {

    const { wishlist, setWishlist } = useContext(BooksContext);

    const handleAddToWishlist = () => {
        console.log("read book button triggered", book);

        setWishlist([...wishlist, book]);
        toast.success(`You have read'"${book.bookName}"`)
    };
    return (
        <button className="btn btn-primary text-white rounded-xl px-8" onClick={() => handleAddToWishlist()}>
            Wishlist
        </button>
    );
};

export default WishListButton;