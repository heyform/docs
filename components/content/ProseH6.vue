<template>
  <h6 :id="id" class="mt-5 first:mt-0 text-xs font-semibold uppercase leading-[1.4] tracking-[0.04em] text-muted-foreground">
    <NuxtLink
      v-if="id && generate"
      :href="`#${id}`"
    >
      <slot />
    </NuxtLink>
    <slot v-else />
  </h6>
</template>

<script setup lang="ts">
const props = defineProps<{ id?: string }>();

const { headings } = useRuntimeConfig().public.mdc;
const generate = computed(() => props.id && headings?.anchorLinks?.h4);
</script>
