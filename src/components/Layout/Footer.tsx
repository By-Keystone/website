import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("Nav");
  return (
    <footer className="bg-slate-950 border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <span className="font-bold text-white text-lg">Keystone</span>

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

        <span>
          © {new Date().getFullYear()} Keystone. {t("rights-reserved")}.
        </span>
      </div>
    </footer>
  );
}
