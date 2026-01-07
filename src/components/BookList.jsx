import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const BookList = ({ books }) => {
  const [stopScroll, setStopScroll] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const visibleBooks = useMemo(() => {
    return books
      .filter((b) => b.title.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 6);
  }, [books, searchQuery]);

  return (
    <>
      {/* Search – fantasy glass */}
      <div className="flex justify-center mt-1">
        <input
          type="search"
          placeholder="Cerca un libro"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="
            w-full max-w-xs
            rounded-full
            px-4 py-2
            text-sm
            text-white
            bg-white/10
            backdrop-blur-md
            border border-white/20
            placeholder:text-white/60
            outline-none
            focus:ring-2 focus:ring-indigo-400/60
          "
        />
      </div>

      {/* Empty state */}
      {visibleBooks.length === 0 ? (
        <p className="mt-6 text-center text-sm text-white/70">
          Nessun libro trovato.
        </p>
      ) : (
        <>
          {/* CSS marquee */}
          <style>{`
            .marquee-inner {
              animation: marqueeScroll linear infinite;
            }
            @keyframes marqueeScroll {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
          `}</style>

          <div
            className="overflow-hidden w-full relative max-w-6xl mx-auto mt-5"
            onMouseEnter={() => setStopScroll(true)}
            onMouseLeave={() => setStopScroll(false)}
          >
            {/* fade sinistro */}
            <div className="absolute left-0 top-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-r from-[#0f0c29] to-transparent" />

            {/* marquee */}
            <div
              className="marquee-inner flex w-fit"
              style={{
                animationPlayState: stopScroll ? "paused" : "running",
                animationDuration: visibleBooks.length * 2600 + "ms",
              }}
            >
              <div className="flex">
                {[...visibleBooks, ...visibleBooks].map((book, index) => (
                  <button
                    key={`${book.asin}-${index}`}
                    onClick={() => navigate(`/book/${book.asin}`)}
                    className="
                      w-48 mx-3 h-[19rem]
                      relative group
                      rounded-2xl
                      overflow-hidden
                      bg-[#0f0c29]
                      shadow-[0_0_25px_rgba(120,110,255,0.35)]
                      transition-transform duration-300
                      hover:scale-[0.96]
                      focus:outline-none
                    "
                  >
                    {/* cover */}
                    <img
                      src={book.img}
                      alt={book.title}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />

                    {/* overlay fantasy */}
                    <div
                      className="
                        absolute inset-0
                        flex items-center justify-center
                        px-4
                        opacity-0 group-hover:opacity-100
                        transition-opacity duration-300
                        backdrop-blur-md
                        bg-gradient-to-t
                        from-[#1f1b3a]/80
                        via-[#302b63]/60
                        to-transparent
                      "
                    >
                      <p className="text-white text-xs font-semibold text-center leading-snug">
                        {book.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* fade destro */}
            <div className="absolute right-0 top-0 h-full w-16 z-10 pointer-events-none bg-gradient-to-l from-[#0f0c29] to-transparent" />
          </div>
        </>
      )}
    </>
  );
};

export default BookList;
