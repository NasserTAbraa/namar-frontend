<script setup lang="ts">
const props = defineProps<{
  id: string
  label: string
  hint?: string
  /** Already-translated error message. */
  error?: string
  optional?: boolean
}>()

const describedBy = computed(() => [props.hint && `${props.id}-hint`, props.error && `${props.id}-error`].filter(Boolean).join(' ') || undefined)
</script>

<template>
  <div
    class="field"
    :class="{ 'field--invalid': error }"
  >
    <label :for="id">
      {{ label }}
      <span
        v-if="optional"
        class="field__optional"
      >({{ $t('contact.optional') }})</span>
    </label>
    <p
      v-if="hint"
      :id="`${id}-hint`"
      class="field__hint"
    >
      {{ hint }}
    </p>
    <slot
      :described-by="describedBy"
      :invalid="Boolean(error)"
    />
    <p
      v-if="error"
      :id="`${id}-error`"
      class="field__error"
    >
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

label {
  font-weight: 600;
}

.field__optional {
  font-weight: 400;
  color: var(--color-text-muted);
}

.field__hint {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.field__error {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-error);
}

.field :slotted(input),
.field :slotted(select),
.field :slotted(textarea) {
  inline-size: 100%;
  min-block-size: var(--target-min);
  padding: var(--space-2) var(--space-3);
  background: var(--color-surface-raised);
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-sm);
}

.field :slotted(textarea) {
  min-block-size: 10rem;
  resize: vertical;
}

.field--invalid :slotted(input),
.field--invalid :slotted(textarea) {
  border-color: var(--color-error);
  border-width: 2px;
}
</style>
