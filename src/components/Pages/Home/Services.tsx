import { useTranslations } from "next-intl";

export function Services() {
  const t = useTranslations("Home.services");

  const services = t.raw("services") as {
    icon: string;
    title: string;
    desc: string;
  }[];

  return (
    <section id="services" className="bg-slate-950 py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
            {t("tagline")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            {t("hook")}
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            {t("hook-support")}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-slate-900 border border-white/5 rounded-2xl p-7 hover:border-indigo-500/40 hover:bg-slate-800/50 transition-all"
            >
              <div className="text-2xl text-indigo-400 mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
