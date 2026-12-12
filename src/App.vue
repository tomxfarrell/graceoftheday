<script setup>
import { ref } from 'vue';
import AppLogo from './components/AppLogo.vue';
import CookieBanner from './components/CookieBanner.vue';
import { analyticsAvailable, openCookieSettings, track } from './analytics';
import { todaysVerse } from './liturgicalSeason';

const currentYear = new Date().getFullYear();
const copied = ref(false);

const shareVerse = async () => {
  const { text, reference } = todaysVerse.value;
  const message = text
    ? `“${text}” ${reference}`
    : 'Grace of the Day: daily Catholic reflection';
  const url = window.location.origin;

  try {
    if (navigator.share) {
      await navigator.share({ title: 'Grace of the Day', text: message, url });
      track('Share Verse', { method: 'share' });
      return;
    }
    await navigator.clipboard.writeText(`${message}\n${url}`);
    track('Share Verse', { method: 'copy' });
    copied.value = true;
    setTimeout(() => (copied.value = false), 2400);
  } catch (error) {
    if (error.name !== 'AbortError') console.error('Share failed:', error);
  }
};
</script>

<template>
  <div id="app-wrapper">
    <header class="app-header">
      <div class="header-inner">
        <router-link to="/" class="brand-link">
          <AppLogo class="logo" />
          <span class="title-group">
            <span class="app-title">Grace of the Day</span>
            <span class="app-tagline">Daily Catholic Reflection</span>
          </span>
        </router-link>
        <router-link to="/past" class="header-link">Past readings</router-link>
      </div>
    </header>

    <main class="content-area">
      <router-view v-slot="{ Component, route }">
        <transition name="fade" mode="out-in">
          <!-- Keyed by address, so moving between days loads each day afresh -->
          <component :is="Component" :key="route.fullPath" />
        </transition>
      </router-view>
    </main>

    <footer class="app-footer" data-chapter="footer">
      <div class="footer-grid">
        <p class="motto" v-reveal>Ad Maiorem Dei Gloriam</p>
        <div class="footer-main">
          <p class="footer-promise">
            A new scripture, reflection and prayer every morning.
          </p>
          <!-- The third column: what a reader can do next -->
          <nav class="footer-links" aria-label="More" v-reveal="1">
            <button type="button" class="footer-link" @click="shareVerse">
              {{ copied ? 'Copied' : "Share today's verse" }}
            </button>
            <router-link to="/past" class="footer-link"
              >Past readings</router-link
            >
          </nav>
          <span class="visually-hidden" role="status">{{
            copied ? 'Verse copied to share' : ''
          }}</span>
        </div>
        <!-- The footer's base line, beneath everything: the copyright on the left, the small
             print on the right -->
        <div class="footer-base">
          <p class="copyright">
            &copy; {{ currentYear }} Grace of the Day<span class="credit">
              Designed and built by
              <a
                href="https://iamtomfarrell.com/?utm_source=graceoftheday&utm_medium=referral&utm_campaign=footer_credit"
                target="_blank"
                rel="noopener"
                >Tom Farrell</a
              ></span
            >
          </p>
          <nav class="legal-links" aria-label="Privacy">
            <router-link to="/privacy">Privacy</router-link>
            <button
              v-if="analyticsAvailable"
              type="button"
              @click="openCookieSettings"
            >
              Cookie settings
            </button>
          </nav>
        </div>
      </div>
    </footer>

    <CookieBanner />
  </div>
</template>

<style lang="scss">
@use './scss/variables' as *;
@use './scss/mixins' as *;

#app-wrapper {
  position: relative;
  min-height: 100svh;

  .app-header {
    position: relative;
    z-index: 2;
    padding: 0.875rem $page-margin;

    @include wide {
      padding-block: 1.5rem;
    }
  }

  // The logo sits on the grid's left edge, above the verse
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
    max-width: $content-max;
    margin-inline: auto;
  }

  // One quiet link on the right: the way back through earlier mornings
  .header-link {
    font-size: $step-body;
    font-weight: 500;
    color: var(--ink);
    @include quiet-underline;

    &.router-link-active {
      color: var(--highlight);
    }
  }

  .brand-link {
    display: flex;
    width: fit-content;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
    text-decoration: none;

    .logo {
      flex-shrink: 0;
      width: 40px;
      height: 40px;
    }

    .title-group {
      display: flex;
      flex-direction: column;
    }

    .app-title {
      font-family: $font-family-serif;
      font-size: $step-lead;
      font-weight: 600;
      line-height: 1.1;
      color: var(--ink);
      letter-spacing: 0.01em;
    }

    .app-tagline {
      color: var(--ink-soft);
      font-family: $font-family-sans;
      font-size: $step-small;
      font-weight: 400;
      line-height: 1.3;
    }
  }

  .content-area {
    position: relative;
    z-index: 1;
  }

  // The footer closes the page in the navy it opened with
  .app-footer {
    --ink: #{$color-ivory};
    --ink-soft: #{$color-navy-ink-soft};
    --highlight: #{$color-accent-gold};
    padding: clamp(4.5rem, 8vw, 6.5rem) $page-margin 2.5rem;
    background: $color-navy;
    color: var(--ink);
  }

  // The footer is the grid's last row: the motto in the narrow column, the promise in the wide
  .footer-grid {
    @include page-grid;
    align-items: baseline;
  }

  // The closing promise: what to expect, every morning
  .footer-promise {
    max-width: 20ch;
    font-family: $font-family-sans;
    font-size: $step-label;
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -0.02em;
    text-wrap: balance;
    transform-origin: left bottom;

    @supports (animation-timeline: view()) {
      @include motion-ok {
        animation: settle linear both;
        animation-timeline: view();
        animation-range: entry 0% cover 40%;
      }
    }
  }

  // The wide column splits in two: the promise, and the links beside it
  .footer-main {
    display: grid;
    gap: 2rem;

    @include wide {
      grid-template-columns: minmax(0, 1fr) auto;
      column-gap: clamp(3rem, 6vw, 6rem);
    }
  }

  .footer-links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .footer-link {
    padding: 0;
    border: 0;
    background: none;
    color: var(--ink);
    font: 500 #{$step-body}/ 1.4 $font-family-sans;
    cursor: pointer;
    @include quiet-underline;
  }

  .motto {
    font-family: $font-family-serif;
    font-size: $step-label;
    font-style: italic;
    font-weight: 500;
    color: var(--ink-soft);
  }

  .footer-base {
    grid-column: 1 / -1;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem 2rem;
    margin-top: clamp(3rem, 6vw, 5rem);
    font-size: $step-small;
    color: var(--ink-soft);
  }

  .copyright {
    font-size: $step-small;
  }

  // The small print, kept to the copyright's size and ink
  .legal-links {
    display: flex;
    gap: 1.5rem;

    a,
    button {
      padding: 0;
      border: 0;
      background: none;
      color: inherit;
      font: inherit;
      font-weight: 500;
      cursor: pointer;
      @include quiet-underline;
    }
  }

  // Who made the site: kept to the copyright's size and ink. It wraps as one piece, and on
  // a narrow phone takes its own line in place of the dot.
  .credit {
    display: inline-block;

    &::before {
      content: '\00a0·';
    }

    @media (max-width: 559px) {
      display: block;
      margin-top: 0.25rem;

      &::before {
        content: none;
      }
    }

    a {
      color: inherit;
      font-weight: 500;
      @include quiet-underline;
    }
  }
}

@keyframes settle {
  from {
    opacity: 0.4;
    transform: scale(0.94);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
</style>
