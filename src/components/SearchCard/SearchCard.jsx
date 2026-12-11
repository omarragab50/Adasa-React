import { Search } from "lucide-react";

export default function SearchCard({ value, onChange }) {
    return (
        <div className="relative w-full md:w-72">
        <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        />
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="ابحث في المقالات..."
            className="w-full rounded-xl border border-white/10 bg-[#141414] py-3 pl-4 pr-10 text-sm outline-none transition focus:border-orange-500"
        />
        </div>
    );
}