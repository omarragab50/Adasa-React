import { Clock, ChevronLeft } from "lucide-react";
import { Link } from 'react-router-dom';

export default function PostArticle({ card }) {

    return (
        <Link 
        to={`/blogs/${card.slug}`}
        className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#141414] transition hover:-translate-y-1 hover:border-orange-500/40"
        >
        <div className="relative h-52 overflow-hidden">
            <img
            src={card.image}
            alt={card.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-bold">
            {card.category}
            </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
            <div className="mb-3 flex items-center gap-2 text-xs text-gray-500">
            <Clock size={14} />
            <span>{card.readTime}</span>
            <span>•</span>
            <span>{card.date}</span>
            </div>

            <h3 className="mb-2 line-clamp-2 text-lg font-bold">{card.title}</h3>
            <p className="mb-5 line-clamp-2 text-sm text-gray-400">{card.excerpt}</p>

            <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-3">
                <img
                src={card.author.avatar}
                alt={card.author.name}
                className="h-9 w-9 rounded-full object-cover"
                />
                <div className="leading-tight">
                <p className="text-sm font-semibold">{card.author.name}</p>
                <p className="text-xs text-gray-500">{card.author.role}</p>
                </div>
            </div>

            <span
                href={`/posts/${card.slug}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-orange-500/40 text-orange-500 transition hover:bg-orange-500 hover:text-white"
            >
                <ChevronLeft size={16} />
            </span>
            </div>
        </div>
        </Link>
    );
}