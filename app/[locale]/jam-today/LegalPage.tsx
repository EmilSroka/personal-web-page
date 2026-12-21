import { readFile } from "node:fs/promises";
import path from "node:path";
import { Marked } from "marked";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Shell from "@/app/[locale]/capybara-labs/Shell";
import styles from "@/app/[locale]/capybara-labs/capybara.module.css";

export type LegalKind = "privacy" | "terms" | "delete-account";

const TITLE_KEY = {
  privacy: "privacyTitle",
  terms: "termsTitle",
  "delete-account": "deleteAccountTitle",
} as const satisfies Record<LegalKind, string>;

// The texts are written in English and Polish only (they are copied from the
// Jar repo's docs/legal); every other locale reads the English one.
const TEXT_LOCALES = ["en", "pl"] as const;
type TextLocale = (typeof TEXT_LOCALES)[number];

function textLocaleOf(locale: string): TextLocale {
  return TEXT_LOCALES.find((candidate) => candidate === locale) ?? "en";
}

const marked = new Marked({ gfm: true });

// Wide tables scroll inside their own box instead of widening the page.
async function legalHtml(kind: LegalKind, locale: TextLocale) {
  const file = path.join(process.cwd(), "content", "jam-today", `${kind}.${locale}.md`);
  const html = await marked.parse(await readFile(file, "utf8"));
  return html
    .replaceAll("<table>", `<div class="${styles.tableScroll}"><table>`)
    .replaceAll("</table>", "</table></div>");
}

export default async function LegalPage({ kind }: { kind: LegalKind }) {
  const locale = await getLocale();
  const textLocale = textLocaleOf(locale);
  const t = await getTranslations("JamLegal");
  const html = await legalHtml(kind, textLocale);
  const isFallback = textLocale !== locale;

  return (
    <Shell href={`/jam-today/${kind}`}>
      <main className={styles.legal}>
        <article className={styles.legalCard}>
          <p className={styles.sectionKicker}>{t("kicker")}</p>
          <h1 className={styles.stubTitle}>{t(TITLE_KEY[kind])}</h1>
          {isFallback && <p className={styles.legalNote}>{t("englishOnly")}</p>}
          <div
            className={styles.prose}
            lang={textLocale}
            dir="ltr"
            dangerouslySetInnerHTML={{ __html: html }}
          />
          <Link href="/capybara-labs" className={styles.backLink}>
            <span aria-hidden>← </span>
            {t("back")}
          </Link>
        </article>
      </main>
    </Shell>
  );
}

export async function legalMetadata(locale: string, kind: LegalKind) {
  const t = await getTranslations({ locale, namespace: "JamLegal" });
  return { title: `${t(TITLE_KEY[kind])} · Jam Today` };
}
