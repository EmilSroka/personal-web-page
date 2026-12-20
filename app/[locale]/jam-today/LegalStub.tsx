import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Shell, { COMPANY } from "@/app/[locale]/capybara-labs/Shell";
import styles from "@/app/[locale]/capybara-labs/capybara.module.css";

// Placeholder until the real Jam Today legal text is written; the store
// listings link here, so the URLs must exist now.
export default async function LegalStub({ kind }: { kind: "privacy" | "terms" }) {
  const t = await getTranslations("JamLegal");

  return (
    <Shell href={`/jam-today/${kind}`}>
      <main className={styles.stub}>
        <div className={styles.stubCard}>
          <p className={styles.sectionKicker}>{t("kicker")}</p>
          <h1 className={styles.stubTitle}>{t(`${kind}Title`)}</h1>
          <span className={styles.stamp}>{t("soon")}</span>
          <p className={styles.stubBody}>{t(`${kind}Body`)}</p>
          <p className={styles.stubBody}>{t("publisher")}</p>
          <p className={styles.stubBody}>
            {t.rich("contact", {
              email: (chunks) => <a href={`mailto:${COMPANY.email}`}>{chunks}</a>,
            })}
          </p>
          <Link href="/capybara-labs" className={styles.backLink}>
            <span aria-hidden>← </span>
            {t("back")}
          </Link>
        </div>
      </main>
    </Shell>
  );
}

export async function legalMetadata(locale: string, kind: "privacy" | "terms") {
  const t = await getTranslations({ locale, namespace: "JamLegal" });
  return { title: `${t(`${kind}Title`)} · Jam Today` };
}
