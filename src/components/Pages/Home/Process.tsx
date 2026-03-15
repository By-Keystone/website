import { useTranslations } from "next-intl";

export function Process() {
  const t = useTranslations("Home.process");

  const steps = t.raw("steps") as { title: string; desc: string }[];

  return (
    <section id="process" className="bg-white py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-widest">
            {t("tagline")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 mb-4">
            {t("hook")}
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">
            {t("hook-support")}
          </p>
        </div>

        <div className="flex flex-col gap-10">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-8 items-start">
              <div className="shrink-0 w-16 h-16 flex items-center justify-center rounded-2xl bg-indigo-600 text-white font-bold text-lg">
                {index}
              </div>
              <div className="pt-3">
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
