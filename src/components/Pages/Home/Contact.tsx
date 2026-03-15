import { useTranslations } from "next-intl";

export function Contact() {
  const t = useTranslations("Home.contact");

  return (
    <section
      id="contact"
      className="bg-indigo-600 py-28 px-6 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-indigo-500/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-700/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          {t("title")}
        </h2>
        <p className="text-indigo-200 text-xl mb-10 leading-relaxed">
          {t("subtitle")}
        </p>

        <a
          href="mailto:hello@bykeystone.com"
          className="inline-block bg-white text-indigo-600 font-bold text-lg px-10 py-4 rounded-xl hover:bg-indigo-50 transition-colors"
        >
          hello@bykeystone.com
        </a>

        <p className="text-indigo-300 text-sm mt-8">
          {t.rich("alternate-contact", {
            href: (chunks) => (
              <a
                href="https://www.linkedin.com/company/bykeystone/"
                rel="noopener noreferrer"
                target="_blank"
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
