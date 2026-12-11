<script setup lang="ts">
import type { JobSummary } from '~/utils/jobFilter'

defineProps<{ job: Pick<JobSummary, 'location' | 'type' | 'department' | 'salary'> & { remote?: boolean } }>()

const { t } = useI18n()
const { number } = useFormat()

function salaryText(job: Pick<JobSummary, 'salary'>) {
  const message = salaryMessage(job.salary, number)
  if (!('params' in message)) return t(message.key)
  return t(message.key, { ...message.params, period: t(`jobs.period.${message.params.period}`) })
}
</script>

<template>
  <dl class="meta">
    <div>
      <dt>{{ $t('jobs.location') }}</dt>
      <dd>
        {{ job.location }}<template v-if="job.remote && job.location !== $t('jobs.remote')">
          ({{ $t('jobs.remote') }})
        </template>
      </dd>
    </div>
    <div>
      <dt>{{ $t('jobs.type') }}</dt>
      <dd>{{ $t(`jobs.types.${job.type}`) }}</dd>
    </div>
    <div>
      <dt>{{ $t('jobs.department') }}</dt>
      <dd>{{ $t(`jobs.departments.${job.department}`) }}</dd>
    </div>
    <div class="meta__salary">
      <dt class="visually-hidden">
        {{ $t('jobs.salary') }}
      </dt>
      <dd>{{ salaryText(job) }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  font-size: var(--text-sm);
}

.meta div {
  display: flex;
  flex-direction: column;
}

.meta dt {
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.meta dd {
  margin: 0;
  font-weight: 500;
}

.meta__salary {
  justify-content: flex-end;
}
</style>
