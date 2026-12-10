import Image from 'next/image';

interface SurfHorizonProps {
  src?: string;
  alt?: string;
  className?: string;
}

export default function SurfHorizon({
  src = '/yulia-surfing-ocean-wave.jpg',
  alt = 'Yulia surfing an ocean wave',
  className = '',
}: SurfHorizonProps) {
  return (
    <div className={`surf-horizon ${className}`.trim()}>
      <div className="surf-stage-bounds">
        <div className="surf-media-frame">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 1921px) 1920px, 100vw"
            className="surf-image"
          />
        </div>
      </div>
    </div>
  );
}
