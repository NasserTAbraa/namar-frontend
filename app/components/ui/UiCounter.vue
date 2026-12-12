<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number, suffix?: string }>(), { suffix: '' })

const { number } = useFormat()
const el = useTemplateRef<HTMLElement>('el')
// SSR and no-JS render the final value; the count-up only runs once the number scrolls into view.
const shown = ref(props.value)
const finalText = computed(() => `${number(props.value)}${props.suffix}`)

onMounted(() => {
  if (!el.value || !('IntersectionObserver' in window)) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (el.value.getBoundingClientRect().top < innerHeight) return // already visible: don't flash to 0

  shown.value = 0
  const io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    io.disconnect()
    const duration = Number.parseFloat(getComputedStyle(el.value!).getPropertyValue('--dur-4')) || 600
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      shown.value = Math.round(props.value * (1 - (1 - t) ** 3))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.6 })
  io.observe(el.value)
  onBeforeUnmount(() => io.disconnect())
})
</script>

<template>
  <span
    ref="el"
    class="counter"
  >
    <span aria-hidden="true">{{ number(shown) }}{{ suffix }}</span>
    <span class="visually-hidden">{{ finalText }}</span>
  </span>
</template>

<style scoped>
.counter {
  font-variant-numeric: tabular-nums;
}
</style>
