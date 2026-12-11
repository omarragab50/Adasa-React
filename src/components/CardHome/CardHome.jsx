import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { appPosts } from './../../data';
import PostCard from './../PostCard/PostCard';


export default function FeaturedPosts() {
  return (
    <section dir="rtl" className="bg-[#0a0a0a] px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs text-orange-400">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              مميز
            </span>

            <h2 className="mb-3 text-4xl font-extrabold text-white md:text-5xl">
              مقالات مختارة
            </h2>
            <p className="text-neutral-500">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>

          <Link
            to="/blogs"
            className="group flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:brightness-110  duration-200 hover:-translate-y-0.5"
          >
            عرض الكل
            <ChevronLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </Link>
        </div>

        <div className="flex flex-col gap-6">
          {appPosts.posts.slice(0, 3).map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}