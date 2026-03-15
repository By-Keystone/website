import { useTranslations } from "next-intl";

export function Hero() {
  const t = useTranslations("Home.hero");

  return (
    <section className="relative bg-slate-950 pt-40 pb-32 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          {t("tagline")}
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
          {t.rich("title", {
            highlight: (chunks) => (
              <span className="text-indigo-400">{chunks}</span>
            ),
          })}
        </h1>

        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          {t("title-support")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-indigo-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-indigo-500 transition-colors text-lg"
          >
            {t("cta-button-text")}
          </a>
          <a
            href="#services"
            className="border border-white/10 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/5 transition-colors text-lg"
          >
            {t("cta-button-text-support")}
          </a>
        </div>
      </div>
    </section>
  );
}
