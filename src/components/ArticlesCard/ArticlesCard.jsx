import { Link } from "react-router-dom";
import { Clock, ChevronLeft } from "lucide-react";

export default function ArticlesCard({ post }) {

    return (
        <Link
        to={`/blogs/${post.slug}`}
        dir="rtl"
        className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-800 bg-[#161616] transition duration-300 hover:border-orange-500/40   hover:-translate-y-1"
        >
        <div className="relative h-52 overflow-hidden">
            <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute right-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-white">
            {post.category}
            </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
            <div className="mb-3 flex items-center gap-2 text-xs text-neutral-500">
            <Clock size={14} />
            <span>{post.readTime}</span>
            <span>•</span>
            <span>{post.date}</span>
            </div>

            <h3 className="mb-3 text-lg font-bold leading-snug text-white transition group-hover:text-orange-500">
            {post.title}
            </h3>

            <p className="mb-6 text-sm leading-7 text-neutral-500">
            {post.excerpt}
            </p>

            <div className="mt-auto flex items-center justify-between border-t border-neutral-800 pt-4">
            <div className="flex items-center gap-3">
                <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full object-cover"
                />
                <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-white">
                    {post.author.name}
                </span>
                <span className="text-xs text-neutral-500">
                    {post.author.role}
                </span>
                </div>
            </div>

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
                <ChevronLeft size={16} />
            </span>
            </div>
        </div>
        </Link>
    );
}