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
  font-size: var(--text-sm);
  color: var(--color-text);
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
  color: var(--color-text);
  background: var(--color-raised);
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  transition: border-color var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}

.field :slotted(input:hover),
.field :slotted(select:hover),
.field :slotted(textarea:hover) {
  border-color: var(--color-text-muted);
}

.field :slotted(input:focus-visible),
.field :slotted(select:focus-visible),
.field :slotted(textarea:focus-visible) {
  outline: none;
  border-color: var(--color-focus);
  box-shadow: 0 0 0 3px var(--color-glow);
}

.field :slotted(textarea) {
  min-block-size: 10rem;
  resize: block;
}

.field--invalid :slotted(input),
.field--invalid :slotted(textarea) {
  border-color: var(--color-error);
  box-shadow: inset 0 0 0 1px var(--color-error);
}
</style>
