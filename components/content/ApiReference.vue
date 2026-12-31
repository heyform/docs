<template>
  <div>
    <div class="flex min-h-11 items-center gap-2.5 rounded-[14px] bg-[var(--docs-code)] px-2 py-1.5 font-mono tracking-normal">
      <span :class="methodColor" class="shrink-0 rounded-lg px-[7px] text-xs font-medium leading-[22px]">
        {{ method }}
      </span>
      <code class="min-w-0 break-all text-[13px] leading-[1.45] text-foreground">{{ path }}</code>
    </div>

    <aside v-if="$slots.examples" aria-label="Request and response examples" class="api-examples my-6">
      <h2 class="mb-3 font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
        Examples
      </h2>
      <Examples />
    </aside>

    <ContentSlot />
  </div>
</template>

<script setup lang="ts">
import Tabs from './Tabs.vue';

const props = defineProps<{
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
}>();
const slots = useSlots();
const Examples = () => h(Tabs, { variant: 'card', padded: false }, { default: slots.examples });

const methodColors = {
  GET: 'bg-blue-500/10 text-blue-700 dark:text-blue-300',
  POST: 'bg-sky-600/10 text-sky-700 dark:text-sky-300',
  PATCH: 'bg-amber-500/10 text-amber-800 dark:text-amber-300',
  DELETE: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
};
const methodColor = computed(() => methodColors[props.method]);
</script>

<style scoped>
.api-examples :deep(.docs-code) {
  margin-top: 12px;
}

.api-examples :deep(button:focus-visible) {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}
</style>
