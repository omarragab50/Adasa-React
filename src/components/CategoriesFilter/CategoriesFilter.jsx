export default function CategoryFilter({ categories, active, onChange }) {

    return (
        <div className="flex gap-2 overflow-x-auto ">
        <button
            onClick={() => onChange("جميع المقالات")}
            className={active === "جميع المقالات" ? "whitespace-nowrap rounded-xl cursor-pointer border border-orange-500 bg-orange-500 px-4 py-2 text-sm font-medium text-white transition" : "whitespace-nowrap cursor-pointer rounded-xl border border-white/10 bg-[#141414] px-4 py-2 text-sm font-medium text-gray-300 transition hover:border-orange-500/50"}
        >
            جميع المقالات
        </button>

        {categories.map((category) => (
            <button
            key={category.name}
            onClick={() => onChange(category.name)}
            className={active === category.name ? "whitespace-nowrap rounded-xl border border-orange-500 bg-orange-500 px-4 py-2 text-sm font-medium text-white transition cursor-pointer" : "whitespace-nowrap cursor-pointer rounded-xl border border-white/10 bg-[#141414] px-4 py-2 text-sm font-medium text-gray-300 transition hover:border-orange-500/50"}
            >
            {category.name}
            </button>
        ))}
        </div>
    );
}