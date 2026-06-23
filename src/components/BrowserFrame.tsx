type Props = {
  src: string
  alt: string
  url: string | null
  /** When true, the screenshot height is capped and top-aligned (for cards). */
  clip?: boolean
}

function prettyUrl(url: string | null): string {
  if (!url) return 'preview'
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export function BrowserFrame({ src, alt, url, clip = false }: Props) {
  return (
    <div className="browser">
      <div className="browser-bar">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-black/30 px-3 py-1 font-mono text-[0.65rem] tracking-wide text-faint">
          {prettyUrl(url)}
        </span>
      </div>
      <div className={clip ? 'aspect-[16/10] overflow-hidden' : ''}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={clip ? 'block w-full object-cover object-top' : 'block w-full'}
        />
      </div>
    </div>
  )
}
