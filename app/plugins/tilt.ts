import type { Directive } from 'vue'

const MAX_DEG = 3

/**
 * `v-tilt`: a subtle 3D tilt that follows the pointer. Writes --rx / --ry (deg) on the element;
 * the component's CSS decides how to use them. Only for fine pointers and when motion is allowed.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const enabled = () => import.meta.client
    && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches

  const handlers = new WeakMap<HTMLElement, { move: (e: PointerEvent) => void, leave: () => void }>()

  const tilt: Directive<HTMLElement> = {
    getSSRProps: () => ({}),
    mounted(el) {
      if (!enabled()) return
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width - 0.5
        const y = (e.clientY - r.top) / r.height - 0.5
        el.style.setProperty('--rx', `${(-y * MAX_DEG * 2).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${(x * MAX_DEG * 2).toFixed(2)}deg`)
      }
      const leave = () => {
        el.style.removeProperty('--rx')
        el.style.removeProperty('--ry')
      }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      handlers.set(el, { move, leave })
    },
    beforeUnmount(el) {
      const h = handlers.get(el)
      if (!h) return
      el.removeEventListener('pointermove', h.move)
      el.removeEventListener('pointerleave', h.leave)
    },
  }

  nuxtApp.vueApp.directive('tilt', tilt)
})
