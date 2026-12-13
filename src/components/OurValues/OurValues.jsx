import { Target, Zap, Handshake, RefreshCw } from "lucide-react";

export default function OurValues() {
    return (
        <section dir="rtl" className="bg-[#111111] px-5 py-20">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <h2 className="mb-3 flex items-center gap-3 text-3xl font-bold text-white">
            <span className="h-7 w-1 rounded-full bg-orange-500" />
            قيمنا
            <span className="h-7 w-1 rounded-full bg-orange-500" />
            </h2>

            <p className="mb-14 text-sm text-neutral-400">
            المبادئ التي توجه كل ما نقوم بإنشائه
            </p>

            <div className="flex flex-wrap justify-center gap-5">
            <div className="flex w-60 flex-col items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-7 transition-transform duration-300 hover:scale-105">
                <Target size={30} className="text-orange-500" />
                <h3 className="font-bold text-white">الجودة أولاً</h3>
                <p className="text-xs font-bold text-neutral-500">محتوى مدروس ومكتوب بخبرة</p>
            </div>

            <div className="flex w-60 flex-col items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-7 transition-transform duration-300 hover:scale-105">
                <Zap size={30} className="text-orange-500" />
                <h3 className="font-bold text-white">تركيز عملي</h3>
                <p className="text-xs font-bold text-neutral-500">
                أمثلة واقعية يمكنك تطبيقها اليوم
                </p>
            </div>

            <div className="flex w-60 flex-col items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-7 transition-transform duration-300 hover:scale-105">
                <Handshake size={30} className="text-orange-500" />
                <h3 className="font-bold text-white">المجتمع</h3>
                <p className="text-xs font-bold text-neutral-500">تعلم مع آلاف المصورين</p>
            </div>

            <div className="flex w-60 flex-col items-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-900/60 px-5 py-7 transition-transform duration-300 hover:scale-105">
                <RefreshCw size={30} className="text-orange-500" />
                <h3 className="font-bold text-white">دائماً محدث</h3>
                <p className="text-xs font-bold text-neutral-500">
                أحدث الاتجاهات وأفضل الممارسات
                </p>
            </div>
            </div>
        </div>
        </section>
    );
}