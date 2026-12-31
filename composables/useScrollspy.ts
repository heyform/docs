/**
 * Track the heading currently at or just above the top reading line.
 * Unlike a full-viewport IntersectionObserver, this never jumps ahead to
 * headings entering the bottom of the screen and stays accurate during fast scrolls.
 */
export function useScrollspy() {
  const activeId = ref('');
  let headings: HTMLElement[] = [];
  let rafId = 0;

  const getActiveHeading = () => {
    if (!headings.length)
      return '';

    const headerHeight = document.querySelector('.docs-header')?.clientHeight ?? 0;
    const threshold = headerHeight + 32;

    let current = headings[0].id;
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= threshold)
        current = heading.id;
      else
        break;
    }

    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
      const last = headings[headings.length - 1];
      if (last && last.getBoundingClientRect().top < window.innerHeight)
        current = last.id;
    }

    return current;
  };

  const sync = () => {
    rafId = 0;
    activeId.value = getActiveHeading();
  };

  const onScroll = () => {
    if (!rafId)
      rafId = window.requestAnimationFrame(sync);
  };

  const updateHeadings = (elements: HTMLElement[]) => {
    headings = elements;
    sync();
  };

  onMounted(() => {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    if (rafId)
      window.cancelAnimationFrame(rafId);
  });

  return {
    activeId,
    updateHeadings,
  };
}
