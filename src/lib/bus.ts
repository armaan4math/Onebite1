/** Tiny event bus so any component can open global overlays (the commercial player). */
const T = new EventTarget();

export const commercial = {
  open: () => T.dispatchEvent(new Event("commercial:open")),
  on: (fn: () => void) => {
    T.addEventListener("commercial:open", fn);
    return () => T.removeEventListener("commercial:open", fn);
  },
};
