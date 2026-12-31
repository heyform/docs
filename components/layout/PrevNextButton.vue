<template>
  <NuxtLink
    v-if="prevNext?._path"
    :to="prevNext._path"
    class="flex flex-col gap-1 rounded-[14px] border px-[18px] py-4 transition-colors hover:bg-muted"
    :class="{ 'text-right min-[621px]:col-start-2': side === 'right' }"
  >
    <span class="flex items-center gap-1.5 text-xs leading-[1.45] text-muted-foreground" :class="{ 'flex-row-reverse': side === 'right' }">
      <Icon :name="side === 'left' ? 'lucide:arrow-left' : 'lucide:arrow-right'" size="12" />
      {{ side === 'left' ? 'Previous' : 'Next' }}
    </span>
    <span class="text-sm font-medium leading-[1.45]">{{ prevNext.title }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  prevNext?: { _path?: string; title?: string } | null;
  side: 'left' | 'right';
}>();
</script>
