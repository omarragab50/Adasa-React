import { BookOpen, PenTool, Newspaper, Users } from "lucide-react";

export default function AboutHero() {
    return (
        <section
        dir="rtl"
        className="relative flex items-center justify-center overflow-hidden bg-[#0a0a0a] px-5 py-24"
        >
        <div
            className="absolute inset-0"
            style={{
            backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            }}
        />

        <div className="absolute -bottom-10 -right-10 h-100 w-md rounded-full bg-orange-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-72 w-160 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            من نحن
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            </span>

            <h1 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
            مهمتنا هي{" "}
            <span className="bg-linear-to-l from-orange-500 to-amber-400 bg-clip-text text-transparent">
                الإعلام والإلهام
            </span>
            </h1>

            <p className="mb-12 max-w-3xl text-lg leading-8 text-neutral-400">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح
            عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على
            تنمية مهاراتهم من خلال محتوى عالي الجودة.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
            <div className="flex w-44 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-6 transition-transform duration-300 hover:scale-110">
                <Users size={22} className="text-orange-500" />
                <span className="text-2xl font-bold text-orange-400">+2 مليون</span>
                <span className="text-xs font-bold text-neutral-500">قارئ شهرياً</span>
            </div>

            <div className="flex w-44 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-6 transition-transform duration-300 hover:scale-110">
                <Newspaper size={22} className="text-orange-500" />
                <span className="text-2xl font-bold text-orange-400">500+</span>
                <span className="text-xs font-bold text-neutral-500">مقالة منشورة</span>
            </div>

            <div className="flex w-44 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-6 transition-transform duration-300 hover:scale-110">
                <PenTool size={22} className="text-orange-500" />
                <span className="text-2xl font-bold text-orange-400">50+</span>
                <span className="text-xs font-bold text-neutral-500">كاتب خبير</span>
            </div>

            <div className="flex w-44 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-6 transition-transform duration-300 hover:scale-110">
                <BookOpen size={22} className="text-orange-500" />
                <span className="text-2xl font-bold text-orange-400">15+</span>
                <span className="text-xs font-bold text-neutral-500">تصنيف</span>
            </div>
            </div>
        </div>
        </section>
    );
}