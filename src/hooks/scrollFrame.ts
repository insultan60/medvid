type Read = () => (() => void) | undefined;

const tasks = new Set<Read>();
let frame = 0;

function run() {
  frame = 0;
  // Measure everything first, then write, so the browser lays out once a frame.
  const writes = [...tasks].map((read) => read());
  writes.forEach((write) => write?.());
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(run);
}

/**
 * One shared scroll and resize listener for every scroll effect on the page.
 * `read` measures and returns the write to apply, or nothing if off screen.
 */
export function onScrollFrame(read: Read) {
  if (tasks.size === 0) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  tasks.add(read);
  read()?.();
  return () => {
    tasks.delete(read);
    if (tasks.size > 0) return;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
    cancelAnimationFrame(frame);
    frame = 0;
  };
}
