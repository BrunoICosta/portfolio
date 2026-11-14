import { useI18n } from '../../core/i18n/useI18n'
import { Section, SectionHeading } from '../../shared/components/Section'
import styles from './About.module.css'

export function About() {
  const { t } = useI18n()

  return (
    <Section id="about">
      <SectionHeading section="about" title={t.about.title} />

      <div className={styles.layout}>
        <div className={styles.photoFrame}>
          <picture>
            <source srcSet="/img/bruno.webp" type="image/webp" />
            <img
              className={styles.photo}
              src="/img/bruno.jpg"
              alt={t.about.photoAlt}
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>

        <div className={styles.text}>
          {t.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className={styles.highlights}>
          {t.about.highlights.map(({ value, label }) => (
            <div key={label} className={styles.highlight}>
              <dt className={styles.label}>{label}</dt>
              <dd className={styles.value}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}
