import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Shell from "./Shell";
import styles from "./capybara.module.css";

const FEATURES = ["focus", "pantry", "market", "time", "pauses"] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Company" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function CapybaraLabsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Company");

  return (
    <Shell href="/capybara-labs">
      <main>
        {/* ── HERO ── */}
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>{t("kicker")}</p>
            <h1 className={styles.title}>
              {t("titleA")} <em>{t("titleB")}</em>
            </h1>
            <p className={styles.lede}>{t("lede")}</p>
          </div>
          <figure className={styles.heroArt}>
            <svg className={styles.pond} viewBox="0 0 400 140" aria-hidden>
              <path d="M24 78c6-38 92-58 182-56 96 2 172 22 170 56-2 36-88 52-184 50C96 126 18 112 24 78z" />
              <path className={styles.ripple} d="M70 92c40 10 90 13 140 11" />
              <path className={styles.ripple} d="M250 100c24-2 46-6 62-12" />
            </svg>
            <Image
              src="/capybara-labs/capybara.png"
              alt={t("capybaraAlt")}
              width={360}
              height={221}
              priority
              className={styles.capy}
            />
            <figcaption className={styles.note}>
              <svg viewBox="0 0 60 40" aria-hidden className={styles.noteArrow}>
                <path d="M4 6c14 2 30 10 40 26M44 32l-9-2M44 32l1-9" />
              </svg>
              {t("note")}
            </figcaption>
          </figure>
        </section>

        {/* ── PRODUCT: Jam Today ── */}
        <section className={styles.product} aria-labelledby="jam-today">
          <p className={styles.sectionKicker}>{t("product.kicker")}</p>
          <div className={styles.label}>
            <div className={styles.jarScene} role="img" aria-label={t("product.jarAlt")}>
              <Image src="/capybara-labs/jar.png" alt="" width={720} height={979} className={styles.jar} />
              <Image src="/capybara-labs/tomato.png" alt="" width={512} height={512} className={`${styles.veg} ${styles.vegTomato}`} />
              <Image src="/capybara-labs/carrot.png" alt="" width={512} height={512} className={`${styles.veg} ${styles.vegCarrot}`} />
              <Image src="/capybara-labs/strawberry.png" alt="" width={512} height={512} className={`${styles.veg} ${styles.vegStrawberry}`} />
            </div>

            <div className={styles.productBody}>
              <div className={styles.appHead}>
                <Image
                  src="/capybara-labs/jam-today-icon.png"
                  alt={t("product.iconAlt")}
                  width={512}
                  height={512}
                  className={styles.appIcon}
                />
                <div>
                  <h2 id="jam-today" className={styles.appName}>{t("product.name")}</h2>
                  <p className={styles.tagline}>{t("product.tagline")}</p>
                </div>
              </div>
              <p className={styles.productLede}>{t("product.body")}</p>

              <ul className={styles.featureList}>
                {FEATURES.map((id) => (
                  <li key={id} className={styles.feature}>
                    <svg viewBox="0 0 20 20" aria-hidden className={styles.featureDot}>
                      <path d="M10 2.5c4.4.2 7.6 3.3 7.4 7.6-.2 4.2-3.6 7.6-7.7 7.4-4.3-.2-7.4-3.6-7.2-7.7.2-4 3.3-7.5 7.5-7.3z" />
                    </svg>
                    <h3>{t(`product.features.${id}.title`)}</h3>
                    <p>{t(`product.features.${id}.body`)}</p>
                  </li>
                ))}
              </ul>

              <div className={styles.availability}>
                <span className={styles.stamp}>{t("product.soon")}</span>
                <span className={styles.platform}>{t("product.ios")}</span>
                <span className={styles.platform}>{t("product.android")}</span>
              </div>
              <p className={styles.productLinks}>
                <Link href="/jam-today/privacy">{t("product.privacy")}</Link>
                <span aria-hidden>·</span>
                <Link href="/jam-today/terms">{t("product.terms")}</Link>
              </p>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section className={styles.about}>
          <p className={styles.sectionKicker}>{t("about.kicker")}</p>
          <h2 className={styles.aboutTitle}>{t("about.title")}</h2>
          <p className={styles.aboutBody}>{t("about.body")}</p>
          <p className={styles.signature}>Emil</p>
        </section>
      </main>
    </Shell>
  );
}
