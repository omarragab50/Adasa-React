import { useState } from "react";
import PostArticle from './../PostArticle/PostArticle';
import SearchCard from './../SearchCard/SearchCard';
import CategoryFilter from './../CategoriesFilter/CategoriesFilter';
import { appCategorys, appPosts } from './../../data';



export default function ArticleBlog() {
    const posts = appPosts.posts;
    const categories = appCategorys.categories;
    const [activeCategory, setActiveCategory] = useState("جميع المقالات");
    const [search, setSearch] = useState("");
    // ده ai الفقره دي
    const filteredPosts = posts.filter(
        (post) =>
        (activeCategory === "جميع المقالات" || post.category === activeCategory) &&
        post.title.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <section dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white">
        <div className="border-b border-white/10">
            <div className="mx-auto  flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
            <SearchCard value={search} onChange={setSearch} />

            <CategoryFilter
                categories={categories}
                active={activeCategory}
                onChange={setActiveCategory} />
            </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 py-10">
            {filteredPosts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.map((card) => (
                <PostArticle key={card.id} card={card} />
                ))}
            </div>
            ) : (
            <p className="py-20 text-center text-gray-500"> 
                لا توجد مقالات
            </p>
            )}
        </div>
        </section>
    );
}