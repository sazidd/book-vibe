import ReadButton from '@/components/bookDetails/ReadButton';
import WishListButton from '@/components/bookDetails/WishListButton';
import { IBook } from '@/type/books.type';
import Image from 'next/image';
import React from 'react';

interface IbookDetailspageProps {
    params: Promise<{
        id: string;
    }>;
}

const getBooks = async () => {
    try {

        const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching books data:", error);
        return [];
    }
}


const BookDetailsPage = async ({ params }: IbookDetailspageProps) => {

    const { id } = await params;
    const booksData = await getBooks();
    const book = booksData.find((book: IBook) => String(book.bookId) === id) as IBook;

    return (

        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 p-6 md:p-12">

                {/* Book Cover */}
                <div className="bg-gradient-to-br from-emerald-50 to-slate-100 rounded-2xl min-h-[400px] md:min-h-[550px] flex items-center justify-center p-8 relative">

                    <span className="absolute top-6 left-6 bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-full">
                        {book.category}
                    </span>

                    <Image
                        src={book.image}
                        alt={book.bookName}
                        width={350}
                        height={480}
                        className="max-h-[460px] w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Book Information */}
                <div className="flex flex-col justify-center py-4 space-y-6">

                    <div>
                        <p className="text-emerald-600 font-semibold text-sm uppercase tracking-widest mb-3">
                            Book Details
                        </p>

                        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-800 leading-tight">
                            {book.bookName}
                        </h1>

                        <p className="text-slate-500 mt-4 text-lg">
                            By <span className="font-semibold text-slate-700">
                                {book.author}
                            </span>
                        </p>
                    </div>

                    <div className="flex items-center justify-between border-y border-slate-100 py-5">
                        <span className="text-slate-600 font-medium">
                            {book.category}
                        </span>

                        <div className="flex items-center gap-2">
                            <span className="text-yellow-500 text-xl">★</span>
                            <span className="font-bold text-slate-800">
                                {book.rating}
                            </span>
                            <span className="text-slate-400 text-sm">/ 5</span>
                        </div>
                    </div>

                    {/* Review */}
                    <div className="space-y-3">
                        <h3 className="font-bold text-slate-800 text-lg">
                            Book Review
                        </h3>
                        <p className="text-slate-500 leading-7 text-sm md:text-base">
                            {book.review}
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="font-bold text-slate-800">Tags:</span>

                        {book.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>

                    {/* Book Information */}
                    <div className="border-y border-slate-100 py-5 space-y-4">

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Number of Pages:</span>
                            <span className="font-bold text-slate-800">{book.totalPages}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Publisher:</span>
                            <span className="font-bold text-slate-800">{book.publisher}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Year of Publishing:</span>
                            <span className="font-bold text-slate-800">{book.yearOfPublishing}</span>
                        </div>

                        <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Rating:</span>
                            <span className="font-bold text-slate-800">{book.rating}</span>
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 pt-2">
                        <ReadButton book={book} />

                        <WishListButton book={book} />
                    </div>

                </div>
            </div>
        </div>

    );
};

export default BookDetailsPage;