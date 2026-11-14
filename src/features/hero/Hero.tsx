import { m } from 'motion/react'
import { useI18n } from '../../core/i18n/useI18n'
import { PROFILE, RESUME } from '../../data/profile'
import { getDemoUrl, PROJECTS } from '../../data/projects'
import { ButtonLink } from '../../shared/components/ButtonLink'
import { ExternalLink } from '../../shared/components/ExternalLink'
import { Icon } from '../../shared/components/Icon'
import styles from './Hero.module.css'

const SITE_HOST = new URL(PROFILE.siteUrl).host

export function Hero() {
  const { t, language } = useI18n()
  const resume = RESUME[language]

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <m.div
        className={`container ${styles.inner}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.copy}>
          <p className={styles.availability}>
            <span className={styles.dot} aria-hidden="true" />
            {t.hero.availability}
          </p>

          <h1 id="hero-title" className={styles.title}>
            {PROFILE.name}
          </h1>

          <p className={styles.role}>
            {t.hero.role} <span className={styles.separator}>·</span>{' '}
            <span className={styles.angular}>Angular</span> &amp;{' '}
            <span className={styles.react}>React</span>
          </p>

          <p className={styles.tagline}>{t.hero.tagline}</p>

          <div className={styles.ctas}>
            <ButtonLink href="#projects">
              {t.hero.ctaProjects}
              <Icon name="arrowRight" size={16} />
            </ButtonLink>
            <ButtonLink
              href={resume.href}
              download={resume.fileName}
              type="application/pdf"
              variant="secondary"
            >
              <Icon name="download" size={16} />
              {t.hero.ctaResume}
              <span className="visually-hidden"> (PDF)</span>
            </ButtonLink>
          </div>
        </div>

        <div className={styles.index}>
          <p className={styles.indexHeader}>
            <span id="hero-demos">{t.hero.demosLabel}</span>
            <span aria-hidden="true">{SITE_HOST}</span>
          </p>
          <ul className={styles.demos} aria-labelledby="hero-demos">
            {PROJECTS.map((project) => (
              <li key={project.repo}>
                <ExternalLink
                  href={getDemoUrl(project)}
                  className={styles.demo}
                  data-category={project.category}
                >
                  <span className={styles.demoDot} aria-hidden="true" />
                  <span className={styles.demoName}>{project.title[language]}</span>
                  <code className={styles.demoPath}>/{project.repo}/</code>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </m.div>
    </section>
  )
}
