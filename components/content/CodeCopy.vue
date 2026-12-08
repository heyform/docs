<template>
  <button type="button" class="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-all duration-200 group-hover/code:text-foreground hover:bg-foreground/10 hover:text-foreground" title="Copy to clipboard" aria-label="Copy to clipboard" @click="handleClick">
    <Transition name="fade" mode="out-in">
      <Icon
        v-if="copied === false"
        name="lucide:copy"
        class="self-center"
      />
      <Icon
        v-else
        ref="checkIconRef"
        name="lucide:check"
        class="self-center"
      />
    </Transition>
  </button>
</template>

<script setup lang="ts">
import { useToast } from '@/components/ui/toast/use-toast';

const props = defineProps<{
  code: string;
}>();

const { toast } = useToast();

const { copy } = useClipboard({ source: props.code });
const copied = ref(false);

async function handleClick() {
  await copy(props.code);
  copied.value = true;

  if (useConfig().value.main.codeCopyToast) {
    toast({
      description: 'Copied to clipboard!',
    });
  }
}

const checkIconRef = ref<HTMLElement>();
onClickOutside(checkIconRef, () => {
  copied.value = false;
});
</script>
