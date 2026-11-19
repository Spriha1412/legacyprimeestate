import type { ImgHTMLAttributes } from 'react'
import { photoFile } from '../../lib/photo.ts'

type PhotoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'fetchPriority' | 'loading' | 'alt'> & {
  /**
   * A public image path. Paths with an extension are used as-is.
   * Paths without one load `<src>.webp` and `<src>-sm.webp`.
   */
  src: string
  alt: string
  priority?: boolean
  /** Pixel widths of the small and large files. */
  widths?: readonly [number, number]
}

export function Photo({ src, alt, priority = false, widths = [800, 1600], sizes = '100vw', ...props }: PhotoProps) {
  const file = photoFile(src)
  const direct = file === src
  return (
    <img
      {...props}
      src={file}
      srcSet={direct ? undefined : `${src}-sm.webp ${widths[0]}w, ${file} ${widths[1]}w`}
      sizes={direct ? undefined : sizes}
      alt={alt}
      decoding="async"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
    />
  )
}
