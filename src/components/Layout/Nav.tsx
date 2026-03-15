import { useTranslations } from "next-intl";

export function Nav() {
  const t = useTranslations("Nav");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-xl font-bold text-white tracking-tight">
          Keystone
        </span>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#about" className="hover:text-white transition-colors">
            {t("about")}
          </a>
          <a href="#services" className="hover:text-white transition-colors">
            {t("services")}
          </a>
          <a href="#process" className="hover:text-white transition-colors">
            {t("how-we-work")}
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            {t("contact")}
          </a>
        </div>

        <a
          href="#contact"
          className="bg-indigo-600 text-white text-sm font-semibold px-5 py-2 rounded-lg hover:bg-indigo-500 transition-colors"
        >
          {t("start-a-project")}
        </a>
      </div>
    </nav>
  );
}
