<template>
  <div class="docs-field mt-4 border-t py-3.5 [&+.docs-field]:mt-0">
    <div class="mb-1.5 flex flex-wrap items-center gap-2.5 font-mono tracking-normal">
      <span class="text-[13px] text-foreground">{{ name }}</span>
      <span class="text-xs text-muted-foreground">{{ type }}</span>
      <span v-if="required" class="rounded-full border border-amber-600/20 bg-amber-500/5 px-1.5 font-sans text-[11px] font-medium leading-4 text-amber-700 dark:text-amber-400">
        Required
      </span>
      <ProseCodeInline v-if="defaultValue">
        {{ defaultValue }}
      </ProseCodeInline>
    </div>
    <div class="text-[13px] leading-[1.65] text-[var(--docs-secondary)]">
      <ContentSlot unwrap="p" />
      {{ description }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  name: string;
  type?: string;
  required?: boolean;
  description?: string;
  defaultValue?: string;
}>();
</script>
