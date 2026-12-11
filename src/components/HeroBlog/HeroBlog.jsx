import { Newspaper } from "lucide-react";

export default function HeroBlog() {
    return (
        <section
        dir="rtl"
        className="relative overflow-hidden bg-[#0a0a0a] px-4 py-16 sm:py-20"
        >
        
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[60px_60px]" />
        
        <div className="pointer-events-none absolute left-1/3 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute right-1/4 top-1/3 h-64 w-64 rounded-full bg-amber-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <Newspaper size={14} />
            مدونتنا
            </span>

            <h1 className="mt-6 text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            استكشف{" "}
            <span className="bg-linear-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
                مقالاتنا
            </span>
            </h1>

            <p className="mt-5 text-sm text-neutral-400 sm:text-base md:text-lg">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </p>
        </div>
        </section>
    );
}