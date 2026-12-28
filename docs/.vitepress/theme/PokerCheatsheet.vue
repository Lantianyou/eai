<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

type SectionId = "preflop" | "postflop" | "rules";

const isDark = ref(false);
const activeSection = ref<SectionId>("preflop");

const navItems: { id: SectionId; label: string }[] = [
  { id: "preflop", label: "一 · 翻前" },
  { id: "postflop", label: "二 · 翻后4档" },
  { id: "rules", label: "三 · 调整红线" },
];

function toggleDark() {
  isDark.value = !isDark.value;
  try {
    localStorage.setItem("poker_cheat_theme", isDark.value ? "dark" : "light");
  } catch {
    // ignore storage errors in restricted webviews
  }
}

function jumpTo(id: SectionId) {
  activeSection.value = id;
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleScroll() {
  const y = window.scrollY + 110;
  let current: SectionId = "preflop";
  for (const item of navItems) {
    const el = document.getElementById(item.id);
    if (el && el.offsetTop <= y) {
      current = item.id;
    }
  }
  activeSection.value = current;
}

onMounted(() => {
  try {
    const saved = localStorage.getItem("poker_cheat_theme");
    if (saved === "dark" || saved === "light") {
      isDark.value = saved === "dark";
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      isDark.value = true;
    }
  } catch {
    // ignore
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <div
    class="poker-sheet rounded-2xl border p-3.5 transition-colors sm:p-5"
    :class="
      isDark
        ? 'border-slate-800 bg-slate-950 text-slate-100'
        : 'border-slate-200 bg-slate-50/80 text-slate-900'
    "
  >
    <!-- Header -->
    <header class="mb-3 flex items-start justify-between gap-3">
      <div class="flex items-center gap-2.5">
        <span
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-800 to-emerald-600 text-lg text-white shadow-sm"
          aria-hidden="true"
        >
          ♠
        </span>
        <div>
          <h1 class="!mb-0 !text-[18px] !leading-tight !font-extrabold !tracking-tight">
            德州扑克 · 极简速查
          </h1>
          <p
            class="!mb-0 mt-0.5 !text-xs !leading-normal"
            :class="isDark ? '!text-slate-400' : '!text-slate-500'"
          >
            6人现金桌 · 策略零缩水 · 上桌前 30 秒扫完
          </p>
        </div>
      </div>

      <button
        type="button"
        class="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-xs font-semibold transition-colors"
        :class="
          isDark
            ? 'border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800'
            : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
        "
        @click="toggleDark"
      >
        {{ isDark ? "☀️ 日间" : "🌙 夜间" }}
      </button>
    </header>

    <!-- Sticky quick-jump bar -->
    <nav
      class="sticky top-2 z-20 mb-3 grid grid-cols-3 gap-1 rounded-xl border p-1 backdrop-blur-md"
      :class="
        isDark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white/90 shadow-xs'
      "
      aria-label="速查章节导航"
    >
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="cursor-pointer rounded-lg px-2 py-1.5 text-center text-xs font-bold transition-colors"
        :class="
          activeSection === item.id
            ? isDark
              ? 'bg-emerald-500/20 text-emerald-300'
              : 'bg-emerald-50 text-emerald-800'
            : isDark
              ? 'text-slate-300 hover:bg-slate-800'
              : 'text-slate-600 hover:bg-slate-100'
        "
        @click="jumpTo(item.id)"
      >
        {{ item.label }}
      </button>
    </nav>

    <!-- Notation strip -->
    <div
      class="mb-2.5 flex flex-wrap gap-x-3 gap-y-1 rounded-xl border px-3 py-2 text-xs"
      :class="
        isDark
          ? 'border-slate-800 bg-slate-900 text-slate-400'
          : 'border-slate-200 bg-white text-slate-500'
      "
    >
      <span
        ><strong :class="isDark ? '!text-slate-100' : '!text-slate-900'">大牌</strong> = 两张
        ≥10（A/K/Q/J/T）</span
      >
      <span><strong :class="isDark ? '!text-slate-100' : '!text-slate-900'">s</strong> = 同花</span>
      <span
        ><strong :class="isDark ? '!text-slate-100' : '!text-slate-900'">+</strong> = 向上更大</span
      >
      <span
        ><strong :class="isDark ? '!text-slate-100' : '!text-slate-900'">未列出全弃</strong></span
      >
    </div>

    <!-- Global rules -->
    <div
      class="mb-4 rounded-xl border border-l-4 px-3.5 py-2.5"
      :class="
        isDark
          ? 'border-emerald-500/30 border-l-emerald-400 bg-emerald-500/10'
          : 'border-emerald-200 border-l-emerald-600 bg-emerald-50'
      "
    >
      <div
        class="mb-1.5 text-xs font-extrabold tracking-wide"
        :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
      >
        上桌总规矩
      </div>
      <ul class="space-y-1 text-[13.5px] leading-relaxed">
        <li>
          · 除大盲外，翻前<span
            class="font-extrabold"
            :class="isDark ? 'text-red-300' : 'text-red-700'"
            >绝不平跟</span
          >。
        </li>
        <li>
          · 翻前开池
          <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
            >3bb</span
          >（前有平跟每人 +1bb）；翻后默认打
          <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
            >½~⅔ 池</span
          >。
        </li>
        <li>
          · 翻前平跟先动<span
            class="font-extrabold"
            :class="isDark ? 'text-amber-300' : 'text-amber-800'"
            >默认过牌</span
          >；多人池（≥3人）<span
            class="font-extrabold"
            :class="isDark ? 'text-red-300' : 'text-red-700'"
            >绝不诈唬</span
          >。
        </li>
      </ul>
    </div>

    <!-- Section 1: Preflop -->
    <section id="preflop" class="mb-5 scroll-mt-16">
      <div class="mb-2 flex items-center justify-between px-0.5">
        <div class="flex items-center gap-2">
          <span
            class="inline-flex h-5 w-5 items-center justify-center rounded-md text-xs font-extrabold"
            :class="isDark ? 'bg-slate-100 text-slate-950' : 'bg-slate-900 text-white'"
            >1</span
          >
          <h2 class="!m-0 !text-[15.5px] !font-extrabold">翻前决策</h2>
        </div>
        <span class="text-[11.5px]" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
          >按当前局面直接看对应卡</span
        >
      </div>

      <div class="space-y-2.5">
        <!-- Card 1 -->
        <div
          class="rounded-xl border p-3"
          :class="isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white shadow-xs'"
        >
          <div
            class="mb-2 flex items-baseline justify-between gap-2 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span class="text-sm font-extrabold">① 前面全弃 → 开池加到 3bb</span>
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >只分前 / 后两档</span
            >
          </div>

          <div
            class="mb-2 rounded-lg border p-2.5"
            :class="isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'"
          >
            <div class="mb-1 flex items-baseline justify-between gap-2">
              <span class="text-[13px] font-extrabold">前位开池</span>
              <span class="text-[11.5px]" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
                >枪口 / 中位（后有 4~5 人）</span
              >
            </div>
            <div class="text-[13.5px] leading-relaxed">
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >66+</span
              >
              ·
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >同花 A</span
              >
              ·
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >同花大牌</span
              >
              · 不同花只留
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >AJ+、KQ</span
              >
            </div>
          </div>

          <div
            class="rounded-lg border p-2.5"
            :class="isDark ? 'border-slate-800 bg-slate-950/60' : 'border-slate-200 bg-slate-50'"
          >
            <div class="mb-1 flex items-baseline justify-between gap-2">
              <span class="text-[13px] font-extrabold">后位开池</span>
              <span class="text-[11.5px]" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
                >CO / 按钮 / 小盲（后有 1~3 人）</span
              >
            </div>
            <div class="text-[13.5px] leading-relaxed">
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >全对子（22+）</span
              >
              ·
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >同花 A / K</span
              >
              ·
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >全部大牌</span
              >
              ·
              <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                >同花连张（54s+）</span
              >
            </div>
            <div class="mt-1 text-xs" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
              可选：按钮 / 小盲可多玩任意 A
            </div>
          </div>
        </div>

        <!-- Card 2 -->
        <div
          class="rounded-xl border p-3"
          :class="isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white shadow-xs'"
        >
          <div
            class="mb-2 flex items-baseline justify-between gap-2 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span class="text-sm font-extrabold">② 前面已经有人加注</span>
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >其余除大盲全弃</span
            >
          </div>

          <div
            class="divide-y divide-dashed text-[13.5px]"
            :class="isDark ? 'divide-slate-800' : 'divide-slate-200'"
          >
            <div class="flex items-start gap-2 pb-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                "
                >3-bet · 3倍</span
              >
              <div class="min-w-0 flex-1">
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">TT+</code>
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">AQ+</code>
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">KQs</code>
                → 加到对手的 <b>3 倍</b>。
              </div>
            </div>

            <div class="flex items-start gap-2 py-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                    : 'border-blue-200 bg-blue-50 text-blue-800'
                "
                >大盲平跟</span
              >
              <div class="min-w-0 flex-1">
                用「<b>后位开池牌</b>」跟注。
                <div class="text-xs" :class="isDark ? 'text-slate-400' : 'text-slate-500'">
                  对手开 ≥4bb 大注时，收紧到「前位开池牌」。
                </div>
              </div>
            </div>

            <div class="flex items-start gap-2 pt-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-red-500/30 bg-red-500/15 text-red-300'
                    : 'border-red-200 bg-red-50 text-red-700'
                "
                >其他位置</span
              >
              <div class="min-w-0 flex-1">
                不是 3-bet 牌就<span
                  class="font-extrabold"
                  :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >直接弃</span
                >。
              </div>
            </div>
          </div>
        </div>

        <!-- Card 3 -->
        <div
          class="rounded-xl border p-3"
          :class="isDark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white shadow-xs'"
        >
          <div
            class="mb-2 flex items-baseline justify-between gap-2 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span class="text-sm font-extrabold">③ 你开池后被再加（遇 3-bet）</span>
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >按牌力一刀切</span
            >
          </div>

          <div
            class="divide-y divide-dashed text-[13.5px]"
            :class="isDark ? 'divide-slate-800' : 'divide-slate-200'"
          >
            <div class="flex items-start gap-2 pb-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                "
                >4-bet · 2.5倍</span
              >
              <div class="min-w-0 flex-1">
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">QQ+</code>
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">AK</code>
                → 加到对手的 <b>2.5 倍</b>。
              </div>
            </div>

            <div class="flex items-start gap-2 py-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                    : 'border-blue-200 bg-blue-50 text-blue-800'
                "
                >平跟看牌</span
              >
              <div class="min-w-0 flex-1">
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">TT–JJ</code>
                <code class="poker-code" :class="isDark ? 'poker-code-dark' : ''">AQ</code>
                + <b>同花大牌</b>。
              </div>
            </div>

            <div class="flex items-start gap-2 pt-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-red-500/30 bg-red-500/15 text-red-300'
                    : 'border-red-200 bg-red-50 text-red-700'
                "
                >其余 / 4-bet</span
              >
              <div class="min-w-0 flex-1">
                其余<span class="font-extrabold" :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >全弃</span
                >。遇对方再 4-bet 或全下，<b>只留 AA / KK 接招</b>。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Postflop -->
    <section id="postflop" class="mb-5 scroll-mt-16">
      <div class="mb-2 flex items-center justify-between px-0.5">
        <div class="flex items-center gap-2">
          <span
            class="inline-flex h-5 w-5 items-center justify-center rounded-md text-xs font-extrabold"
            :class="isDark ? 'bg-slate-100 text-slate-950' : 'bg-slate-900 text-white'"
            >2</span
          >
          <h2 class="!m-0 !text-[15.5px] !font-extrabold">翻后：手牌分 4 档（攻防合一）</h2>
        </div>
        <span class="text-[11.5px]" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
          >不背牌面</span
        >
      </div>

      <div class="space-y-2.5">
        <!-- Tier 1 -->
        <div
          class="rounded-xl border border-l-4 p-3"
          :class="
            isDark
              ? 'border-slate-800 border-l-emerald-400 bg-slate-900'
              : 'border-slate-200 border-l-emerald-600 bg-white shadow-xs'
          "
        >
          <div
            class="mb-2 flex flex-wrap items-baseline justify-between gap-1 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span
              class="text-sm font-extrabold"
              :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
              >🟢 强牌 · 打价值</span
            >
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >顶对配 A/K/Q · 超对 · 两对 · 三条+</span
            >
          </div>
          <div class="space-y-1.5 text-[13.5px] leading-relaxed">
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                "
                >主动</span
              >
              <div>
                牌面安全连打 <b>2~3 街</b>（<span
                  class="font-extrabold"
                  :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                  >½~⅔ 池</span
                >）；河牌先问「更差的牌会跟吗？」，拿不准就免费过牌。
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                    : 'border-blue-200 bg-blue-50 text-blue-800'
                "
                >挨打</span
              >
              <div>
                顶对<span class="font-extrabold" :class="isDark ? 'text-blue-300' : 'text-blue-700'"
                  >跟注</span
                >，两对+翻牌可直接<span
                  class="font-extrabold"
                  :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                  >加注</span
                >；转河遇加注或重注只留<b>两对+</b>（遇小注的好顶对可跟），<span
                  class="font-extrabold"
                  :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >普通一对果断弃</span
                >。
              </div>
            </div>
          </div>
        </div>

        <!-- Tier 2 -->
        <div
          class="rounded-xl border border-l-4 p-3"
          :class="
            isDark
              ? 'border-slate-800 border-l-amber-400 bg-slate-900'
              : 'border-slate-200 border-l-amber-500 bg-white shadow-xs'
          "
        >
          <div
            class="mb-2 flex flex-wrap items-baseline justify-between gap-1 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span
              class="text-sm font-extrabold"
              :class="isDark ? 'text-amber-300' : 'text-amber-800'"
              >🟡 中牌 · 控池摊牌</span
            >
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >弱顶对 · 中对 · 底对</span
            >
          </div>
          <div class="space-y-1.5 text-[13.5px] leading-relaxed">
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-amber-500/30 bg-amber-500/15 text-amber-300'
                    : 'border-amber-200 bg-amber-50 text-amber-800'
                "
                >主动</span
              >
              <div>
                尽量<span
                  class="font-extrabold"
                  :class="isDark ? 'text-amber-300' : 'text-amber-800'"
                  >过牌</span
                >把底池做小，低成本看摊牌。
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-red-500/30 bg-red-500/15 text-red-300'
                    : 'border-red-200 bg-red-50 text-red-700'
                "
                >挨打</span
              >
              <div>
                翻牌可<span
                  class="font-extrabold"
                  :class="isDark ? 'text-blue-300' : 'text-blue-700'"
                  >跟 1 枪</span
                >，<b>转牌继续挨打直接</b
                ><span class="font-extrabold" :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >弃</span
                >。
              </div>
            </div>
          </div>
        </div>

        <!-- Tier 3 -->
        <div
          class="rounded-xl border border-l-4 p-3"
          :class="
            isDark
              ? 'border-slate-800 border-l-blue-400 bg-slate-900'
              : 'border-slate-200 border-l-blue-600 bg-white shadow-xs'
          "
        >
          <div
            class="mb-2 flex flex-wrap items-baseline justify-between gap-1 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span class="text-sm font-extrabold" :class="isDark ? 'text-blue-300' : 'text-blue-800'"
              >🔵 强听牌 · 按赔率打</span
            >
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >同花（4张同花） · 两头顺</span
            >
          </div>
          <div class="space-y-1.5 text-[13.5px] leading-relaxed">
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                "
                >主动</span
              >
              <div>
                单挑有进攻权，翻牌打
                <span
                  class="font-extrabold"
                  :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
                  >半池</span
                >
                半诈唬；被跟后转牌没中就<span
                  class="font-extrabold"
                  :class="isDark ? 'text-amber-300' : 'text-amber-800'"
                  >过牌</span
                >看免费牌。
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-blue-500/30 bg-blue-500/15 text-blue-300'
                    : 'border-blue-200 bg-blue-50 text-blue-800'
                "
                >挨打</span
              >
              <div>
                对手打
                <span class="font-extrabold" :class="isDark ? 'text-blue-300' : 'text-blue-700'"
                  >≤ 半池跟</span
                >，<span class="font-extrabold" :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >&gt; 半池弃</span
                >。<span class="text-xs" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
                  >（小同花小心撞大花）</span
                >
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                "
                >双听</span
              >
              <div>
                <b>花 + 顺双听</b>命中率极高，<b>大注也</b
                ><span class="font-extrabold" :class="isDark ? 'text-blue-300' : 'text-blue-700'"
                  >跟</span
                >（翻牌甚至可加注全下）。
              </div>
            </div>
          </div>
        </div>

        <!-- Tier 4 -->
        <div
          class="rounded-xl border border-l-4 p-3"
          :class="
            isDark
              ? 'border-slate-800 border-l-slate-500 bg-slate-900'
              : 'border-slate-200 border-l-slate-400 bg-white shadow-xs'
          "
        >
          <div
            class="mb-2 flex flex-wrap items-baseline justify-between gap-1 border-b pb-1.5"
            :class="isDark ? 'border-slate-800' : 'border-slate-100'"
          >
            <span class="text-sm font-extrabold">⚪ 空气 / 弱听 · 直接放弃</span>
            <span
              class="text-xs font-semibold"
              :class="isDark ? 'text-slate-400' : 'text-slate-500'"
              >没中对子 · 卡顺</span
            >
          </div>
          <div class="space-y-1.5 text-[13.5px] leading-relaxed">
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-slate-300'
                    : 'border-slate-200 bg-slate-100 text-slate-700'
                "
                >主动</span
              >
              <div>
                直接<span
                  class="font-extrabold"
                  :class="isDark ? 'text-amber-300' : 'text-amber-800'"
                  >过牌放弃</span
                >。仅单挑你翻前加注且翻牌出 <b>A / K 高牌</b> 时，可小偷 1 枪，被跟放弃。
              </div>
            </div>
            <div class="flex items-start gap-2">
              <span
                class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
                :class="
                  isDark
                    ? 'border-red-500/30 bg-red-500/15 text-red-300'
                    : 'border-red-200 bg-red-50 text-red-700'
                "
                >挨打</span
              >
              <div>
                卡顺与空气一律<span
                  class="font-extrabold"
                  :class="isDark ? 'text-red-300' : 'text-red-700'"
                  >直接弃</span
                >。
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 3: Adjustments & Redlines -->
    <section id="rules" class="mb-4 scroll-mt-16">
      <div class="mb-2 flex items-center justify-between px-0.5">
        <div class="flex items-center gap-2">
          <span
            class="inline-flex h-5 w-5 items-center justify-center rounded-md text-xs font-extrabold"
            :class="isDark ? 'bg-slate-100 text-slate-950' : 'bg-slate-900 text-white'"
            >3</span
          >
          <h2 class="!m-0 !text-[15.5px] !font-extrabold">实战调整与红线</h2>
        </div>
        <span class="text-[11.5px]" :class="isDark ? 'text-slate-400' : 'text-slate-500'"
          >看不清对手就按默认打</span
        >
      </div>

      <div
        class="divide-y divide-dashed rounded-xl border p-3 text-[13.5px] leading-relaxed"
        :class="
          isDark
            ? 'divide-slate-800 border-slate-800 bg-slate-900'
            : 'divide-slate-200 border-slate-200 bg-white shadow-xs'
        "
      >
        <div class="flex items-start gap-2 pb-2">
          <span
            class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
            :class="
              isDark
                ? 'border-amber-500/30 bg-amber-500/15 text-amber-300'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            "
            >危险降级</span
          >
          <div>
            公牌凑出 <b>3 张同花</b>、<b>4 张连顺</b> 或发出更大的 <b>A / K</b> →
            手里单对立刻降为「<b>中牌</b>」（停止进攻，改过牌）。
          </div>
        </div>

        <div class="flex items-start gap-2 py-2">
          <span
            class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
            :class="
              isDark
                ? 'border-slate-700 bg-slate-800 text-slate-300'
                : 'border-slate-200 bg-slate-100 text-slate-700'
            "
            >河牌心态</span
          >
          <div>
            新手<b>河牌基本不诈唬</b>；已投筹码不算沉没成本，绝不因“前面跟了”就硬跟到底，拿不准就弃。
          </div>
        </div>

        <div class="flex items-start gap-2 py-2">
          <span
            class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
            :class="
              isDark
                ? 'border-amber-500/30 bg-amber-500/15 text-amber-300'
                : 'border-amber-200 bg-amber-50 text-amber-800'
            "
            >爱跟松人</span
          >
          <div>
            <b>彻底零诈唬！</b>拿到顶对及以上大胆打
            <span class="font-extrabold" :class="isDark ? 'text-emerald-300' : 'text-emerald-800'"
              >⅔~满池</span
            >
            多收钱。
          </div>
        </div>

        <div class="flex items-start gap-2 pt-2">
          <span
            class="mt-0.5 shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-extrabold"
            :class="
              isDark
                ? 'border-red-500/30 bg-red-500/15 text-red-300'
                : 'border-red-200 bg-red-50 text-red-700'
            "
            >少入紧人</span
          >
          <div>
            <b>彻底零抓诈！</b>他一旦连打重注或加注，<span
              class="font-extrabold"
              :class="isDark ? 'text-red-300' : 'text-red-700'"
              >单对直接秒弃</span
            >。
          </div>
        </div>
      </div>
    </section>

    <!-- Companion link -->
    <div
      class="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
      :class="isDark ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'"
    >
      <span>低级别赢钱靠「大牌多拿价值 + 不乱付钱」</span>
      <a
        href="/poker-explained"
        class="font-semibold underline underline-offset-4"
        :class="
          isDark
            ? 'text-emerald-300 hover:text-emerald-200'
            : 'text-emerald-800 hover:text-emerald-950'
        "
      >
        量化评估与代码解析 →
      </a>
    </div>
  </div>
</template>

<style scoped>
.poker-code {
  display: inline-block;
  margin-right: 4px;
  padding: 0 5px;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  background: #f1f5f9;
  color: #0f172a;
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1.45;
}

.poker-code-dark {
  border-color: #334155;
  background: #1e293b;
  color: #f1f5f9;
}
</style>
