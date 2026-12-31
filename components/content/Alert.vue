<template>
  <div
    class="docs-callout [&:not(:first-child)]:mt-6"
    :class="[typeTwClass[normalizedType], to && 'cursor-pointer hover:brightness-[0.985]']"
    @click="alertClick"
  >
    <Icon :name="resolvedIcon" size="16" class="callout-icon mt-[3px] shrink-0" />
    <div class="min-w-0 flex-1">
      <span v-if="resolvedTitle" class="mb-0.5 block font-medium text-foreground" :class="{ 'sr-only': type === 'info' && !title }">
        {{ resolvedTitle }}
      </span>
      <div><slot /></div>
    </div>
    <Icon v-if="to" name="lucide:arrow-up-right" class="mt-1 shrink-0 text-muted-foreground" size="16" />
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  title?: string;
  icon?: string;
  type?: 'default' | 'note' | 'tip' | 'warning' | 'important' | 'open-source' | 'opensource' | 'beta' | 'pro' | 'pro-feature' | 'info' | 'success' | 'danger';
  to?: string;
  target?: string;
}>(), {
  type: 'note',
});

const typeTwClass = {
  'note': '[&_.callout-icon]:text-primary',
  'tip': '[--docs-tint:rgb(16_185_129/0.09)] [&_.callout-icon]:text-emerald-600 dark:[&_.callout-icon]:text-emerald-400',
  'warning': '[--docs-tint:rgb(245_158_11/0.10)] [&_.callout-icon]:text-amber-700 dark:[&_.callout-icon]:text-amber-400',
  'important': '[&_.callout-icon]:text-primary',
  'open-source': '[--docs-tint:rgb(20_184_166/0.10)] [&_.callout-icon]:text-teal-600 dark:[&_.callout-icon]:text-teal-400',
  'beta': '[--docs-tint:rgb(139_92_246/0.10)] [&_.callout-icon]:text-violet-600 dark:[&_.callout-icon]:text-violet-400',
  'pro': '[--docs-tint:rgb(99_102_241/0.10)] [&_.callout-icon]:text-indigo-600 dark:[&_.callout-icon]:text-indigo-400',
  'info': '[&_.callout-icon]:text-primary',
};

const normalizedType = computed(() => {
  if (props.type === 'default')
    return 'note';
  if (props.type === 'success')
    return 'tip';
  if (props.type === 'danger')
    return 'warning';
  if (props.type === 'pro-feature')
    return 'pro';
  if (props.type === 'opensource')
    return 'open-source';

  return props.type;
});

const titleMap = {
  'note': 'Note',
  'tip': 'Tip',
  'warning': 'Warning',
  'important': 'Important',
  'open-source': 'Open Source',
  'opensource': 'Open Source',
  'beta': 'Beta',
  'pro': 'Pro Feature',
  'pro-feature': 'Pro Feature',
  'info': 'Important',
  'success': 'Tip',
  'danger': 'Warning',
};

const iconMap = {
  'note': 'lucide:info',
  'tip': 'lucide:lightbulb',
  'warning': 'lucide:triangle-alert',
  'important': 'lucide:badge-alert',
  'open-source': 'lucide:box',
  'opensource': 'lucide:box',
  'beta': 'lucide:flask-conical',
  'pro': 'lucide:crown',
  'pro-feature': 'lucide:crown',
  'info': 'lucide:info',
  'success': 'lucide:lightbulb',
  'danger': 'lucide:triangle-alert',
};

const resolvedTitle = computed(() => props.title || titleMap[normalizedType.value]);
const resolvedIcon = computed(() => props.icon || iconMap[normalizedType.value]);

function alertClick() {
  if (props.to) {
    if (props.target) {
      navigateTo(props.to, {
        external: true,
        open: { target: props.target },
      });
    } else {
      navigateTo(props.to, { external: true });
    }
  }
}
</script>
