import { appCategorys } from "../../data";
import CategoryCard from './../CategoryCard/CategoryCard';



export default function Categories() {
    
    return (
        <section dir="rtl" className="bg-[#111] px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500">
                <span className="h-1 w-1 rounded-full bg-orange-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                التصنيفات
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl md:text-7xl">
                استكشف حسب الموضوع
            </h2>
            <p className="mt-3 text-sm text-neutral-400 sm:text-2xl">
                اعثر على محتوى مصمم حسب اهتماماتك
            </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {appCategorys.categories.map((category) => (
                <CategoryCard key={category.name} category={category} />
            ))}
            </div>
        </div>
        </section>
    );
}