import type { ReactNode } from 'react'
import s from '../ui.module.css'
interface Props {
  src?: string
  alt: string
  priority?: boolean
  className?: string
  children: ReactNode
}
export function ImageBanner({ src, alt, priority = false, className = '', children }: Props) {
  return (
    <div className={`${s.banner} ${className}`}>
      {src && (
        <img
          src={src}
          alt={alt}
          width="1080"
          height="720"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
        />
      )}
      <div>{children}</div>
    </div>
  )
}
