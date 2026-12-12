import { IBook } from '@/type/books.type';
import Image from 'next/image';
import Link from 'next/link';
import { link } from 'node:fs';
import React from 'react';

interface IBookCardProps {
    book: IBook;
}

const BookCard = ({ book }: IBookCardProps) => {
    return (
        <div
            className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
        >

            {/* Book Image */}
            <div className="relative bg-slate-100 p-6 h-72 flex items-center justify-center overflow-hidden">

                <span className="absolute top-4 left-4 badge badge-success text-white">
                    {book.category}
                </span>

                <Image
                    src={book.image}
                    alt={book.bookName}
                    width={180}
                    height={240}
                    className="h-full w-auto object-contain drop-shadow-xl group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-bold text-slate-700">
                        {book.rating}
                    </span>
                </div>
            </div>

            {/* Book Details */}
            <div className="p-5 space-y-4">

                <div>
                    <h3 className="text-xl font-bold text-slate-800 line-clamp-1 group-hover:text-emerald-600 transition-colors">
                        {book.bookName}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1">
                        by {book.author}
                    </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {book.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="text-xs font-medium bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Book Information */}
                <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100">
                    <div>
                        <p className="text-xs text-slate-400">Pages</p>
                        <p className="font-semibold text-slate-700">
                            {book.totalPages}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-slate-400">Published</p>
                        <p className="font-semibold text-slate-700">
                            {book.yearOfPublishing}
                        </p>
                    </div>
                </div>

                {/* Button */}
                <Link href={`/books/${book.bookId}`}>
                    <button className="btn btn-success w-full rounded-xl text-white">
                        View Details
                        <span className="text-lg">→</span>
                    </button>
                </Link>

            </div>
        </div>
    );
};

export default BookCard;

