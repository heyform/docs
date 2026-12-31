<template>
  <div v-if="prev || next" class="mt-12 grid gap-3 min-[621px]:grid-cols-2">
    <LayoutPrevNextButton :prev-next="prev" side="left" />
    <LayoutPrevNextButton :prev-next="next" side="right" />
  </div>
</template>

<script setup lang="ts">
const { prev, next } = useContent();
</script>
