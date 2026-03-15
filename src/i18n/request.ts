import { getRequestConfig } from "next-intl/server";
import { cookies, headers } from "next/headers";

export default getRequestConfig(async () => {
  const store = await cookies();
  const headersList = await headers();

  const SUPPORTED = ["en", "es"];

  const cookiesLocale = store.get("NEXT_LOCALE")?.value;

  const acceptLanguage = headersList.get("accept-language") ?? "";
  const browserLocale = acceptLanguage
    .split(",")[0]
    .split("-")[0]
    .toLowerCase();

  const locale =
    cookiesLocale && SUPPORTED.includes(cookiesLocale)
      ? cookiesLocale
      : SUPPORTED.includes(browserLocale)
        ? browserLocale
        : "en";

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
