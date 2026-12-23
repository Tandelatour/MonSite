// [1] Images en deux tailles : « nom.webp » et « nom-800.webp ». Sur téléphone, 800 px suffisent pour rester net :
// « 60vw » est volontairement plus petit que la place réelle, sinon les écrans très denses prendraient la grande.
export function smallImage(src: string, width: number, small: boolean | undefined, desktop: string) {
  return small ? { srcSet: `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} ${width}w`, sizes: `(max-width: 620px) 60vw, ${desktop}` } : {}
}
