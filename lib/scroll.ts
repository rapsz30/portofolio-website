type Fn = () => void;
const subs = new Set<Fn>();
let bound = false;
let queued = false;

function run() {
  queued = false;
  subs.forEach((f) => f());
}
function req() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(run);
  }
}

/** Satu listener scroll global untuk semua efek parallax. */
export function subscribe(fn: Fn): () => void {
  if (!bound) {
    bound = true;
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
  }
  subs.add(fn);
  return () => {
    subs.delete(fn);
  };
}
