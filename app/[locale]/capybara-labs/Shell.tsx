import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import styles from "./capybara.module.css";

// Company identity. These are legal facts, not copy: they never translate.
export const COMPANY = {
  legalName: "THE CAPYBARA LABS BY EMIL SROKA",
  tradeName: "The Capybara Labs",
  owner: "Emil Sroka",
  street: "ul. Ząbkowska 41-54",
  city: "03-736 Warszawa",
  email: "srokaemil@gmail.com",
  duns: "369663170",
} as const;

// English first: the company pages are read by store reviewers too.
const SWITCH_LOCALES = ["en", "pl", "uk", "ar", "he"] as const;

type ShellProps = {
  href: "/capybara-labs" | "/jam-today/privacy" | "/jam-today/terms" | "/jam-today/delete-account";
  children: React.ReactNode;
};

export default async function Shell({ href, children }: ShellProps) {
  const current = await getLocale();
  const tLang = await getTranslations("Lang");

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/capybara-labs" className={styles.wordmark}>
          <Image src="/capybara-labs/capybara.png" alt="" width={360} height={221} className={styles.wordmarkCapy} />
          <span>{COMPANY.tradeName}</span>
        </Link>
        <nav className={styles.langSwitch} aria-label={tLang("switchLabel")}>
          {SWITCH_LOCALES.map((locale) => (
            <Link
              key={locale}
              href={href}
              locale={locale}
              className={`${styles.langPill} ${current === locale ? styles.langPillActive : ""}`}
              aria-current={current === locale ? "page" : undefined}
            >
              {tLang(locale)}
            </Link>
          ))}
        </nav>
      </header>

      {children}

      <LegalFooter />
    </div>
  );
}

async function LegalFooter() {
  const t = await getTranslations("Company");

  return (
    <footer className={styles.footer}>
      <div className={styles.footerCard}>
        <h2 className={styles.footerTitle}>{t("legal.title")}</h2>
        <dl className={styles.facts}>
          <div>
            <dt>{t("legal.legalName")}</dt>
            <dd className={styles.legalName}>{COMPANY.legalName}</dd>
          </div>
          <div>
            <dt>{t("legal.tradeName")}</dt>
            <dd>{COMPANY.tradeName}</dd>
          </div>
          <div>
            <dt>{t("legal.form")}</dt>
            <dd>{t("legal.formValue")}</dd>
          </div>
          <div>
            <dt>{t("legal.owner")}</dt>
            <dd>{COMPANY.owner}</dd>
          </div>
          <div>
            <dt>{t("legal.address")}</dt>
            <dd>
              <address>
                {COMPANY.street}
                <br />
                {COMPANY.city}
                <br />
                {t("legal.country")}
              </address>
            </dd>
          </div>
          <div>
            <dt>{t("legal.contact")}</dt>
            <dd>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>
        </dl>
        <div className={styles.footerBase}>
          <nav className={styles.footerLinks}>
            <Link href="/jam-today/privacy">Jam Today · {t("product.privacy")}</Link>
            <Link href="/jam-today/terms">Jam Today · {t("product.terms")}</Link>
            <Link href="/jam-today/delete-account">Jam Today · {t("product.deleteAccount")}</Link>
          </nav>
          <p className={styles.smallPrint}>
            © {new Date().getFullYear()} {COMPANY.legalName} · {t("legal.duns")} {COMPANY.duns}
          </p>
        </div>
      </div>
    </footer>
  );
}
