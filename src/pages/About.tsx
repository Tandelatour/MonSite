import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CV, PROFILE } from '../config/content'
import RelicViewer from '../components/goth/RelicViewer'
import type { RelicPose } from '../components/goth/RelicViewer'
import { ChapterHeading, Reveal } from '../components/goth/Reveal'
import ChildhoodEgg from '../components/egg/ChildhoodEgg'

gsap.registerPlugin(ScrollTrigger)

const RELIC_LABEL = 'Buste de marbre noir fissuré, réparé à l’or selon l’art du kintsugi'

// [1] Images-clés de la séquence : « at » = progression du défilement (0 → 1).
// rotY : −π/2 ≈ profil (visage vers la gauche), + ≈ trois quarts vers la droite, − ≈ trois quarts vers la gauche.
// offsetX / offsetY : fractions de la demi-largeur / demi-hauteur visibles. breathe : respiration lente (0 → 1).
type Keyframe = RelicPose & { at: number }

// 1. Arrivée : profil à gauche, texte À propos à droite.
// 2. Le texte s'efface, le buste rejoint le centre en trois quarts vers la gauche et grandit.
// 3. Le CV entre aussitôt à gauche ; pendant toute sa lecture puis jusqu'en bas de la page (footer compris),
//    le buste glisse vers la droite, se tourne et grandit, en une seule course à vitesse régulière.
// En desktop, offsetX se mesure dans la colonne centrée de la composition (−.5 = milieu de la moitié gauche).
const DESKTOP_POSES: Keyframe[] = [
  { at: 0, rotX: -.04, rotY: -1.05, scale: .78, offsetX: -.5, offsetY: .02, breathe: 0 },
  { at: .18, rotX: -.04, rotY: -1.05, scale: .78, offsetX: -.5, offsetY: .02, breathe: 0 },
  { at: .5, rotX: -.05, rotY: -.7, scale: .9, offsetX: 0, offsetY: -.05, breathe: 0 },
  { at: .6, rotX: -.05, rotY: -.7, scale: .9, offsetX: 0, offsetY: -.05, breathe: 0 },
  // Tout en bas de la page. À droite, la perspective accentue la rotation : un angle modéré se lit déjà comme un trois quarts.
  { at: 1, rotX: -.03, rotY: .1, scale: 1.4, offsetX: .7, offsetY: -.3, breathe: .6 },
]

// Mobile : le buste occupe tout l'écran, derrière le texte. Il se présente en haut du premier écran,
// glisse au centre (atténué pendant la lecture), puis revient en pleine lumière à la fin de la page.
// La scène fait ici 100svh : les échelles sont donc plus petites que l'ancienne scène à mi-hauteur.
const MOBILE_POSES: Keyframe[] = [
  { at: 0, rotX: -.04, rotY: -1.05, scale: .5, offsetX: 0, offsetY: .3, breathe: 0 },
  { at: .12, rotX: -.04, rotY: -1.05, scale: .5, offsetX: 0, offsetY: .3, breathe: 0 },
  { at: .5, rotX: -.05, rotY: -.7, scale: .62, offsetX: 0, offsetY: .05, breathe: 0 },
  { at: .6, rotX: -.05, rotY: -.7, scale: .62, offsetX: 0, offsetY: .05, breathe: 0 },
  { at: 1, rotX: -.03, rotY: .6, scale: .66, offsetX: 0, offsetY: -.04, breathe: .6 },
]

// Mobile : opacité du buste pendant la lecture (le texte passe par-dessus).
const MOBILE_DIM = .22

// Mouvement réduit : trois poses fixes (profil, face, trois quarts vers la droite).
const STILL_POSES = [{ ...DESKTOP_POSES[0], offsetX: 0, scale: .8 }, DESKTOP_POSES[2], { ...DESKTOP_POSES[4], offsetX: 0, offsetY: -.2, scale: 1.15 }]

// La progression à laquelle le CV commence (fin des parties 1 à 3) ; 1 = tout en bas de la page.
const CV_START = .6

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))
const smooth = (value: number) => value * value * (3 - 2 * value)
/** 0 avant « from », 1 après « to », adouci entre les deux. */
const band = (p: number, from: number, to: number) => smooth(clamp01((p - from) / (to - from)))

