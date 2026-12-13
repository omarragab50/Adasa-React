    import { Link } from "react-router-dom";
    import { Clock, ArrowLeft, Star } from "lucide-react";

    export default function PostCard({ post }) {

    return (
        <Link
        to={`/blogs/${post.slug}`}
        dir="rtl"
        className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-800 bg-[#161616] transition duration-300 hover:border-orange-500/40 md:flex-row"
        >
        <div className="relative h-64 overflow-hidden md:h-auto md:w-1/2">
            <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            
            <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-linear-to-r from-amber-500 to-orange-500 px-3 py-1 text-xs font-bold text-white">
                <Star size={12} className="fill-white" />
                مميز
            </span>
        </div>

        <div className="flex flex-col p-8 md:w-1/2">
            <div className="mb-5 flex items-center gap-3 text-xs">
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 font-bold text-orange-500">
                {post.category}
            </span>
            <span className="flex items-center gap-1.5 text-neutral-500">
                <Clock size={14} />
                {post.readTime}
            </span>
            </div>

            <h3 className="mb-4 text-2xl font-bold leading-snug text-white">
            {post.title}
            </h3>
            <p className="mb-8 text-sm leading-7 text-neutral-500">
            {post.excerpt}
            </p>

            <div className="mt-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="relative">
                <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-12 w-12 rounded-full object-cover"
                />
                <span className="absolute bottom-0 left-0 h-3 w-3 rounded-full border-2 border-[#161616] bg-orange-500" />
                </div>

                <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-white">
                    {post.author.name}
                </span>
                <span className="text-xs text-neutral-500">{post.date}</span>
                </div>
            </div>

            <span className="flex items-center gap-2 text-sm font-bold text-orange-500">
                اقرأ المقال
                <ArrowLeft
                size={16}
                className="transition-transform duration-300 group-hover:-translate-x-1"
                />
            </span>
            </div>
        </div>
        </Link>
    );
    }