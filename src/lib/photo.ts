const fileExtension = /\.(avif|gif|jpe?g|png|webp)$/i

/** Public URL for an image path. Paths without an extension load the `.webp` file. */
export function photoFile(src: string) {
  return fileExtension.test(src) ? src : `${src}.webp`
}