function poseAt(frames: Keyframe[], p: number, out: RelicPose) {
  let index = 0
  while (index < frames.length - 2 && p > frames[index + 1].at) index++
  const a = frames[index]
  const b = frames[index + 1]
  const t = band(p, a.at, b.at)
  out.rotX = a.rotX + (b.rotX - a.rotX) * t
  out.rotY = a.rotY + (b.rotY - a.rotY) * t
  out.scale = a.scale + (b.scale - a.scale) * t
  out.offsetX = a.offsetX + (b.offsetX - a.offsetX) * t
  out.offsetY = a.offsetY + (b.offsetY - a.offsetY) * t
  out.breathe = (a.breathe ?? 0) + ((b.breathe ?? 0) - (a.breathe ?? 0)) * t
}

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
function useReducedMotion() {
  return useSyncExternalStore(onChange => {
    const query = window.matchMedia(REDUCED_QUERY)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, () => window.matchMedia(REDUCED_QUERY).matches, () => false)
}

function Timeline({ title, items }: { title: string, items: typeof CV.experience }) {
  return <section className="timeline" aria-label={title}>
    <h3>{title}</h3>
    <ol>{items.map((item, index) => <li key={item.title}><Reveal delay={index * .06}><p className="timeline__period">{item.period}</p><h4>{item.title}</h4>{item.organisation && <p className="timeline__org">{item.organisation}</p>}{item.details.length > 0 && <ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>}</Reveal></li>)}</ol>
  </section>
}

function AboutTitle() {
  return <h1 className="relic-seq__heading" id="apropos-title"><span aria-hidden="true">I</span>À propos</h1>
}

// Easter egg : « premier ordi » fait apparaître la photo de 1997 (le texte validé ne change pas).
const EGG_WORDS = 'premier ordi'
function withChildhoodEgg(paragraph: string) {
  const at = paragraph.indexOf(EGG_WORDS)
  if (at < 0) return paragraph
  return <>{paragraph.slice(0, at)}<ChildhoodEgg>{EGG_WORDS}</ChildhoodEgg>{paragraph.slice(at + EGG_WORDS.length)}</>
}

function AboutCopy() {
  return <>
    <AboutTitle />
    <p className="eyebrow">Développement · création · histoire</p>
    <h3 data-seq="hook">{PROFILE.aboutHook[0]}<br /><em>{PROFILE.aboutHook[1]}</em></h3>
    <div className="relic-seq__body" data-seq="body">{PROFILE.about.map(paragraph => <p key={paragraph}>{withChildhoodEgg(paragraph)}</p>)}</div>
  </>
}

function Journey() {
  return <>
    <ChapterHeading numeral="II" title="Parcours" id="cv-title" />
    <p className="relic-seq__lead">J’ai appris à écouter les gens avant d’apprendre à coder. Ça me sert encore tous les jours.</p>
    <ol className="journey__milestones journey__milestones--night">
      <li><Reveal distance={20}><p>Depuis 2024</p><strong>ELA Software</strong><small>Développement, support logiciel</small></Reveal></li>
      <li><Reveal distance={20} delay={.12}><p>2022–2023</p><strong>ENI Nantes</strong><small>Développement web & mobile</small></Reveal></li>
      <li><Reveal distance={20} delay={.24}><p>2013 — 2022</p><strong>Arts appliqués</strong><small>Graphisme, dessin, évènementiel</small></Reveal></li>
    </ol>
    <div className="timeline-grid"><Timeline title="Expérience" items={CV.experience} /><Timeline title="Formation" items={CV.education} /></div>
  </>
}

// Mouvement réduit : pas d'épinglage, trois bustes immobiles et une lecture classique.
function StillRelic({ pose }: { pose: RelicPose }) {
  const poseRef = useRef<RelicPose>({ ...pose, breathe: 0 })
  return <RelicViewer pose={poseRef} label={RELIC_LABEL} className="relic-still__canvas" />
}

function StillAbout() {
  return <div className="relic-still">
    <section className="relic-still__part relic-still__split" aria-labelledby="apropos-title">
      <StillRelic pose={STILL_POSES[0]} />
      <div className="relic-seq__about"><AboutCopy /></div>
    </section>
    <div className="relic-still__interlude"><StillRelic pose={STILL_POSES[1]} /></div>
    <section className="relic-still__part relic-still__split relic-still__split--cv" id="parcours" aria-labelledby="cv-title">
      <div className="relic-seq__cv"><Journey /></div>
      <StillRelic pose={STILL_POSES[2]} />
    </section>
  </div>
}

// [2] Séquence du buste : une scène épinglée, un seul canvas, la progression pilote la pose et les textes.
function RelicSequence() {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLElement>(null)
  const poseRef = useRef<RelicPose>({ ...DESKTOP_POSES[0] })

  useLayoutEffect(() => {
    const root = rootRef.current!
    const stage = stageRef.current!
    const intro = introRef.current!
    const sticky = intro.querySelector<HTMLElement>('.relic-seq__sticky')!
    const cue = intro.querySelector<HTMLElement>('.relic-seq__cue')!
    const about = intro.querySelector<HTMLElement>('.relic-seq__about')!
    const cv = root.querySelector<HTMLElement>('.relic-seq__cv')!
    const canvas = stage.querySelector<HTMLElement>('.relic-seq__canvas')!
    const animated = [cue, about, canvas]

    const mm = gsap.matchMedia()
    mm.add({ desktop: '(min-width: 720px)', mobile: '(max-width: 719.98px)' }, context => {
      const desktop = Boolean(context.conditions?.desktop)
      const frames = desktop ? DESKTOP_POSES : MOBILE_POSES
      const state = { raw: 0 }
      // Part du défilement occupée par les parties 1 à 3 (le reste parcourt le CV) ; recalculée à chaque refresh.
      let split = CV_START
      // Largeur de la colonne centrée rapportée à l'écran : convertit offsetX en fraction de la demi-largeur visible.
      let columnRatio = 1
      // Mobile, en progression brute : le texte arrive sur le buste (dimFrom → dimTo), la fin du CV le libère (liftFrom → 1).
      let dimFrom = 0, dimTo = .1, liftFrom = .9

      const setText = (element: HTMLElement, opacity: number, y: number, blur = 0) => {
        element.style.opacity = String(opacity)
        element.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
        element.style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px)` : ''
        element.style.visibility = opacity < .01 ? 'hidden' : ''
      }

      const apply = () => {
        const raw = state.raw
        // Deux portions linéaires : l'intro (0 → .6), puis CV + fin de page d'un seul tenant (.6 → 1),
        // pour que la dernière course garde la même vitesse jusqu'au footer.
        const p = raw < split ? CV_START * raw / split : CV_START + (1 - CV_START) * (raw - split) / (1 - split)
        poseAt(frames, clamp01(p), poseRef.current)
        if (!desktop) {
          const dim = band(raw, dimFrom, dimTo) * (1 - band(raw, liftFrom, 1))
          canvas.style.opacity = String(1 - (1 - MOBILE_DIM) * dim)
          return
        }
        poseRef.current.offsetX *= columnRatio
        // Le texte reste en place, puis s'efface au moment où le buste, en route vers le centre, arrive sur lui.
        // Sortie plus tardive et plus longue ; le flou n'arrive qu'en fin de fondu pour garder le texte net longtemps.
        const out = band(p, .3, .5)
        setText(about, 1 - out, -out * 36, out * out * 4)
        const cueOut = band(p, .02, .08)
        setText(cue, 1 - cueOut, cueOut * 12)
      }

      const measure = (start: number, end: number) => {
        const scrollY = window.scrollY
        const distance = Math.max(1, end - start)
        const introEnd = intro.getBoundingClientRect().bottom + scrollY - window.innerHeight
        split = Math.min(.9, Math.max(.05, (introEnd - start) / distance))
        const vh = window.innerHeight
        const aboutTop = about.getBoundingClientRect().top + scrollY
        dimFrom = clamp01((aboutTop - vh * .9 - start) / distance)
        dimTo = clamp01((aboutTop - vh * .45 - start) / distance)
        liftFrom = Math.min(.98, clamp01((cv.getBoundingClientRect().bottom + scrollY - vh * .55 - start) / distance))
        const style = getComputedStyle(sticky)
        const width = sticky.clientWidth
        columnRatio = width ? (width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)) / width : 1
      }

      const tween = gsap.to(state, {
        raw: 1,
        ease: 'none',
        onUpdate: apply,
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          // Jusqu'au bas de la page : après le CV, le buste continue de glisser et de grandir, footer compris.
          // Un pixel au-delà du maximum : le pin ne se termine jamais, sinon la scène se décroche tout en bas.
          end: () => ScrollTrigger.maxScroll(window) + 1,
          pin: stage,
          pinSpacing: false,
          scrub: .8,
          invalidateOnRefresh: true,
          onRefresh: self => { measure(self.start, self.end); apply() },
        },
      })
      const trigger = tween.scrollTrigger!
      measure(trigger.start, trigger.end)
      apply()

      // Arrivée directe (/parcours/, rechargement) : on se place sans rejouer toute la séquence.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          trigger.update()
          trigger.getTween()?.progress(1)
          state.raw = trigger.progress
          apply()
        })
      })

      return () => {
        cancelAnimationFrame(frame)
        animated.forEach(element => element.removeAttribute('style'))
      }
    })
    return () => mm.revert()
  }, [])

  return <div className="relic-seq" ref={rootRef}>
    <div className="relic-seq__stage" ref={stageRef}>
      <RelicViewer pose={poseRef} label={RELIC_LABEL} className="relic-seq__canvas" />
    </div>

    <section className="relic-seq__intro" ref={introRef} aria-labelledby="apropos-title">
      <div className="relic-seq__sticky">
        <div className="relic-seq__about"><AboutCopy /></div>
        <p className="relic-seq__cue" aria-hidden="true">Défiler</p>
      </div>
    </section>

    <section className="relic-seq__cv" id="parcours" aria-labelledby="cv-title">
      <Journey />
    </section>
    <div className="relic-seq__tail" aria-hidden="true" />
  </div>
}

// [3] À propos + Parcours (routes /a-propos/ et /parcours/).
export default function About() {
  const reduced = useReducedMotion()
  return reduced ? <StillAbout /> : <RelicSequence />
}
