import Image from 'next/image';

// Every preview sits inside the link that names the project or essay.
export default function Thumbnail({ image, sizes, fit }) {
  if (!image) return null;
  const src = typeof image === 'string' ? image : image.src;
  const credit = [image.credit, image.licence?.label, image.creditNote].filter(Boolean).join(' · ');
  return (
    <span className="thumbnail" data-fit={fit ?? image.fit} title={credit || undefined}>
      <Image src={src} alt="" fill sizes={sizes} loading="eager" />
    </span>
  );
}
