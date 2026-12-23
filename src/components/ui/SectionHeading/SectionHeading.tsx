import s from '../ui.module.css'
export function SectionHeading({ id, title, text }: { id: string; title: string; text?: string }) {
  return (
    <header className={s.heading}>
      <h2 id={id}>{title}</h2>
      {text && <p>{text}</p>}
    </header>
  )
}
