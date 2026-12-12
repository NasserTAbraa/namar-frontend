import type { Directive } from 'vue'

/**
 * `v-reveal` / `v-reveal="i"`: fade-and-rise when the element scrolls into view; `i` staggers siblings.
 *
 * Content stays visible without JS: the hidden state in motion.css only applies under `html.motion`,
 * which is added here, on the client, and only when IntersectionObserver exists.
 * Reduced motion still gets a plain fade (tokens.css zeroes --rise and --stagger).
 */
export default defineNuxtPlugin((nuxtApp) => {
  const setIndex = (el: HTMLElement, i: unknown) => {
    if (typeof i === 'number') el.style.setProperty('--i', String(i))
  }

  let observer: IntersectionObserver | undefined
  if (import.meta.client && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion')
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        observer?.unobserve(entry.target)
      }
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: ({ value }) => ({
      'data-reveal': '',
      ...(typeof value === 'number' ? { style: { '--i': String(value) } } : {}),
    }),
    beforeMount(el, { value }) {
      el.setAttribute('data-reveal', '')
      setIndex(el, value)
    },
    mounted(el) {
      if (observer) observer.observe(el)
      else el.classList.add('is-in')
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
    },
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
