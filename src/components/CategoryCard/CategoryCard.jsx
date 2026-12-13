import { Link } from "react-router-dom";
import { ChevronLeft, Settings, User, Mountain, SlidersHorizontal, Camera } from "lucide-react";

const icons = { Settings, User, Mountain, SlidersHorizontal, Camera };

export default function CategoryCard({ category }) {
    const Icon = icons[category.icon];

    return (
        <Link
            to="/blogs"
            dir="rtl"
            className="group flex h-40 flex-col justify-between rounded-2xl border border-neutral-800 bg-[#161616] p-5 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-linear-to-br hover:from-orange-500 hover:to-yellow-500"
        >
            <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500 transition group-hover:bg-white/25 group-hover:text-white">
                    {<Icon size={22} />}
                </div>

                <ChevronLeft
                    size={32}
                    className="rounded-full bg-white/25 p-1.5 text-white opacity-0 transition group-hover:opacity-100"
                />
            </div>

            <div>
                <h3 className="font-bold text-white">{category.name}</h3>
                <p className="mt-1 text-xs text-neutral-500 transition group-hover:text-white/80 md:text-[16px]">
                    {category.count} مقالة
                </p>
            </div>
        </Link>
    );
}