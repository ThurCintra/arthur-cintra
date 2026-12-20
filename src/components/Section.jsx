// Seção com título grande. Sem rótulo decorativo acima do título: a seção abre direto nele.
export default function Section({ id, title, lead, children, className = '' }) {
  const titleId = `${id}-title`
  return (
    <section id={id} aria-labelledby={titleId} className={`py-20 sm:py-28 ${className}`}>
      <div className="page">
        <h2 id={titleId} className="type-display text-[clamp(2.75rem,6.5vw,4.75rem)]">
          {title}
        </h2>
        {lead && <p className="mt-5 max-w-[60ch] text-[1.125rem] leading-relaxed text-muted">{lead}</p>}
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}
