
import Image from 'next/image';
import React from 'react';
import bannerImg from '@/assets/hero_img.jpg';

const Banner = () => {
    return (
        <section className="py-12 md:py-20 px-4">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 md:gap-6 bg-gradient-to-br from-emerald-50 via-slate-50 to-green-100 rounded-3xl p-8 md:p-12 lg:p-16 overflow-hidden">

                    {/* Left Content */}
                    <div className="space-y-6 text-center md:text-left">
                        <span className="inline-block text-sm font-semibold tracking-wider uppercase text-emerald-700 bg-emerald-100 px-4 py-2 rounded-full">
                            Discover Your Next Read
                        </span>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
                            Books to
                            <span className="text-emerald-600"> freshen up </span>
                            your bookshelf
                        </h1>

                        <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-lg mx-auto md:mx-0">
                            Explore a world of stories, knowledge, and inspiration.
                            Find your next favourite book and make every page count.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                            <button className="btn btn-success rounded-full px-8 text-white shadow-lg shadow-emerald-200 hover:shadow-xl transition-all">
                                Explore Books
                            </button>

                            <button className="btn btn-outline rounded-full px-8 border-slate-300 text-slate-700 hover:bg-slate-900 hover:text-white">
                                Learn More
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative flex justify-center items-center">
                        <div className="absolute w-64 h-64 md:w-80 md:h-80 bg-emerald-200/50 rounded-full blur-3xl"></div>

                        <Image
                            src={bannerImg}
                            alt="Discover your next favourite book"
                            priority
                            className="relative w-full max-w-md h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Banner;
