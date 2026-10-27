<script setup lang="ts">
import { computed } from "vue";
import { useData, type Header } from "vitepress";

interface TocItem {
  title: string;
  link: string;
  level: number;
}

const { page } = useData();

function flatten(headers: Header[]): TocItem[] {
  return headers.flatMap(({ title, link, level, children }) => [
    { title, link, level },
    ...flatten(children),
  ]);
}

const items = computed(() => flatten(page.value.headers));
const visible = computed(() => items.value.length >= 4);
</script>

<template>
  <details v-if="visible" class="article-toc-mobile">
    <summary>
      本文目录
      <span>{{ items.length }} 节</span>
    </summary>
    <nav aria-label="本文目录">
      <a
        v-for="item in items"
        :key="item.link"
        :href="item.link"
        :class="`level-${item.level}`"
        v-html="item.title"
      />
    </nav>
  </details>

  <aside v-if="visible" class="article-toc-desktop">
    <nav aria-label="本文目录">
      <p>Contents</p>
      <a
        v-for="item in items"
        :key="item.link"
        :href="item.link"
        :class="`level-${item.level}`"
        v-html="item.title"
      />
    </nav>
  </aside>
</template>
