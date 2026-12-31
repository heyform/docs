<template>
  <div class="h-full">
    <NuxtLink class="block h-full" :to="to" :target="target">
      <article
        class="relative flex h-full items-start gap-3 rounded-[14px] border bg-background px-[18px] py-4 transition-colors"
        :class="[to && 'hover:bg-muted']"
      >
        <div
          v-if="icon"
          class="flex h-5 w-5 shrink-0 items-center justify-center"
        >
          <Icon class="text-muted-foreground" :name="icon" size="16" />
        </div>
        <div class="min-w-0">
          <h3 v-if="title || $slots.title" class="text-sm font-medium leading-[1.45] text-foreground">
            <ContentSlot :use="$slots.title" unwrap="p" />
            {{ title }}
          </h3>
          <p v-if="description || $slots.description" class="mt-1 text-[13px] leading-[1.55] text-muted-foreground">
            <ContentSlot :use="$slots.description" unwrap="p" />
            {{ description }}
          </p>
          <div v-if="content || $slots.content || $slots.default" class="pt-1 text-[13px] leading-[1.55] text-muted-foreground">
            <ContentSlot :use="$slots.content" unwrap="p" />
            <ContentSlot unwrap="p" />
          </div>
          <div v-if="footer || $slots.footer" class="pt-1 text-[13px] leading-[1.55] text-muted-foreground">
            <ContentSlot :use="$slots.footer" unwrap="p" />
            {{ footer }}
          </div>
        </div>
        <Icon v-if="to" name="lucide:arrow-up-right" size="16" class="ml-auto mt-1 shrink-0 text-muted-foreground" />
      </article>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string;
  description?: string;
  footer?: string;
  content?: string;
  to?: string;
  target?: string;
  icon?: string;
}>();
</script>
