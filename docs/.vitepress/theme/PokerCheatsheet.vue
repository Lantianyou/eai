<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

type SectionId = "preflop" | "postflop" | "rules";

const activeSection = ref<SectionId>("preflop");

const navItems: { id: SectionId; index: string; label: string }[] = [
  { id: "preflop", index: "01", label: "翻前" },
  { id: "postflop", index: "02", label: "翻后四档" },
  { id: "rules", index: "03", label: "调整红线" },
];

function jumpTo(id: SectionId) {
  activeSection.value = id;
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function handleScroll() {
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 12;
  if (nearBottom) {
    activeSection.value = navItems[navItems.length - 1].id;
    return;
  }

  let current: SectionId = navItems[0].id;
  for (const item of navItems) {
    const el = document.getElementById(item.id);
    if (el && el.getBoundingClientRect().top <= 88) {
      current = item.id;
    }
  }
  activeSection.value = current;
}

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <article class="poker-sheet">
    <!-- Header -->
    <header class="sheet-header">
      <div class="sheet-kicker">6-MAX CASH · 100BB</div>
      <h1 class="sheet-title">德州扑克 · 极简速查</h1>
      <p class="sheet-subtitle">6 人现金桌 · 策略零缩水 · 上桌前 30 秒扫完</p>
    </header>

    <!-- Sticky section nav (top: 0 with opaque backdrop so scrolled text never leaks above) -->
    <nav class="sheet-nav" aria-label="速查章节导航">
      <button
        v-for="item in navItems"
        :key="item.id"
        type="button"
        class="sheet-nav-btn"
        :class="{ 'is-active': activeSection === item.id }"
        @click="jumpTo(item.id)"
      >
        <span class="sheet-nav-num" aria-hidden="true">{{ item.index }}</span>
        <span>{{ item.label }}</span>
      </button>
    </nav>

    <!-- Notation legend -->
    <dl class="legend">
      <div class="legend-item">
        <dt>大牌</dt>
        <dd>两张 ≥10（A/K/Q/J/T）</dd>
      </div>
      <div class="legend-item">
        <dt>s</dt>
        <dd>同花</dd>
      </div>
      <div class="legend-item">
        <dt>+</dt>
        <dd>向上更大</dd>
      </div>
      <div class="legend-item legend-emphasis">
        <dt>未列出全弃</dt>
      </div>
    </dl>

    <!-- Global rules -->
    <aside class="global-rules" aria-label="上桌总规矩">
      <div class="global-rules-title">上桌总规矩</div>
      <ul class="global-rules-list">
        <li>除大盲外，翻前<strong class="tone-fold">绝不平跟</strong>。</li>
        <li>
          翻前开池 <strong class="tone-raise">3bb</strong>（前有平跟每人 +1bb）；翻后默认打
          <strong class="tone-raise">½~⅔ 池</strong>。
        </li>
        <li>
          翻前平跟先动<strong class="tone-check">默认过牌</strong>；多人池（≥3 人）<strong
            class="tone-fold"
            >绝不诈唬</strong
          >。
        </li>
      </ul>
    </aside>

    <!-- Section 01: Preflop -->
    <section id="preflop" class="sheet-section">
      <div class="section-head">
        <div class="section-head-main">
          <span class="section-num" aria-hidden="true">01</span>
          <h2>翻前决策</h2>
        </div>
        <span class="section-hint">按当前局面直接查</span>
      </div>

      <!-- 1. Open raise -->
      <div class="block">
        <div class="block-head">
          <h3>① 前面全弃 → 开池加到 3bb</h3>
          <span class="block-meta">只分前 / 后两档</span>
        </div>

        <div class="range-group">
          <div class="range-row">
            <div class="range-label">
              <span class="range-name">前位开池</span>
              <span class="range-pos">枪口 / 中位 · 后有 4~5 人</span>
            </div>
            <div class="range-hands">
              <strong class="tone-raise">66+</strong>
              <span class="sep">·</span>
              <strong class="tone-raise">同花 A</strong>
              <span class="sep">·</span>
              <strong class="tone-raise">同花大牌</strong>
              <span class="sep">·</span>
              不同花只留 <strong class="tone-raise">AJ+、KQ</strong>
            </div>
          </div>

          <div class="range-row">
            <div class="range-label">
              <span class="range-name">后位开池</span>
              <span class="range-pos">CO / 按钮 / 小盲 · 后有 1~3 人</span>
            </div>
            <div class="range-hands">
              <strong class="tone-raise">全对子（22+）</strong>
              <span class="sep">·</span>
              <strong class="tone-raise">同花 A / K</strong>
              <span class="sep">·</span>
              <strong class="tone-raise">全部大牌</strong>
              <span class="sep">·</span>
              <strong class="tone-raise">同花连张（54s+）</strong>
              <p class="range-note">可选：按钮 / 小盲可多玩任意 A</p>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Facing an open -->
      <div class="block">
        <div class="block-head">
          <h3>② 前面已经有人加注</h3>
          <span class="block-meta">其余除大盲全弃</span>
        </div>

        <div class="kv-list">
          <div class="kv-row">
            <span class="kv-key key-raise">3-bet · 3倍</span>
            <div class="kv-val">
              <span class="hand-group">
                <code class="hand">TT+</code>
                <code class="hand">AQ+</code>
                <code class="hand">KQs</code>
              </span>
              → 加到对手的 <strong>3 倍</strong>。
            </div>
          </div>

          <div class="kv-row">
            <span class="kv-key key-call">大盲平跟</span>
            <div class="kv-val">
              用「<strong>后位开池牌</strong>」跟注。
              <span class="sub-note">对手开 ≥4bb 大注时，收紧到「前位开池牌」。</span>
            </div>
          </div>

          <div class="kv-row">
            <span class="kv-key key-fold">其他位置</span>
            <div class="kv-val">不是 3-bet 牌就<strong class="tone-fold">直接弃</strong>。</div>
          </div>
        </div>
      </div>

      <!-- 3. Facing a 3-bet -->
      <div class="block">
        <div class="block-head">
          <h3>③ 你开池后被再加（遇 3-bet）</h3>
          <span class="block-meta">按牌力一刀切</span>
        </div>

        <div class="kv-list">
          <div class="kv-row">
            <span class="kv-key key-raise">4-bet · 2.5倍</span>
            <div class="kv-val">
              <span class="hand-group">
                <code class="hand">QQ+</code>
                <code class="hand">AK</code>
              </span>
              → 加到对手的 <strong>2.5 倍</strong>。
            </div>
          </div>

          <div class="kv-row">
            <span class="kv-key key-call">平跟看牌</span>
            <div class="kv-val">
              <span class="hand-group">
                <code class="hand">TT–JJ</code>
                <code class="hand">AQ</code>
              </span>
              + <strong>同花大牌</strong>。
            </div>
          </div>

          <div class="kv-row">
            <span class="kv-key key-fold">其余 / 4-bet</span>
            <div class="kv-val">
              其余<strong class="tone-fold">全弃</strong>。遇对方再 4-bet 或全下，<strong
                >只留 AA / KK 接招</strong
              >。
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 02: Postflop -->
    <section id="postflop" class="sheet-section">
      <div class="section-head">
        <div class="section-head-main">
          <span class="section-num" aria-hidden="true">02</span>
          <h2>翻后：手牌分 4 档（攻防合一）</h2>
        </div>
        <span class="section-hint">不背牌面</span>
      </div>

      <!-- Tier 1 -->
      <div class="block tier">
        <div class="block-head">
          <h3 class="tier-title">
            <span class="tier-dot dot-strong" aria-hidden="true"></span>
            强牌 · 打价值
          </h3>
          <span class="block-meta">顶对配 A/K/Q · 超对 · 两对 · 三条+</span>
        </div>
        <div class="act-list">
          <div class="act-row">
            <span class="act-tag">主动</span>
            <div>
              牌面安全连打 <strong>2~3 街</strong>（<strong class="tone-raise">½~⅔ 池</strong
              >）；河牌先问「更差的牌会跟吗？」，拿不准就免费过牌。
            </div>
          </div>
          <div class="act-row">
            <span class="act-tag">挨打</span>
            <div>
              顶对<strong class="tone-call">跟注</strong>，两对+翻牌可直接<strong class="tone-raise"
                >加注</strong
              >；转河遇加注或重注只留<strong>两对+</strong>（遇小注的好顶对可跟），<strong
                class="tone-fold"
                >普通一对果断弃</strong
              >。
            </div>
          </div>
        </div>
      </div>

      <!-- Tier 2 -->
      <div class="block tier">
        <div class="block-head">
          <h3 class="tier-title">
            <span class="tier-dot dot-medium" aria-hidden="true"></span>
            中牌 · 控池摊牌
          </h3>
          <span class="block-meta">弱顶对 · 中对 · 底对</span>
        </div>
        <div class="act-list">
          <div class="act-row">
            <span class="act-tag">主动</span>
            <div>尽量<strong class="tone-check">过牌</strong>把底池做小，低成本看摊牌。</div>
          </div>
          <div class="act-row">
            <span class="act-tag">挨打</span>
            <div>
              翻牌可<strong class="tone-call">跟 1 枪</strong>，<strong>转牌继续挨打直接</strong
              ><strong class="tone-fold">弃</strong>。
            </div>
          </div>
        </div>
      </div>

      <!-- Tier 3 -->
      <div class="block tier">
        <div class="block-head">
          <h3 class="tier-title">
            <span class="tier-dot dot-draw" aria-hidden="true"></span>
            强听牌 · 按赔率打
          </h3>
          <span class="block-meta">同花（4 张同花）· 两头顺</span>
        </div>
        <div class="act-list">
          <div class="act-row">
            <span class="act-tag">主动</span>
            <div>
              单挑有进攻权，翻牌打
              <strong class="tone-raise">半池</strong> 半诈唬；被跟后转牌没中就<strong
                class="tone-check"
                >过牌</strong
              >看免费牌。
            </div>
          </div>
          <div class="act-row">
            <span class="act-tag">挨打</span>
            <div>
              对手打 <strong class="tone-call">≤ 半池跟</strong>，<strong class="tone-fold"
                >&gt; 半池弃</strong
              >。<span class="inline-note">（小同花小心撞大花）</span>
            </div>
          </div>
          <div class="act-row">
            <span class="act-tag">双听</span>
            <div>
              <strong>花 + 顺双听</strong>命中率极高，<strong>大注也</strong
              ><strong class="tone-call">跟</strong>（翻牌甚至可加注全下）。
            </div>
          </div>
        </div>
      </div>

      <!-- Tier 4 -->
      <div class="block tier">
        <div class="block-head">
          <h3 class="tier-title">
            <span class="tier-dot dot-air" aria-hidden="true"></span>
            空气 / 弱听 · 直接放弃
          </h3>
          <span class="block-meta">没中对子 · 卡顺</span>
        </div>
        <div class="act-list">
          <div class="act-row">
            <span class="act-tag">主动</span>
            <div>
              直接<strong class="tone-check">过牌放弃</strong>。仅单挑你翻前加注且翻牌出
              <strong>A / K 高牌</strong> 时，可小偷 1 枪，被跟放弃。
            </div>
          </div>
          <div class="act-row">
            <span class="act-tag">挨打</span>
            <div>卡顺与空气一律<strong class="tone-fold">直接弃</strong>。</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 03: Adjustments & Redlines -->
    <section id="rules" class="sheet-section">
      <div class="section-head">
        <div class="section-head-main">
          <span class="section-num" aria-hidden="true">03</span>
          <h2>实战调整与红线</h2>
        </div>
        <span class="section-hint">看不清对手就按默认打</span>
      </div>

      <div class="rule-list">
        <div class="rule-row">
          <span class="rule-key">危险降级</span>
          <div class="rule-val">
            公牌凑出 <strong>3 张同花</strong>、<strong>4 张连顺</strong> 或发出更大的
            <strong>A / K</strong> → 手里单对立刻降为「<strong>中牌</strong>」（停止进攻，改过牌）。
          </div>
        </div>

        <div class="rule-row">
          <span class="rule-key">河牌心态</span>
          <div class="rule-val">
            新手<strong>河牌基本不诈唬</strong>；已投筹码不算沉没成本，绝不因“前面跟了”就硬跟到底，拿不准就弃。
          </div>
        </div>

        <div class="rule-row">
          <span class="rule-key">爱跟松人</span>
          <div class="rule-val">
            <strong>彻底零诈唬！</strong>拿到顶对及以上大胆打
            <strong class="tone-raise">⅔~满池</strong> 多收钱。
          </div>
        </div>

        <div class="rule-row">
          <span class="rule-key">少入紧人</span>
          <div class="rule-val">
            <strong>彻底零抓诈！</strong>他一旦连打重注或加注，<strong class="tone-fold"
              >单对直接秒弃</strong
            >。
          </div>
        </div>
      </div>
    </section>

    <!-- Footer takeaway & companion link -->
    <footer class="sheet-footer">
      <span class="sheet-takeaway">低级别赢钱靠「大牌多拿价值 + 不乱付钱」</span>
      <a href="/poker-explained" class="sheet-link">量化评估与代码解析 →</a>
    </footer>
  </article>
</template>

<style scoped>
.poker-sheet {
  color: var(--color-body, #333333);
  font-size: 14.5px;
  line-height: 1.7;
}

.poker-sheet strong {
  color: var(--color-ink, #111111);
  font-weight: 600;
}

/* Semantic ink tones — restrained, high contrast on white */
.poker-sheet .tone-raise {
  color: #166534;
}

.poker-sheet .tone-call {
  color: #1d4ed8;
}

.poker-sheet .tone-check {
  color: #92400e;
}

.poker-sheet .tone-fold {
  color: #b91c1c;
}

/* Header */
.sheet-header {
  margin-bottom: 16px;
}

.sheet-kicker {
  margin-bottom: 6px;
  color: var(--color-faint, #a3a3a3);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  line-height: 1.2;
}

.sheet-title {
  margin: 0 0 6px;
  color: var(--color-ink, #111111);
  font-size: clamp(22px, 5vw, 26px);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.sheet-subtitle {
  margin: 0;
  color: var(--color-muted, #737373);
  font-size: 13px;
  line-height: 1.5;
}

/* Sticky nav: full-width opaque mask anchored at top: 0 so scrolled content never leaks above */
.sheet-nav {
  position: sticky;
  top: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 0 -4px 18px;
  padding: 6px 4px 0;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-hairline, #e7e7e7);
}

.sheet-nav-btn {
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: 5px;
  padding: 9px 4px 10px;
  border: 0;
  border-bottom: 1.5px solid transparent;
  margin-bottom: -1px;
  background: transparent;
  color: var(--color-muted, #737373);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  white-space: nowrap;
  transition:
    color 160ms ease,
    border-color 160ms ease;
}

.sheet-nav-btn:hover {
  color: var(--color-ink, #111111);
}

.sheet-nav-btn.is-active {
  border-bottom-color: var(--color-ink, #111111);
  color: var(--color-ink, #111111);
  font-weight: 600;
}

.sheet-nav-num {
  color: var(--color-faint, #a3a3a3);
  font-family: var(--font-mono);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
}

.sheet-nav-btn.is-active .sheet-nav-num {
  color: var(--color-muted, #737373);
}

/* Legend strip */
.legend {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 16px;
  row-gap: 6px;
  margin: 0 0 18px;
  padding: 10px 12px;
  background: #fafafa;
  border-top: 1px solid var(--color-hairline, #e7e7e7);
  border-bottom: 1px solid var(--color-hairline, #e7e7e7);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-muted, #737373);
}

.legend-item {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
}

.legend dt {
  color: var(--color-ink, #111111);
  font-weight: 600;
}

.legend dd {
  margin: 0;
}

.legend dd::before {
  content: "= ";
  color: var(--color-faint, #a3a3a3);
}

.legend-emphasis dt {
  color: var(--color-muted, #737373);
  font-weight: 500;
}

/* Global rules callout */
.global-rules {
  margin: 0 0 32px;
  padding: 2px 0 2px 14px;
  border-left: 2px solid var(--color-ink, #111111);
}

.global-rules-title {
  margin-bottom: 6px;
  color: var(--color-ink, #111111);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.global-rules-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.global-rules-list li {
  position: relative;
  padding-left: 12px;
  margin: 4px 0;
  font-size: 14px;
  line-height: 1.65;
}

.global-rules-list li::before {
  content: "·";
  position: absolute;
  left: 0;
  color: var(--color-faint, #a3a3a3);
  font-weight: 700;
}

/* Sections */
.sheet-section {
  margin-bottom: 36px;
  scroll-margin-top: 52px;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-ink, #111111);
}

.section-head-main {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.section-num {
  color: var(--color-faint, #a3a3a3);
  font-family: var(--font-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  flex-shrink: 0;
}

.section-head h2 {
  margin: 0;
  color: var(--color-ink, #111111);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  line-height: 1.35;
}

.section-hint {
  color: var(--color-muted, #737373);
  font-size: 11.5px;
  white-space: nowrap;
  flex-shrink: 0;
}

/* Blocks within a section */
.block {
  padding: 18px 0;
  border-bottom: 1px solid var(--color-hairline, #e7e7e7);
}

.block-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  column-gap: 12px;
  row-gap: 2px;
  margin-bottom: 12px;
}

.block-head h3 {
  margin: 0;
  color: var(--color-ink, #111111);
  font-size: 14.5px;
  font-weight: 600;
  line-height: 1.45;
}

.block-meta {
  color: var(--color-muted, #737373);
  font-size: 12px;
  line-height: 1.4;
}

/* Preflop open-raise range rows */
.range-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.range-row {
  padding: 11px 12px;
  background: #fafafa;
  border: 1px solid var(--color-hairline, #e7e7e7);
  border-radius: 4px;
}

.range-label {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  column-gap: 8px;
  row-gap: 2px;
  margin-bottom: 5px;
}

.range-name {
  color: var(--color-ink, #111111);
  font-size: 13px;
  font-weight: 600;
}

.range-pos {
  color: var(--color-muted, #737373);
  font-size: 11.5px;
}

.range-hands {
  font-size: 14px;
  line-height: 1.65;
}

.sep {
  margin: 0 4px;
  color: var(--color-faint, #a3a3a3);
}

.range-note {
  margin: 4px 0 0;
  color: var(--color-muted, #737373);
  font-size: 12px;
  line-height: 1.5;
}

/* Key-value action rows (Preflop facing open / 3-bet) */
.kv-list {
  display: flex;
  flex-direction: column;
}

.kv-row {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  align-items: baseline;
  column-gap: 12px;
  padding: 9px 0;
  border-top: 1px dashed var(--color-hairline, #e7e7e7);
}

.kv-row:first-child {
  border-top: 0;
  padding-top: 2px;
}

.kv-row:last-child {
  padding-bottom: 0;
}

.kv-key {
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
}

.key-raise {
  color: #166534;
}

.key-call {
  color: #1d4ed8;
}

.key-fold {
  color: #b91c1c;
}

.kv-val {
  min-width: 0;
  font-size: 14px;
  line-height: 1.65;
}

.sub-note {
  display: block;
  margin-top: 2px;
  color: var(--color-muted, #737373);
  font-size: 12.5px;
  line-height: 1.55;
}

/* Hand notation chips */
.hand-group {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px;
  margin-right: 4px;
}

.hand {
  display: inline-block;
  padding: 0 5px;
  border: 1px solid #e0e0e0;
  border-radius: 3px;
  background: #f5f5f5;
  color: var(--color-ink, #111111);
  font-family: var(--font-mono);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}

/* Postflop 4 tiers */
.tier-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.tier-dot {
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
}

.dot-strong {
  background: #166534;
}

.dot-medium {
  background: #b45309;
}

.dot-draw {
  background: #1d4ed8;
}

.dot-air {
  background: #a3a3a3;
}

.act-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.act-row {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  align-items: baseline;
  column-gap: 10px;
  font-size: 14px;
  line-height: 1.65;
}

.act-tag {
  display: inline-block;
  text-align: center;
  padding: 1px 0;
  border: 1px solid var(--color-hairline, #e7e7e7);
  border-radius: 3px;
  background: #fafafa;
  color: var(--color-muted, #737373);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.55;
}

.inline-note {
  color: var(--color-muted, #737373);
  font-size: 12.5px;
}

/* Section 03: Redlines */
.rule-list {
  display: flex;
  flex-direction: column;
}

.rule-row {
  display: grid;
  grid-template-columns: 68px minmax(0, 1fr);
  align-items: baseline;
  column-gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-hairline, #e7e7e7);
}

.rule-key {
  color: var(--color-ink, #111111);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
  white-space: nowrap;
}

.rule-val {
  min-width: 0;
  font-size: 14px;
  line-height: 1.65;
}

/* Footer companion link */
.sheet-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 16px;
  padding-top: 4px;
  font-size: 12.5px;
  color: var(--color-muted, #737373);
}

.sheet-link {
  color: var(--color-ink, #111111);
  font-weight: 500;
  text-decoration-line: underline;
  text-decoration-color: var(--color-faint, #a3a3a3);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.25em;
  transition: text-decoration-color 180ms ease;
}

.sheet-link:hover {
  text-decoration-color: var(--color-ink, #111111);
}

@media (max-width: 480px) {
  .kv-row {
    grid-template-columns: 82px minmax(0, 1fr);
    column-gap: 10px;
  }

  .rule-row {
    grid-template-columns: 60px minmax(0, 1fr);
    column-gap: 10px;
  }

  .section-hint {
    font-size: 11px;
  }
}
</style>
