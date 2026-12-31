<template>
  <UiNavigationMenu>
    <UiNavigationMenuList class="gap-x-0.5">
      <UiNavigationMenuItem v-for="(item, i) in nav" :key="i">
        <template v-if="item.links">
          <UiNavigationMenuTrigger class="font-semibold bg-transparent">
            {{ item.title }}
          </UiNavigationMenuTrigger>
          <UiNavigationMenuContent>
            <ul class="w-[250px] p-2">
              <li v-for="link in item.links" :key="link.title">
                <NuxtLink
                  :to="link.to"
                  :target="link.target"
                  class="px-3 py-2 mb-1 hover:bg-muted rounded-md w-full block gap-2 transition-all"
                >
                  <div class="font-semibold">
                    {{ link.title }}
                  </div>
                  <div class="text-muted-foreground text-sm">
                    {{ link.description }}
                  </div>
                </NuxtLink>
              </li>
            </ul>
          </UiNavigationMenuContent>
        </template>
        <NuxtLink
          v-else
          :to="item.to"
          :target="item.target"
          class="docs-tab"
          :class="{ 'is-active': item.to === '/' ? !route.path.startsWith('/rest-api') : route.path.startsWith(item.to) }"
        >
          {{ item.title }}
        </NuxtLink>
      </UiNavigationMenuItem>
    </UiNavigationMenuList>
  </UiNavigationMenu>
</template>

<script setup lang="ts">
const route = useRoute();
const { nav } = useConfig().value.header;
</script>
