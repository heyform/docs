import type { RouterConfig } from '@nuxt/schema';

// https://router.vuejs.org/api/interfaces/routeroptions.html
export default <RouterConfig>{
  scrollBehavior(to, _form, savedPosition) {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (history.state.smooth) {
          resolve({
            el: history.state.smooth,
            behavior: 'smooth',
          });
        }

        if (to.hash) {
          const el = document.querySelector(to.hash);
          if (!el)
            return resolve({ el: to.hash, top: 0 });

          const headerHeight = document.querySelector('.docs-header')?.clientHeight ?? 0;
          const offset = window.scrollY + el.getBoundingClientRect().top - headerHeight - 16;

          resolve({
            top: offset,
            behavior: 'smooth',
          });
        }

        // Scroll to top of window
        if (savedPosition)
          resolve(savedPosition);
        else
          resolve({ top: 0 });
      }, 1); // Hack page wise navigation
    });
  },
};
