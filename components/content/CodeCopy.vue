<template>
  <button type="button" class="inline-flex h-8 w-8 text-base max-[899px]:h-11 max-[899px]:w-11 items-center justify-center rounded-md text-muted-foreground transition-all duration-200 group-hover/code:text-foreground hover:bg-foreground/10 hover:text-foreground" title="Copy to clipboard" aria-label="Copy to clipboard" @click="handleClick">
    <Transition name="fade" mode="out-in">
      <Icon
        v-if="copied === false"
        name="lucide:copy"
        class="self-center"
      />
      <Icon
        v-else
        name="lucide:check"
        class="self-center"
      />
    </Transition>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{
  code: string;
}>();

const { copy } = useClipboard({ source: props.code });
const copied = ref(false);

// Show the check for 2s, then go back to the copy icon. A new click restarts the timer.
const { start: resetLater } = useTimeoutFn(() => {
  copied.value = false;
}, 2000, { immediate: false });

async function handleClick() {
  await copy(props.code);
  copied.value = true;
  resetLater();
}
</script>
