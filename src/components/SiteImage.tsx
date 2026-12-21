import { imageRecord } from '../data/images'

type SiteImageProps = {
  src: string
  className?: string
  priority?: boolean
  caption?: boolean | string
  sizes?: string
}

export function SiteImage({ src, className, priority = false, caption, sizes }: SiteImageProps) {
  const image = imageRecord(src)
  const captionText = caption === true ? image.caption : caption
  const picture = (
    <picture>
      {image.webp ? <source srcSet={image.webp} type="image/webp" /> : null}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={className}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  )

  if (!captionText) return picture

  return (
    <figure className="site-figure">
      {picture}
      <figcaption>{captionText}</figcaption>
    </figure>
  )
}
