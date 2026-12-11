import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { appPosts } from './../../data';
import ArticlesCard from './../ArticlesCard/ArticlesCard';


export default function Articles() {
    return (
        <section dir="rtl" className="bg-[#0a0a0a] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
            <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500">
                <span className="h-1 w-1 rounded-full bg-orange-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                الأحدث
                </span>

                <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl md:text-6xl">
                أحدث المقالات
                </h2>
                <p className="mt-3 text-sm text-neutral-400 sm:text-base">
                محتوى جديد طازج من المطبعة
                </p>
            </div>

            <Link
                to="/blog"
                className="group flex items-center gap-2 text-sm font-bold text-orange-500"
            >
                عرض جميع المقالات
                <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
                />
            </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {appPosts.posts.slice(3, 6).map((post) => (
                <ArticlesCard key={post.id} post={post} />
            ))}
            </div>
        </div>
        </section>
    );
}