<template>
  <h2
    :id="id"
    class="mt-11 first:mt-0 font-display text-[22px] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground"
  >
    <NuxtLink v-if="id && generate" :href="`#${id}`">
      <slot />
    </NuxtLink>
    <slot v-else />
  </h2>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string }>();

const { headings } = useRuntimeConfig().public.mdc;
const generate = computed(() => props.id && headings?.anchorLinks?.h2);
</script>
