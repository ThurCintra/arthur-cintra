import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import { useCountUp } from '../hooks/useCountUp'

// Caixas em porcentagem da foto (quadrada), medidas na própria imagem.
// Na versão de 432 px: pessoa ≈ (60, 54)–(417, 428) e celular ≈ (266, 119)–(350, 281).
const PERSON_BOX = { left: '14%', top: '12.5%', width: '82.5%', height: '86.5%' }
const PHONE_BOX = { left: '61.5%', top: '27.5%', width: '19.5%', height: '37.5%' }

function DetectionBox({ variant, box, label, score, delay }) {
  // A aba aparece 420 ms depois da caixa; a confiança sobe junto com ela.
  const value = useCountUp(score, { delay: delay + 420, duration: 650 })
  return (
    <div className={`det-box ${variant}`} style={{ ...box, '--det-delay': `${delay}ms` }}>
      <span className="det-tab type-label">
        {label} {value.toFixed(2)}
      </span>
    </div>
  )
}

export default function DetectionPhoto() {
  const { t } = useLanguage()

  return (
    <figure className="w-full max-w-[22rem] lg:max-w-[26rem]">
      <div className="relative">
        <img
          src={`/${profile.photo}`}
          srcSet={`/${profile.photoSmall} 240w, /${profile.photo} 432w`}
          sizes="(min-width: 1024px) 26rem, min(calc(100vw - 2.5rem), 22rem)"
          alt={t.hero.photoAlt}
          width="432"
          height="432"
          fetchPriority="high"
          decoding="async"
          className="block aspect-square w-full border border-line object-cover"
        />
        <div aria-hidden="true">
          <DetectionBox variant="det-person" box={PERSON_BOX} label={t.hero.person} score={0.97} delay={250} />
          <DetectionBox variant="det-phone" box={PHONE_BOX} label={t.hero.phone} score={0.91} delay={560} />
        </div>
      </div>
      <figcaption className="type-label mt-3 text-muted">
        {t.hero.caption}{' '}
        <a href="#projeto/verde" className="link">
          {t.hero.captionLink}
        </a>
      </figcaption>
    </figure>
  )
}
