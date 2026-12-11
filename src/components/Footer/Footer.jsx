import { Link } from "react-router-dom";
import { ChevronLeft, Heart } from "lucide-react";
import { FaYoutube, FaLinkedin, FaGithub, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer dir="rtl" className="border-t border-neutral-800 bg-[#0a0a0a]">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        {/* ========== عن عدسة ========== */}
        <div>
          <Link to="/" className="mb-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-orange-500 to-orange-600 text-xl font-bold text-white">
              ع
            </span>
            <span className="text-xl font-bold text-white">عدسة</span>
          </Link>

          <p className="mb-6 max-w-xs text-sm leading-7 text-neutral-500">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم.
          </p>

          <div className="flex gap-3">
            <a
              href="https://x.com/"
              target="_blank"
              
              aria-label="إكس"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30"
            >
              <FaXTwitter size={18} />
            </a>
            <a
              href="https://github.com/"
              target="_blank"
              aria-label="جيت هب"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30"
            >
              <FaGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              aria-label="لينكدإن"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="https://www.youtube.com/"
              target="_blank"
              aria-label="يوتيوب"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:bg-orange-500 hover:text-white hover:shadow-lg hover:shadow-orange-500/30"
            >
              <FaYoutube size={18} />
            </a>
            
          </div>
        </div>

        
        <div>
          <h3 className="mb-5 flex items-center gap-3 font-bold text-white">
            <span className="h-0.5 w-6 bg-orange-500" />
            استكشف
          </h3>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link
                to="/"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                الرئيسية
              </Link>
            </li>
            <li>
              <Link
                to="/blogs"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                المدونة
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                من نحن
              </Link>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="mb-5 flex items-center gap-3 font-bold text-white">
            <span className="h-0.5 w-6 bg-orange-500" />
            التصنيفات
          </h3>

          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link
                to="/blog?category=إضاءة"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                إضاءة
              </Link>
            </li>
            <li>
              <Link
                to="/blog?category=بورتريه"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                بورتريه
              </Link>
            </li>
            <li>
              <Link
                to="/blog?category=مناظر طبيعة"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                مناظر طبيعة
              </Link>
            </li>
            <li>
              <Link
                to="/blog?category=تقنيات"
                className="group flex items-center text-neutral-500 transition-colors duration-300 hover:text-orange-500"
              >
                <ChevronLeft
                  size={14}
                  className="w-0 opacity-0 transition-all duration-300 group-hover:me-1 group-hover:w-3.5 group-hover:opacity-100"
                />
                تقنيات
              </Link>
            </li>
          </ul>
        </div>

        
        <div>
          <h3 className="mb-5 flex items-center gap-3 font-bold text-white">
            <span className="h-0.5 w-6 bg-orange-500" />
            ابق على اطلاع
          </h3>

          <p className="mb-5 text-sm leading-7 text-neutral-500">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>

          <form  className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3.5 text-sm text-white placeholder-neutral-600 outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              className="rounded-full cursor-pointer transition duration-200 hover:-translate-y-0.5 bg-linear-to-r from-orange-500 to-orange-600 py-3.5 text-sm font-bold text-white  hover:brightness-110"
            >
              اشترك
            </button>
          </form>
        </div>
      </div>

      
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-neutral-600 sm:flex-row">
          <p className="flex items-center gap-1.5">
            © 2026 عدسة. صنع بكل
            <Heart size={14} className="fill-orange-500 text-orange-500" />
            جميع الحقوق محفوظة
          </p>

          <div className="flex gap-6">
            <Link to="/privacy" className="transition hover:text-orange-500">
              سياسة الخصوصية
            </Link>
            <Link to="/terms" className="transition hover:text-orange-500">
              شروط الخدمة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}