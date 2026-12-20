import { useLanguage } from '../i18n/LanguageContext'
import { profile } from '../data/profile'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-line">
      <div className="page flex flex-col gap-4 py-10 text-[0.9375rem] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}. {t.footer.built}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a href={profile.siteRepo} target="_blank" rel="noreferrer" className="link">
              {t.footer.source}
              <span className="sr-only"> {t.links.newTab}</span>
            </a>
          </li>
          <li>
            <a href="#top" className="link">
              {t.footer.top}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
