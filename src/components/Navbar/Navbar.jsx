import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Search, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      dir="rtl"
      className="sticky top-0 z-50 border-b border-neutral-800  bg-[#111]"
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        
        
        <Link to="/" className="flex items-center gap-2.5">
          <img src="/logo-GdqARQRt.png" alt="عدسة" className="h-11 w-11" />
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-bold text-white">عدسة</span>
            <span className="text-[11px] text-orange-500">
              عالم التصوير الفوتوغرافي
            </span>
          </div>
        </Link>

        
        
        <nav
          className={`absolute inset-x-4 top-full mt-2 flex-col gap-2 rounded-2xl border border-neutral-800 bg-[#161616] p-4 lg:static lg:mt-0 lg:flex lg:flex-row lg:gap-1 lg:rounded-full lg:p-1 ${
            open ? "flex" : "hidden"
          }`}
        >
          <NavLink
            to="/"
            end
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "rounded-xl bg-orange-500/10 px-5 py-3.5 text-orange-500 lg:rounded-full lg:bg-orange-500 lg:py-2.5 lg:text-white"
                : "rounded-xl px-5 py-3.5 text-neutral-400 hover:text-white lg:rounded-full lg:py-2.5"
            }
          >
            الرئيسية
          </NavLink>

          <NavLink
            to="/blogs"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "rounded-xl bg-orange-500/10 px-5 py-3.5 text-orange-500 lg:rounded-full lg:bg-orange-500 lg:py-2.5 lg:text-white"
                : "rounded-xl px-5 py-3.5 text-neutral-400 hover:text-white lg:rounded-full lg:py-2.5"
            }
          >
            المدونة
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "rounded-xl bg-orange-500/10 px-5 py-3.5 text-orange-500 lg:rounded-full lg:bg-orange-500 lg:py-2.5 lg:text-white"
                : "rounded-xl px-5 py-3.5 text-neutral-400 hover:text-white lg:rounded-full lg:py-2.5"
            }
          >
            من نحن
          </NavLink>

          
          
          <Link
            to="/blogs"
            onClick={() => setOpen(false)}
            className="rounded-full bg-orange-500 px-7 py-4 text-center font-bold text-white lg:hidden"
          >
            ابدأ القراءة
          </Link>
        </nav>

        
        <div className="flex flex-row-reverse items-center gap-4">
          <Link
            to="/blogs"
            className="hidden rounded-full bg-orange-500 px-7 py-3.5 font-bold text-white transition duration-200 hover:-translate-y-0.5 lg:block"
          >
            ابدأ القراءة
          </Link>

            <button className="hidden cursor-pointer text-neutral-400 hover:text-orange-400 lg:block">
                <Search size={20} />
            </button>
            <button onClick={() => setOpen(!open)} className="text-white lg:hidden">
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
        </div>
      </div>
    </header>
  );
}