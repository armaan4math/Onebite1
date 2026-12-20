import type { CSSProperties } from "react";

/**
 * Photographic 3D hero stage (KFC / pizza-ad style).
 * Real product photography, cut out to transparent sprites, arranged in CSS-3D space:
 * depth-of-field blur on near/far items, floating ingredients bursting out on load,
 * embers, steam, a rotating light burst and mouse-driven tilt (via --mx / --my on <html>).
 */

const files = import.meta.glob("../assets/photo/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const photo = (name: string) => files[`../assets/photo/${name}.webp`];

interface Sprite { n: string; x: number; y: number; w: number; z: number; b?: number; r: number; dx: number; dy: number; dr: number; dur: number }

const BURGER: Sprite[] = [
  { n: "ing-0", x: 17, y: 89, w: 17, z: 120, r: -16, dx: 8, dy: -14, dr: 10, dur: 7 },
  { n: "ing-1", x: 87, y: 21, w: 24, z: 90, r: 14, dx: -10, dy: 12, dr: -8, dur: 8.5 },
  { n: "ing-2", x: 89, y: 77, w: 25, z: 180, b: 2.5, r: 22, dx: -12, dy: -10, dr: 12, dur: 7.5 },
  { n: "ing-3", x: 17, y: 19, w: 12, z: -70, b: 1.6, r: -10, dx: 6, dy: 10, dr: 20, dur: 9 },
  { n: "ing-4", x: 71, y: 94, w: 10, z: 60, b: 0.6, r: 25, dx: -6, dy: -10, dr: -16, dur: 6.5 },
  { n: "ing-5", x: 7, y: 46, w: 15, z: -110, b: 3, r: 30, dx: 10, dy: 8, dr: 14, dur: 10 },
  { n: "ing-7", x: 38, y: 99, w: 17, z: 190, b: 3.5, r: -8, dx: 10, dy: -8, dr: 6, dur: 9.5 },
];

const PIZZA: Sprite[] = [
  { n: "top-0", x: 12, y: 20, w: 15, z: 120, r: 20, dx: 8, dy: -10, dr: 16, dur: 7 },
  { n: "top-1", x: 91, y: 66, w: 13, z: 170, b: 2.5, r: -15, dx: -10, dy: 10, dr: -12, dur: 8 },
  { n: "top-2", x: 75, y: 9, w: 10, z: -60, b: 2, r: 40, dx: -6, dy: 10, dr: 20, dur: 9.5 },
  { n: "top-3", x: 6, y: 60, w: 17, z: 140, r: -35, dx: 8, dy: -12, dr: 14, dur: 7.5 },
  { n: "top-4", x: 94, y: 33, w: 14, z: 60, r: 25, dx: -8, dy: 8, dr: -10, dur: 8.5 },
  { n: "top-5", x: 31, y: 94, w: 16, z: 200, b: 4.5, r: 10, dx: 12, dy: -8, dr: 12, dur: 9 },
  { n: "top-6", x: 41, y: 7, w: 8, z: 90, r: 0, dx: 4, dy: 10, dr: 30, dur: 6.5 },
  { n: "top-7", x: 66, y: 91, w: 7, z: 40, r: 0, dx: -5, dy: -8, dr: -25, dur: 7 },
  { n: "top-8", x: 8, y: 82, w: 14, z: 100, b: 1, r: -20, dx: 6, dy: -10, dr: 12, dur: 8 },
  { n: "top-10", x: 85, y: 86, w: 12, z: 130, r: 15, dx: -8, dy: -10, dr: 10, dur: 7.2 },
];

const dropShadow = "drop-shadow(0 18px 18px rgba(0,0,0,.55))";

function Sprites({ list }: { list: Sprite[] }) {
  return (
    <>
      {list.map((s, i) => (
        <div
          key={s.n}
          className="ps-sprite"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: `${s.w}%`,
            transform: `translate(-50%,-50%) translateZ(${s.z}px)`,
            animationDelay: `${0.25 + i * 0.08}s`,
          } as CSSProperties}
        >
          <div
            className="ps-drift"
            style={{
              ["--r" as string]: `${s.r}deg`,
              ["--dx" as string]: `${s.dx}px`,
              ["--dy" as string]: `${s.dy}px`,
              ["--dr" as string]: `${s.dr}deg`,
              animationDuration: `${s.dur}s`,
              animationDelay: `${-i * 1.3}s`,
            } as CSSProperties}
          >
            <img
              src={photo(s.n)}
              alt=""
              draggable={false}
              style={{ filter: `${s.b ? `blur(${s.b}px) ` : ""}${dropShadow}` }}
            />
          </div>
        </div>
      ))}
    </>
  );
}

function Embers({ n = 16 }: { n?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => {
        const left = 14 + ((i * 53) % 72);
        const size = 3 + ((i * 7) % 5);
        return (
          <i
            key={i}
            className="ps-ember"
            style={{
              left: `${left}%`,
              bottom: `${8 + ((i * 29) % 26)}%`,
              width: size,
              height: size,
              animationDuration: `${3.2 + ((i * 13) % 30) / 10}s`,
              animationDelay: `${-((i * 17) % 40) / 10}s`,
              ["--ex" as string]: `${((i % 2 ? 1 : -1) * (10 + ((i * 11) % 40)))}px`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

export default function PhotoStage({ kind }: { kind: "burger" | "pizza" }) {
  const burger = kind === "burger";
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* light burst + glow */}
      <div className="ps-rays" />
      <div className="stage-glow inset-[8%]" />
      <div className="stage-ring inset-[3%]" />
      <div className="stage-ring r2 inset-[15%]" />

      {/* floor shadow */}
      <div className="ps-floor" style={{ bottom: burger ? "7%" : "12%", width: burger ? "52%" : "70%" }} />

      <div className="ps-scene">
        <div className="ps-tilt">
          <Sprites list={burger ? BURGER : PIZZA} />

          {burger ? (
            <div className="ps-main" style={{ width: "66%", left: "50%", top: "55%" }}>
              <div className="ps-in">
                <div className="ps-float">
                  <div className="ps-sway">
                    <img src={photo("burger")} alt="" draggable={false} className="ps-burger" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="ps-main" style={{ width: "88%", left: "50%", top: "55%" }}>
              <div className="ps-in">
                <div className="ps-pizza-plane">
                  <div className="ps-spin">
                    {/* stacked, darkened copies = crust thickness */}
                    {Array.from({ length: 8 }, (_, i) => (
                      <img key={i} src={photo("pizza")} alt="" draggable={false} className="ps-layer" style={{ transform: `translateZ(${-(8 - i) * 2.2}px)`, filter: `brightness(${0.28 + i * 0.04}) saturate(.9)` }} />
                    ))}
                    <img src={photo("pizza")} alt="" draggable={false} className="ps-layer ps-pizza-top" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {burger && (
        <div className="pointer-events-none absolute left-[34%] top-[12%] h-[30%] w-[34%]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="ps-steam" style={{ left: `${10 + i * 28}%`, animationDelay: `${i * 1.4}s` }} />
          ))}
        </div>
      )}
      <Embers n={burger ? 18 : 12} />
    </div>
  );
}
