<template>
  <NuxtLink
    :href="href"
    :target="target"
    class="font-medium text-primary underline decoration-primary/40 decoration-[1.5px] underline-offset-[3px] transition-colors hover:decoration-primary"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';

defineProps({
  href: {
    type: String,
    default: '',
  },
  target: {
    type: String as PropType<'_blank' | '_parent' | '_self' | '_top' | (string & object) | null | undefined>,
    default: undefined,
    required: false,
  },
});
</script>
