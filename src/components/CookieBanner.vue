<script setup>
import { ref, watch, nextTick, onMounted } from 'vue';
import {
  bannerVisible,
  analyticsAllowed,
  consentState,
  grantConsent,
  denyConsent,
  closeCookieSettings,
} from '../analytics';

// Drawn only once the app runs in the browser, never in any pre-rendered HTML
const mounted = ref(false);
onMounted(() => (mounted.value = true));

const banner = ref(null);
let returnFocus = null;

// Reopened from Cookie settings: take focus to the banner, and give it back afterwards
watch(
  () => consentState.reopened,
  async (open) => {
    if (open) {
      returnFocus = document.activeElement;
      await nextTick();
      banner.value?.focus();
    } else if (returnFocus) {
      returnFocus.focus?.();
      returnFocus = null;
    }
  }
);

const onKeydown = (event) => {
  if (event.key === 'Escape' && consentState.reopened) closeCookieSettings();
};
</script>

<template>
  <Transition name="consent">
    <div
      v-if="mounted && bannerVisible"
      ref="banner"
      class="cookie-banner"
      role="region"
      aria-label="Cookie choice"
      tabindex="-1"
      @keydown="onKeydown"
    >
      <p class="cookie-text">
        May we use Google Analytics cookies to count visits and see which readings people find
        helpful? Nothing is used for ads.
        <router-link to="/privacy">Privacy</router-link>
        <span v-if="consentState.reopened" class="cookie-current">
          Analytics is {{ analyticsAllowed ? 'on' : 'off' }} now.
        </span>
      </p>
      <div class="cookie-actions">
        <button type="button" class="cookie-button" @click="denyConsent">No thanks</button>
        <button type="button" class="cookie-button" @click="grantConsent">Allow</button>
      </div>
    </div>
  </Transition>
</template>

<style lang="scss" scoped>
@use '../scss/variables' as *;
@use '../scss/mixins' as *;

// A small card at the foot of the screen, in the footer's navy
.cookie-banner {
  --ink: #{$color-ivory};
  --highlight: #{$color-accent-gold};
  position: fixed;
  z-index: 30;
  inset-inline: $page-margin;
  bottom: 1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.5rem;
  max-width: 40rem;
  margin-inline: auto;
  padding: 1.125rem 1.25rem;
  border: 1px solid rgba($color-ivory, 0.14);
  border-radius: 0.875rem;
  background: $color-navy;
  color: $color-ivory;
  box-shadow: 0 0.75rem 2.5rem rgba(0, 0, 0, 0.35);

  &:focus-visible {
    outline: 2px solid $color-accent-gold;
    outline-offset: 3px;
  }
}

.cookie-text {
  flex: 1 1 18rem;
  font-size: $step-small;
  line-height: 1.55;
  color: $color-ivory;

  a {
    color: $color-accent-gold;
    @include quiet-underline;
  }
}

.cookie-current {
  display: block;
  margin-top: 0.25rem;
  color: $color-navy-ink-soft;
}

.cookie-actions {
  display: flex;
  gap: 0.75rem;
}

// The two answers are given the same weight
.cookie-button {
  min-width: 7.5rem;
  padding: 0.625rem 1.125rem;
  border: 1px solid $color-accent-gold;
  border-radius: 999px;
  background: transparent;
  color: $color-ivory;
  font: 500 #{$step-small}/1.2 $font-family-sans;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: $color-accent-gold;
    color: $color-navy;
  }

  &:focus-visible {
    outline: 2px solid $color-ivory;
    outline-offset: 2px;
  }
}

.consent-enter-active,
.consent-leave-active {
  transition: opacity 0.2s ease;
}

@include motion-ok {
  .consent-enter-active,
  .consent-leave-active {
    transition:
      opacity 0.3s ease,
      transform 0.3s $ease-out;
  }

  .consent-enter-from,
  .consent-leave-to {
    transform: translateY(0.75rem);
  }
}

.consent-enter-from,
.consent-leave-to {
  opacity: 0;
}
</style>
