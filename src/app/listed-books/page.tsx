'use client';
import ListedBookCard from '@/components/shared/ListedBookCard';
import { BooksContext } from '@/context/BookContext';
import { IBook } from '@/type/books.type';
import React, { useContext, useState } from 'react';

type SortOption = 'rating' | 'pages' | 'year';

const ListedBooks = () => {
    const { readBooks, wishlist } = useContext(BooksContext);
    const [sortBy, setSortBy] = useState<SortOption>('rating');

    const sortBooks = (books: IBook[]) => {
        const sortedBooks = [...books];

        if (sortBy === 'rating') {
            sortedBooks.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === 'pages') {
            sortedBooks.sort((a, b) => b.totalPages - a.totalPages);
        } else if (sortBy === 'year') {
            sortedBooks.sort((a, b) => b.yearOfPublishing - a.yearOfPublishing);
        }

        return sortedBooks;
    };

    const sortedReadBooks = sortBooks(readBooks);
    const sortedWishlist = sortBooks(wishlist);

    return (
        <div className="container mx-auto py-[20px]">
            <h2 className="my-4 bg-amber-100 rounded-3xl py-16 font-bold text-4xl text-center">
                Listed books
            </h2>

            <div className="text-center mb-4">
                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="select select-warning"
                >
                    <option value="" disabled>
                        Sort by
                    </option>
                    <option value="rating">Rating</option>
                    <option value="pages">Number of pages</option>
                    <option value="year">Published Year</option>
                </select>
            </div>

            <div className="tabs tabs-lift">
                <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label={`Read Books (${readBooks.length})`}
                />
                <div className="tab-content bg-base-100 border-base-300 p-6 space-y-3">
                    {sortedReadBooks.length > 0 ? (
                        sortedReadBooks.map((book: IBook) => (
                            <ListedBookCard key={book.bookId} book={book} />
                        ))
                    ) : (
                        <p className="text-center text-lg font-semibold">
                            No read books found
                        </p>
                    )}
                </div>

                <input
                    type="radio"
                    name="my_tabs_3"
                    className="tab"
                    aria-label={`Wish List (${wishlist.length})`}
                    defaultChecked
                />
                <div className="tab-content bg-base-100 border-base-300 p-6 space-y-3">
                    {sortedWishlist.length > 0 ? (
                        sortedWishlist.map((book: IBook) => (
                            <ListedBookCard key={book.bookId} book={book} />
                        ))
                    ) : (
                        <p className="text-center text-lg font-semibold">
                            No wishlist books found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ListedBooks;