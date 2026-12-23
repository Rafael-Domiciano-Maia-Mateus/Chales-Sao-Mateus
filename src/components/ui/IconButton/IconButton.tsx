import type { LucideIcon } from 'lucide-react'
import s from '../ui.module.css'
export function IconButton({
  icon: Icon,
  label,
  onClick,
}: {
  icon: LucideIcon
  label: string
  onClick: () => void
}) {
  return (
    <button type="button" className={s.iconButton} aria-label={label} onClick={onClick}>
      <Icon aria-hidden />
    </button>
  )
}
