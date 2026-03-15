import { useTranslations } from "next-intl";

export function About() {
  const t = useTranslations("Home.about");

  const parts = t.raw("long-text");

  const values = t.raw("values") as { title: string; desc: string }[];

  return (
    <section id="about" className="bg-white py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">
            {t("tagline")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-6 leading-tight">
            {t("title")}
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-6">
            {parts[0]}
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">{parts[1]}</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {values.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="w-2 h-2 mt-2.5 rounded-full bg-indigo-500 shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
