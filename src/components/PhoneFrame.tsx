type Props = {
  src: string
  alt: string
}

export function PhoneFrame({ src, alt }: Props) {
  return (
    <div className="relative mx-auto w-full max-w-[15rem]">
      <div className="relative rounded-[2rem] border border-line-strong bg-[#0d0d10] p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)]">
        {/* notch */}
        <span className="absolute left-1/2 top-3 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/70" />
        <div className="overflow-hidden rounded-[1.5rem]">
          <img src={src} alt={alt} loading="lazy" decoding="async" className="block w-full" />
        </div>
      </div>
    </div>
  )
}
