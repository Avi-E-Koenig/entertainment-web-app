import type { ReactNode } from 'react';
import { PlayIcon } from '../icons/icons';
import './Photo.css';

interface PhotoProps {
  src: string;
  /** Other files for wider screens, widest first. */
  sources: { media: string; srcSet: string }[];
  width: number;
  height: number;
  /** For photos that are on screen from the start. */
  eager?: boolean;
  className?: string;
  children?: ReactNode;
}

/** data.json has paths like "./assets/…", which would break on an address ending in a slash. */
const fromRoot = (path: string) => path.replace(/^\.\//, '/');

/** A show's photo with the Play effect on hover. Children are placed on top of it. */
export default function Photo({
  src,
  sources,
  width,
  height,
  eager = false,
  className = '',
  children,
}: PhotoProps) {
  return (
    <div className={`photo ${className}`}>
      <picture>
        {sources.map(({ media, srcSet }) => (
          <source key={media} media={media} srcSet={fromRoot(srcSet)} />
        ))}
        {/* Empty alt: the title next to the photo already names the show */}
        <img
          className="photo__image"
          src={fromRoot(src)}
          alt=""
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
        />
      </picture>
      {/* Only a picture of a button: there is nothing to play, so it isn't offered to keyboard or
          screen reader users */}
      <span className="photo__play" aria-hidden="true">
        <span className="photo__pill">
          <PlayIcon />
          Play
        </span>
      </span>
      {children}
    </div>
  );
}
