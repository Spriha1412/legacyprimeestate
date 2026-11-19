type LogoProps = {
  tone?: 'dark' | 'light'
  className?: string
}

/** Supplied logo artwork (trimmed). `light` is the ivory knock-out for dark backgrounds. */
export function Logo({ tone = 'dark', className = 'h-16 w-auto' }: LogoProps) {
  return (
    <img
      src={tone === 'light' ? '/images/logo-light.png' : '/images/logo.png'}
      alt="Legacy Prime Estate"
      width={371}
      height={332}
      className={className}
    />
  )
}
