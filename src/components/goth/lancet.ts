// [1] Couronne de l'ogive d'origine (public/media/ogive-mask.svg) : même tracé, recadré sur sa hauteur utile.
// Le corps de la fenêtre est un simple rectangle ajouté en CSS : la pointe ne se déforme donc jamais,
// quelle que soit la hauteur du contenu, et sans aucune mesure JavaScript.
const CROWN_PATH = 'M49 503Q49 480 65 472Q79 465 64 456Q78 446 54 440C65 290 181 147 320 47C459 147 575 290 586 440Q562 446 576 456Q561 465 575 472Q591 480 591 503Z'
const CROWN_SVG = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 47 640 456' preserveAspectRatio='none'><path d='${CROWN_PATH}'/></svg>`

// [2] Exposé comme variable CSS (--crown) sur la racine du site, puis réutilisé par toutes les formes en ogive.
export const CROWN_MASK = `url("data:image/svg+xml,${encodeURIComponent(CROWN_SVG)}")`
