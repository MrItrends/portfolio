/**
 * Several scenes can ask the floating chat avatar to step aside while they are on
 * screen. The avatar stays hidden while at least one of them is.
 */
const active = new Set<Element>();

export function hideChatWhileVisible(el: Element, rootMargin = "-45% 0px -45% 0px") {
  const root = document.documentElement;
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) active.add(el);
      else active.delete(el);
      root.classList.toggle("scan-active", active.size > 0);
    },
    { rootMargin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    active.delete(el);
    root.classList.toggle("scan-active", active.size > 0);
  };
}

/** Hide or show the chat avatar on demand (e.g. while a hover preview is open). */
export function setChatHidden(key: Element, hidden: boolean) {
  if (hidden) active.add(key);
  else active.delete(key);
  document.documentElement.classList.toggle("scan-active", active.size > 0);
}
