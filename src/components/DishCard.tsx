import { CATS, px, type Dish } from "../lib/data";
import { Tilt, VegDot } from "./ui";

export default function DishCard({ dish }: { dish: Dish }) {
  const cat = CATS.find((c) => c.id === dish.cat)!;
  return (
    <Tilt className="card group h-full overflow-hidden" max={8}>
      <div
        className="relative h-40 overflow-hidden rounded-t-[22px] bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(180deg,rgba(10,10,11,.1),rgba(22,22,26,.96)),url(${px(dish.img, 640, 320)})` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,198,26,.25),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span
          className="z3 absolute bottom-[-18px] left-5 grid h-20 w-20 place-items-center rounded-[22px] border border-sun/40 bg-[radial-gradient(circle_at_30%_25%,rgba(255,198,26,.4),#18181c_75%)] text-[44px] shadow-[0_18px_34px_rgba(0,0,0,.55)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
          aria-hidden="true"
        >
          {cat.emoji}
        </span>
        {dish.hot && <span className="absolute right-3 top-3 rounded-full bg-ob-red px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">🔥 Bestseller</span>}
        <span className="absolute right-3 bottom-3"><VegDot veg={dish.veg} /></span>
      </div>
      <div className="z1 p-5 pt-8">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[22px] leading-tight">{dish.name}</h3>
          <span className="shrink-0 rounded-full bg-sun px-3 py-1 font-display text-lg leading-none text-black">₹{dish.price}</span>
        </div>
        <p className="mut mt-2 text-[15px]">{dish.desc}</p>
        <div className="mt-3 text-xs font-semibold uppercase tracking-[.16em] text-sun/80">{cat.name}</div>
      </div>
    </Tilt>
  );
}
