import { useEffect, useState } from "react";

export const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 180);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`fixed bottom-6 right-5 z-50 grid size-14 place-items-center rounded-full border border-cyan-500/20 bg-white/95 text-slate-900 shadow-[0_0_0_1px_rgba(15,23,42,0.04),0_14px_35px_rgba(15,23,42,0.18),0_0_24px_rgba(14,165,233,0.12)] backdrop-blur transition duration-300 hover:border-cyan-500/60 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:ring-offset-2 focus:ring-offset-slate-50 dark:border-cyan-400/20 dark:bg-[#071827]/95 dark:text-white dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_14px_35px_rgba(0,0,0,0.38),0_0_24px_rgba(14,165,233,0.14)] dark:hover:border-cyan-400/60 dark:hover:text-cyan-300 dark:focus:ring-offset-[#020813] sm:bottom-8 sm:right-8 sm:size-16 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-label="Subir al inicio"
      onClick={handleClick}
    >
      <svg
        aria-hidden="true"
        className="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M12 19V5m0 0-6 6m6-6 6 6" />
      </svg>
    </button>
  );
};
