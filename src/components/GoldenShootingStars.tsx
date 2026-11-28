import type { CSSProperties } from 'react';

interface MeteorSpec {
  id: string;
  top: string;
  left: string;
  width: string;
  duration: string;
  delay: string;
  opacity: number;
}

interface DustStarSpec {
  id: string;
  top: string;
  left: string;
  size: number;
  opacity: number;
}

// Sparse, quiet golden shooting stars gliding slowly across the obsidian backdrop
const METEORS: MeteorSpec[] = [
  {
    id: 'm1',
    top: '11%',
    left: '78%',
    width: '170px',
    duration: '12s',
    delay: '1.2s',
    opacity: 0.48,
  },
  {
    id: 'm2',
    top: '26%',
    left: '34%',
    width: '140px',
    duration: '16s',
    delay: '5.8s',
    opacity: 0.38,
  },
  {
    id: 'm3',
    top: '44%',
    left: '86%',
    width: '190px',
    duration: '19s',
    delay: '9.4s',
    opacity: 0.42,
  },
  {
    id: 'm4',
    top: '62%',
    left: '52%',
    width: '150px',
    duration: '15s',
    delay: '3.5s',
    opacity: 0.34,
  },
  {
    id: 'm5',
    top: '76%',
    left: '74%',
    width: '165px',
    duration: '22s',
    delay: '13.2s',
    opacity: 0.38,
  },
  {
    id: 'm6',
    top: '18%',
    left: '58%',
    width: '125px',
    duration: '25s',
    delay: '17.6s',
    opacity: 0.32,
  },
];

// Whisper-faint static champagne starlight points
const DUST_STARS: DustStarSpec[] = [
  { id: 's1', top: '9%', left: '14%', size: 1.5, opacity: 0.22 },
  { id: 's2', top: '16%', left: '46%', size: 1, opacity: 0.18 },
  { id: 's3', top: '23%', left: '84%', size: 1.5, opacity: 0.24 },
  { id: 's4', top: '35%', left: '22%', size: 1, opacity: 0.16 },
  { id: 's5', top: '42%', left: '67%', size: 1.5, opacity: 0.2 },
  { id: 's6', top: '53%', left: '12%', size: 1, opacity: 0.18 },
  { id: 's7', top: '58%', left: '91%', size: 1.5, opacity: 0.22 },
  { id: 's8', top: '69%', left: '38%', size: 1, opacity: 0.16 },
  { id: 's9', top: '79%', left: '82%', size: 1.5, opacity: 0.2 },
  { id: 's10', top: '87%', left: '24%', size: 1, opacity: 0.18 },
  { id: 's11', top: '92%', left: '61%', size: 1.5, opacity: 0.16 },
];

export function GoldenShootingStars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Ultra-subtle warm champagne zenith ambient sheen */}
      <div className="absolute -top-40 right-1/4 h-[420px] w-[520px] rounded-full bg-[#C8A86B]/[0.025] blur-3xl" />

      {/* Quiet champagne pinpoint stars */}
      {DUST_STARS.map((star) => (
        <span
          key={star.id}
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
          }}
          className="absolute rounded-full bg-[#E8D2A3]"
        />
      ))}

      {/* Delicate golden shooting star streaks */}
      <div className="motion-reduce:hidden">
        {METEORS.map((meteor) => {
          const style = {
            top: meteor.top,
            left: meteor.left,
            width: meteor.width,
            animationDuration: meteor.duration,
            animationDelay: meteor.delay,
            '--meteor-opacity': meteor.opacity,
          } as CSSProperties;

          return (
            <span
              key={meteor.id}
              style={style}
              className="golden-meteor-streak absolute h-px opacity-0 bg-gradient-to-r from-[#F7E8C3] via-[#C8A86B]/55 to-transparent"
            >
              <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] w-[2px] rounded-full bg-[#FFF4D6] shadow-[0_0_8px_1px_rgba(200,168,107,0.75)]" />
            </span>
          );
        })}
      </div>
    </div>
  );
}
