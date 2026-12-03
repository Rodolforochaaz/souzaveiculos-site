import type { Img } from '../lib/media';

/** Foto responsiva; se a mídia não baixou no build, mostra um fundo grafite no lugar. */
export function Photo({
  image,
  alt,
  className = '',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
}: {
  image?: Img;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!image) return <div className={`bg-[radial-gradient(120%_80%_at_50%_100%,#26272b,#0e0e10)] ${className}`} aria-hidden="true" />;
  return (
    <img
      src={image.sm}
      srcSet={`${image.sm} 720w, ${image.src} 1600w`}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}
