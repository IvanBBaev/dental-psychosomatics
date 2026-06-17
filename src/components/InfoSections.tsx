import { useI18n } from '../i18n'

export default function InfoSections() {
  const { t } = useI18n()

  return (
    <div className="info">
      <section className="info-card">
        <h2>{t.ui.conditionsHeading}</h2>
        <dl className="grid">
          {t.conditions.map(([term, meaning]) => (
            <div className="def" key={term}>
              <dt>{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="info-card">
        <h2>{t.ui.biteHeading}</h2>
        <dl className="grid">
          {t.biteData.map(([term, meaning]) => (
            <div className="def" key={term}>
              <dt>{term}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="info-card quote-card">
        <h2>{t.ui.personalHeading}</h2>
        <blockquote>{t.personalNote}</blockquote>
      </section>

      <p className="disclaimer">{t.disclaimer}</p>
    </div>
  )
}
