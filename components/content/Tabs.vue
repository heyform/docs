<template>
  <UiTabs
    v-if="variant === 'separate'"
    class="[&:not(:first-child)]:mt-5"
    :default-value="label(($slots.default?.() ?? [])[0]?.props)"
    @update:model-value="nextTick(positionIndicator)"
  >
    <UiTabsList ref="tabList" class="relative h-auto max-w-full flex-wrap text-zinc-600 dark:text-zinc-300">
      <span
        v-if="indicatorStyle"
        aria-hidden="true"
        class="pointer-events-none absolute left-0 top-0 rounded-sm bg-background shadow-sm motion-safe:transition-[transform,width,height] motion-safe:duration-200 motion-safe:ease-out dark:bg-zinc-700"
        :style="indicatorStyle"
      />
      <UiTabsTrigger
        v-for="(slot, i) in $slots.default?.() ?? []"
        :key="`${i}${label(slot.props)}`"
        :value="label(slot.props)"
        class="relative transition-colors"
        :class="indicatorStyle && 'data-[state=active]:bg-transparent data-[state=active]:shadow-none'"
      >
        <Icon
          v-if="icon(slot?.props)"
          :name="icon(slot?.props)!"
          class="self-center mr-1.5"
        />
        {{ label(slot.props) }}
      </UiTabsTrigger>
    </UiTabsList>

    <UiTabsContent
      v-for="(slot, i) in $slots.default?.() ?? []"
      :key="`${i}${label(slot.props)}`"
      :value="label(slot.props)"
    >
      <component :is="slot" />
    </UiTabsContent>
  </UiTabs>

  <div v-else-if="variant === 'card'" class="docs-code">
    <UiScrollArea>
      <div class="docs-code__header !pl-1.5">
        <div class="flex gap-0.5 font-sans text-[13px]">
          <button
            v-for="(slot, i) in ($slots.default?.() ?? [])"
            :key="`${i}${label(slot.props)}`"
            type="button"
            :value="label(slot.props)"
            class="flex h-7 items-center whitespace-nowrap rounded-lg px-2.5 transition-colors hover:text-foreground max-[899px]:h-11"
            :aria-pressed="activeTabIndex === i"
            :class="{ 'bg-[var(--docs-tint)] text-primary': activeTabIndex === i }"
            @click="activeTabIndex = i"
          >
            <Icon
              v-if="slot.props?.icon"
              :name="slot.props.icon"
              class="self-center mr-1.5"
            />
            {{ label(slot.props) }}
          </button>
        </div>
        <CodeCopy
          v-if="$slots.default?.()[activeTabIndex]?.props?.code"
          class="ml-auto shrink-0"
          :code="$slots.default?.()[activeTabIndex]?.props?.code"
        />
      </div>
      <ScrollBar orientation="horizontal" />
    </UiScrollArea>

    <div
      v-for="(slot, i) in $slots.default?.() ?? []"
      v-show="activeTabIndex === i"
      :key="`${i}${label(slot.props)}`"
      :value="label(slot.props)"
      class="mt-0"
      :class="[padded && ($slots.default?.()[activeTabIndex]?.type as any).tag !== 'pre' && 'p-3']"
    >
      <component :is="slot" :in-group="true" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CSSProperties } from 'vue';
import ScrollBar from '../ui/scroll-area/ScrollBar.vue';

withDefaults(defineProps<{
  variant?: 'separate' | 'card';
  padded?: boolean;
}>(), {
  variant: 'separate',
  padded: true,
});

const activeTabIndex = ref(0);

const tabList = ref<{ $el: HTMLElement }>();
const indicatorStyle = ref<CSSProperties>();

function positionIndicator() {
  const active = tabList.value?.$el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
  if (active) {
    indicatorStyle.value = {
      transform: `translate(${active.offsetLeft}px, ${active.offsetTop}px)`,
      width: `${active.offsetWidth}px`,
      height: `${active.offsetHeight}px`,
    };
  }
}

useResizeObserver(() => tabList.value?.$el, positionIndicator);

const iconMap = new Map(Object.entries(useConfig().value.main.codeIcon));
function icon(props: any) {
  return props?.icon || iconMap.get(props?.filename?.toLowerCase()) || iconMap.get(props?.language);
}

function label(props: any) {
  return props?.label || props?.filename || props?.language;
}
</script>
