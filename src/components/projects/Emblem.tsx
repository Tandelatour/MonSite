import type { Project } from '../../config/content'

// Logo Bookydou redessiné en vectoriel d'après l'original : quatre petits livres, puis le nom en géométrique.
// Le nom passe en encre claire pour rester lisible sur le marbre ; la tranche sombre reçoit un filet clair.
function BookyDouLogo() {
  return <svg className="emblem__mark emblem__mark--books" viewBox="0 0 140 122" role="img" aria-label="Bookydou">
    <rect x="28" y="0" width="20" height="82" fill="#f3f4e8" />
    <path d="M50 0H64L72 82H58Z" fill="#052022" stroke="#f3f4e855" strokeWidth="1" />
    <rect x="74" y="0" width="16" height="82" fill="#587a33" />
    <rect x="93" y="0" width="18" height="82" fill="#fbfbf4" />
    <text x="70" y="116" textAnchor="middle" fill="#f1ecdc" fontFamily="Jost, Futura, 'Century Gothic', sans-serif" fontSize="25" fontWeight="400" letterSpacing=".4">Bookydou</text>
  </svg>
}

// [1] Logo du projet ; à défaut (projet à venir), son initiale gravée en lettre gothique.
export default function Emblem({ project }: { project: Project }) {
  return <span className={`emblem ${project.id === 'bookydou' ? 'emblem--logo' : ''}`} aria-hidden="true">
    {project.brand.logo
      ? <img className="emblem__mark" src={project.brand.logo} alt="" width={400} height={400} decoding="async" draggable={false} />
      : project.id === 'bookydou'
        ? <BookyDouLogo />
        : <span className="emblem__initial">{project.title.charAt(0)}</span>}
  </span>
}
