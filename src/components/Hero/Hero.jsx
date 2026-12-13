import { Link } from "react-router-dom";
import { ArrowLeft, Info, Newspaper, Users, FolderOpen, PenTool } from "lucide-react";

export default function Hero() {
    return (
      <section
        dir="rtl"
        className="relative flex min-h-[calc(100vh-77px)] items-center justify-center overflow-hidden bg-[#0a0a0a] px-5 py-20"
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
          
          <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xl text-[#C9ADA0]">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            مرحباً بك في عدسة
          </span>

          
          <h1 className="mb-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            اكتشف <span className="text-orange-400">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          
          <p className="mb-10 max-w-xl text-lg leading-8 text-neutral-400">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          
          <div className="mb-16 flex flex-wrap justify-center gap-4">
            <Link
              to="/blogs"
              className="group flex items-center gap-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 px-8 py-4 font-bold text-white transition hover:brightness-110    duration-200 hover:-translate-y-0.5"
            >
              استكشف المقالات
              <ArrowLeft
                size={18}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>

            <Link
              to="/about"
              className="flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-4 font-bold text-white transition hover:border-orange-500 hover:text-orange-500"
            >
              <Info size={18} />
              اعرف المزيد
            </Link>
          </div>

          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex w-36 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-5 transition-transform duration-300 hover:scale-110">
              <Newspaper size={22} className="text-orange-500" />
              <span className="text-2xl font-bold text-orange-400">+50</span>
              <span className="text-xs font-bold text-neutral-500">مقالة</span>
            </div>

            <div className="flex w-36 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-5 transition-transform duration-300 hover:scale-110">
              <Users size={22} className="text-orange-500" />
              <span className="text-2xl font-bold text-orange-400">+10 ألف</span>
              <span className="text-xs font-bold text-neutral-500">قارئ</span>
            </div>

            <div className="flex w-36 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-5 transition-transform duration-300 hover:scale-110">
              <FolderOpen size={22} className=" text-orange-500" />
              
              <span className="text-2xl font-bold text-orange-400">4</span>
              <span className="text-xs font-bold text-neutral-500">تصنيفات</span>
            </div>

            <div className="flex w-36 flex-col items-center gap-1 rounded-2xl border border-neutral-800 bg-neutral-900/60 py-5 transition-transform duration-300 hover:scale-110 ">
              <PenTool size={22} className="text-orange-500" />
              <span className="text-2xl font-bold text-orange-400">6</span>
              <span className="text-xs font-bold text-neutral-500">كاتب</span>
            </div>
          </div>
        </div>
      </section>
    );
  }