// Capa do projeto no estilo de slide de abertura: fundo escuro pontilhado,
// brilho suave na cor da marca e a logo no centro, com o nome embaixo.
// As logos são SVGs estáticos em public/projects/logos (leves e nítidos em qualquer tela).
export default function ProjectCover({ cover }) {
  return (
    <div className="cover" style={{ '--cover-accent': cover.accent }}>
      <div className="cover-content">
        <img
          src={`/${cover.logo}`}
          alt={`Logo ${cover.name}`}
          width={cover.width}
          height={cover.height}
          loading="lazy"
          decoding="async"
          className="cover-logo"
          style={{ '--logo-ratio': cover.width / cover.height }}
        />
        <span className="cover-name" aria-hidden="true">
          {cover.name}
        </span>
      </div>
    </div>
  )
}
