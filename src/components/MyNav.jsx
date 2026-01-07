import { useState } from "react";

const MyNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
      relative z-50
      flex items-center
      max-md:w-full max-md:justify-between
      px-6 py-4
      rounded-full
      text-white text-sm
      backdrop-blur-xl
      bg-black/40
      shadow-[0_0_40px_rgba(140,130,255,0.25)]
    "
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
          <circle cx="4.706" cy="16" r="4.706" fill="#E0E0FF" />
          <circle cx="16.001" cy="4.706" r="4.706" fill="#E0E0FF" />
          <circle cx="16.001" cy="27.294" r="4.706" fill="#E0E0FF" />
          <circle cx="27.294" cy="16" r="4.706" fill="#E0E0FF" />
        </svg>
        <span className="font-semibold tracking-wide">EpiBooks</span>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-6 ml-8">
        {["Home", "Browse", "About"].map((item) => (
          <a key={item} href="#" className="relative overflow-hidden h-6 group">
            <span className="block group-hover:-translate-y-full transition-transform duration-300">
              {item}
            </span>
            <span className="block absolute top-full left-0 group-hover:translate-y-[-100%] transition-transform duration-300">
              {item}
            </span>
          </a>
        ))}
      </div>

      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-slate-300"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile menu */}
      {open && (
        <div
          className="
          absolute top-full left-0 mt-4
          w-full
          flex flex-col items-center gap-4
          py-6
          rounded-2xl
          bg-black/80
          backdrop-blur-xl
          shadow-[0_0_40px_rgba(140,130,255,0.3)]
        "
        >
          {["Home", "Browse", "About"].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:text-indigo-400 transition"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default MyNav;
