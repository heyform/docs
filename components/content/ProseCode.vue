<template>
  <div class="group/code" :class="{ 'docs-code': !inGroup }">
    <div v-if="!inGroup" class="docs-code__header">
      <span>{{ filename || language }}</span>
      <CodeCopy class="ml-auto" :code="code" />
    </div>
    <UiScrollArea>
      <div :class="`highlight-${language}`">
        <slot />
      </div>
      <ScrollBar orientation="horizontal" />
    </UiScrollArea>
  </div>
</template>

<script setup lang="ts">
import type { BuiltinLanguage } from 'shiki';
import ScrollBar from '../ui/scroll-area/ScrollBar.vue';

defineProps({
  code: {
    type: String,
    default: '',
  },
  language: {
    type: String as PropType<BuiltinLanguage>,
    default: null,
  },
  filename: {
    type: String,
    default: null,
  },
  inGroup: {
    type: Boolean,
    default: false,
  },
  highlights: {
    type: Array as () => number[],
    default: () => [],
  },
});
</script>

<style>
.fade-enter-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
