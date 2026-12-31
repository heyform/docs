<template>
  <button
    v-if="enable"
    class="mb-2 flex h-8 shrink-0 items-center gap-2 rounded-[10px] border bg-background pl-[9px] pr-[5px] text-muted-foreground transition-colors hover:text-foreground"
  >
    <Icon name="lucide:search" size="16" />
    Search
    <kbd class="ml-auto rounded-lg border bg-white px-1 font-sans text-[11px] font-medium leading-4 shadow-sm dark:bg-muted">⌘K</kbd>
  </button>
</template>

<script setup lang="ts">
const { enable } = useConfig().value.search;
</script>
