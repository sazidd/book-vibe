import { IBook } from '@/type/books.type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const ListedBookCard = ({ book }: { book: IBook }) => {
    return (
        <div className="group bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 md:p-5">

            <div className="flex flex-col sm:flex-row gap-5 items-center">

                {/* Book Image */}
                <div className="w-full sm:w-36 h-48 sm:h-44 shrink-0 bg-gradient-to-br from-emerald-50 to-slate-100 rounded-xl flex items-center justify-center p-4">
                    <Image
                        src={book.image}
                        alt={book.bookName}
                        width={120}
                        height={160}
                        className="h-full w-auto object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                </div>

                {/* Book Information */}
                <div className="flex-1 w-full space-y-3">

                    {/* Title and Author */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">
                            {book.bookName}
                        </h2>
                        <p className="text-sm text-slate-500 mt-1">
                            By : <span className="font-medium text-slate-700">{book.author}</span>
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                        <span className="font-bold text-slate-800">Tag:</span>

                        {book.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Additional Information */}
                    <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">

                        <div className="flex items-center gap-2">
                            <span className="text-emerald-600">◷</span>
                            <span>Year of Publishing: <strong className="text-slate-700">{book.yearOfPublishing}</strong></span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-emerald-600">♧</span>
                            <span>Publisher: <strong className="text-slate-700">{book.publisher}</strong></span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="text-emerald-600">▤</span>
                            <span>Pages: <strong className="text-slate-700">{book.totalPages}</strong></span>
                        </div>

                    </div>

                    {/* Category, Rating and Button */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">

                        <span className="bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-xs font-semibold">
                            Category: {book.category}
                        </span>

                        <span className="bg-amber-50 text-amber-600 px-4 py-2 rounded-full text-xs font-semibold">
                            ★ Rating: {book.rating}
                        </span>

                        <Link
                            href={`/books/${book.bookId}`}
                            className="btn btn-success btn-sm rounded-full text-white px-6"
                        >
                            View Details →
                        </Link>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ListedBookCard;