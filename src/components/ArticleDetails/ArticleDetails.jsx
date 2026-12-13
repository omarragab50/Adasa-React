import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {Calendar,Camera,Clock,Link2,List,Mail,Share2,Tag,} from "lucide-react";
import { appPosts } from "./../../data";
import { FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

    export default function ArticleDetails() {
    const { slug } = useParams();
    const post = appPosts.posts.find((p) => p.slug === slug);

    // ai استخدمت
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);


    // ai استخدمت
    const [intro, ...rawSections] = post.content.split("\n\n## ");
    const sections = rawSections.map((s) => {
        const [title, ...body] = s.split("\n\n");
        return { title, text: body.join("\n\n") };
    });


    return (
        <div dir="rtl" className="min-h-screen bg-[#0a0a0a] text-white">
        <header className="relative h-120 overflow-hidden">
            <img
            src={post.image}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />

            <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-10">
            <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-gray-300">
                <span className="rounded-full bg-orange-500 px-4 py-1 text-xs font-bold text-white">
                {post.category}
                </span>
                <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.date}
                </span>
                <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime}
                </span>
            </div>

            <h1 className="mb-6 max-w-3xl text-3xl font-bold leading-snug md:text-5xl">
                {post.title}
            </h1>

            <div className="flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur">
                <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-12 w-12 rounded-full object-cover"
                />
                <div className="leading-tight">
                <p className="font-semibold">{post.author.name}</p>
                <p className="text-xs text-gray-400">{post.author.role}</p>
                </div>
            </div>
            </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-[1fr_320px]">
            <main className="min-w-0">
            <blockquote className="mb-8 rounded-2xl border border-orange-500/30 bg-orange-500/5 p-6 italic text-gray-300">
                "{post.excerpt}"
            </blockquote>

            <p className="mb-10 leading-loose text-gray-300">{intro}</p>

            <div className="space-y-10">
                {sections.map((section, i) => (
                <section key={i} id={`section-${i}`} className="scroll-mt-24">
                    <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                        <Camera size={18} />
                    </span>
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                    </div>
                    <p className="leading-loose text-gray-300">{section.text}</p>
                </section>
                ))}
            </div>

            <div className="mt-12 rounded-2xl border border-white/10 bg-[#141414] p-6">
                <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                    <Tag size={16} />
                </span>
                <h3 className="font-bold">الوسوم</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                    <span
                    key={tag}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400"
                    >
                    #{tag}
                    </span>
                ))}
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#141414] p-6">
                <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                    <Share2 size={16} />
                </span>
                <h3 className="font-bold">شارك المقال</h3>
                </div>

                <div className="flex gap-2">
                    <Link2 size={18}  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141414] text-sm font-bold text-gray-300 transition hover:border-orange-500 hover:text-orange-500"/>
                <a
                    href="https://web.whatsapp.com/login/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141414] text-sm font-bold text-gray-300 transition hover:border-orange-500 hover:text-orange-500"
                    aria-label="واتساب"
                >
                    <FaWhatsapp size={18} />
                </a>
                <a
                    href="https://www.linkedin.com/login/ar/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141414] text-sm font-bold text-gray-300 transition hover:border-orange-500 hover:text-orange-500"
                    aria-label="لينكدإن"
                >
                    <FaLinkedinIn  size={18} />
                </a>
                <a
                    href= "https://x.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141414] text-sm font-bold text-gray-300 transition hover:border-orange-500 hover:text-orange-500"
                    aria-label="X"
                >
                    <FaXTwitter  size={18} />
                </a>
                </div>
            </div>

            <div className="mt-6 flex items-center gap-5 rounded-2xl border border-white/10 bg-[#141414] p-6">
                <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-20 w-20 shrink-0 rounded-2xl border-2 border-orange-500/60 object-cover"
                />
                <div>
                <p className="text-xs font-bold text-orange-500">كاتب المقال</p>
                <p className="text-lg font-bold">{post.author.name}</p>
                <p className="mb-2 text-xs text-gray-500">{post.author.role}</p>
                <p className="text-sm text-gray-400">
                    مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                </p>
                </div>
            </div>
            </main>

            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-white/10 bg-[#141414] p-5">
                <div className="mb-4 flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500">
                    <List size={16} />
                </span>
                <h3 className="font-bold">محتويات المقال</h3>
                </div>

                <ul className="space-y-1">
                {sections.map((section, i) => (
                    <li key={i}>
                    <a
                        href={`#section-${i}`}
                        className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-orange-500"
                    >
                        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-white/5 text-[10px]">
                        {i + 1}
                        </span>
                        <span>{section.title}</span>
                    </a>
                    </li>
                ))}
                </ul>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#141414] p-4">
                <div className="rounded-xl bg-white/5 p-3 text-center">
                <Clock size={18} className="mx-auto mb-2 text-orange-500" />
                <p className="text-sm font-bold">{post.readTime}</p>
                <p className="text-[10px] text-gray-500">وقت القراءة</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3 text-center">
                <Calendar size={18} className="mx-auto mb-2 text-orange-500" />
                <p className="text-sm font-bold">{post.date}</p>
                <p className="text-[10px] text-gray-500">تاريخ النشر</p>
                </div>
            </div>

            <div className="rounded-2xl border border-orange-500/30 bg-orange-500/5 p-6 text-center">
                <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
                <Mail size={20} />
                </span>
                <h3 className="mb-1 font-bold">لا تفوّت جديدنا</h3>
                <p className="mb-4 text-xs text-gray-400">
                اشترك للحصول على أحدث المقالات
                </p>
                <Link
                to="/blogs"
                className="block rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                تصفح المزيد
                </Link>
            </div>
            </aside>
        </div>
        </div>
    );
}