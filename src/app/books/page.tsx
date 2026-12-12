import BookCard from '@/components/shared/BookCard';
import { IBook } from '@/type/books.type';

const getBooks = async () => {

    try {

        const response = await fetch(`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/booksData.json`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching books data:", error);
        return [];
    }

};

const Books = async () => {
    const booksData = await getBooks();

    return (
        <section className="container mx-auto my-16 px-4">

            {/* Section Heading */}
            <div className="text-center mb-12 space-y-3">
                <p className="text-emerald-600 font-semibold uppercase tracking-widest text-sm">
                    Explore Our All the Collections
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-800">
                    Discover Your Next Favourite Book
                </h2>
                <p className="text-slate-500 max-w-xl mx-auto">
                    Find your next great read from our handpicked collection
                    of amazing books.
                </p>
            </div>

            {/* Books Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                {booksData.map((book: IBook, ind: number) => {
                    return <BookCard key={ind} book={book} />;
                })}

            </div>
        </section>
    );
};

export default Books;
