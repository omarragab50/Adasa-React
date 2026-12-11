import { appPosts } from './../../data';

import { Mail } from "lucide-react";

export default function Subscribe() {

    let avtar1 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
    let avtar2 = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
    let avtar3 = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"

    return (
        <section dir="rtl" className="relative bg-[#0a0a0a] px-4 py-20 sm:px-6">
        <div className="relative mx-auto max-w-3xl rounded-3xl border border-neutral-800 bg-[#161616] px-6 py-14 text-center sm:px-12 z-40">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-orange-500 to-orange-600 text-white">
            <Mail size={28} />
            </div>


            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            اشترك في{" "}
            <span className="bg-linear-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                نشرتنا الإخبارية
            </span>
            </h2>
            <p className="mt-3 text-sm text-neutral-400 sm:text-base">
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            <form
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
            <input
                type="email"
                required
                
                
                placeholder="أدخل بريدك الإلكتروني"
                className="h-14 flex-1 rounded-2xl border border-neutral-800 bg-[#0a0a0a] px-5 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none"
            />
            <button
                type="submit"
                className="h-14 rounded-2xl bg-linear-to-r from-orange-500 to-orange-600 px-8 text-sm font-bold text-white transition hover:brightness-110"
            >
                اشترك الآن
            </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs text-neutral-500">
            <div className="flex -space-x-2 space-x-reverse">
                <img
                src={avtar1}
                alt=""
                className="h-7 w-7 rounded-full border-2 border-[#161616] object-cover"
                />
                <img
                src={avtar2}
                alt=""
                className="h-7 w-7 rounded-full border-2 border-[#161616] object-cover"
                />
                <img
                src={avtar3}
                alt=""
                className="h-7 w-7 rounded-full border-2 border-[#161616] object-cover"
                />
            </div>

            <span>
                انضم لـ <b className="text-white">+10,000</b> مصور
            </span>
            <span>•</span>
            <span>بدون إزعاج</span>
            <span>•</span>
            <span>إلغاء الاشتراك في أي وقت</span>
            </div>
            
        </div>
        <div className="absolute top-2 right-240 h-100 w-md rounded-full bg-orange-500/10 blur-3xl" />
        </section>
    );
}