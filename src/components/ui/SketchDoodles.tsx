import flagFaceImg from '@/assets/flag-face.png';
import handshakeDoodleImg from '@/assets/handshake-doodle.png';

interface DoodleProps {
  className?: string;
}

export function FlagFaceDoodle({ className = '' }: DoodleProps) {
  return (
    <img
      src={flagFaceImg.src}
      alt=""
      aria-hidden="true"
      width={253}
      height={336}
      className={`pointer-events-none w-[62px] h-auto select-none ${className}`}
    />
  );
}

export function HandshakeDoodle({ className = '' }: DoodleProps) {
  return (
    <img
      src={handshakeDoodleImg.src}
      alt=""
      aria-hidden="true"
      width={439}
      height={423}
      className={`pointer-events-none w-[96px] h-auto select-none ${className}`}
    />
  );
}

