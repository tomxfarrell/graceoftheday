<script setup>
import { analyticsAvailable, openCookieSettings, CONSENT_KEY, GEO_COOKIE } from '../analytics';

const LAST_UPDATED = '11 December 2026';
const gaId = (import.meta.env.VITE_GA_ID || '').replace(/^G-/, '');
</script>

<template>
  <div class="privacy-view">
    <section class="privacy-intro" aria-labelledby="privacy-title">
      <div class="privacy-inner">
        <h1 id="privacy-title" v-reveal>Privacy</h1>
        <p class="privacy-lead" v-reveal="1">
          Grace of the Day is a small, independent site made and run by Tom Farrell. It shows no
          ads, uses no advertising tracking, and never sells or rents anyone’s data.
        </p>
        <p class="privacy-updated" v-reveal="2">Last updated {{ LAST_UPDATED }}</p>
      </div>
    </section>

    <div class="privacy-body">
      <section class="privacy-row" aria-labelledby="analytics-title">
        <h2 id="analytics-title">Analytics</h2>
        <div class="privacy-text">
          <p>
            The site uses Google Analytics 4, in Google’s Consent Mode, to learn how many people
            visit and which readings they find helpful.
          </p>
          <p>
            If you visit from the European Union, the European Economic Area, the United Kingdom
            or Switzerland, you are asked first. Google’s analytics script is not loaded at all
            until you choose <strong>Allow</strong>. Everywhere else analytics is on by default,
            and you can turn it off at any time with
            <strong>Cookie settings</strong>.
          </p>
          <p>When analytics is on, Google Analytics records:</p>
          <ul>
            <li>the pages you view, and the page or site that sent you here</li>
            <li>interactions such as sharing or copying the day’s verse</li>
            <li>your approximate location (city or region), worked out from your IP address</li>
            <li>your type of device, browser, operating system and screen size</li>
          </ul>
          <p>
            When analytics is off, no analytics cookies are set and no interactions are recorded.
          </p>
          <p>
            Google’s advertising features, ad personalisation and Google signals are turned off,
            and this site’s analytics data is not shared with other Google products. Read
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener"
              >Google’s privacy policy</a
            >
            and
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener"
              >how Google uses information from sites that use its services</a
            >.
          </p>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="cookies-title">
        <h2 id="cookies-title">Cookies</h2>
        <div class="privacy-text">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">What it does</th>
                  <th scope="col">Kept for</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>_ga</code></td>
                  <td>Google Analytics: tells one visitor from another. Only set if analytics is on.</td>
                  <td>2 years</td>
                </tr>
                <tr>
                  <td><code>_ga_{{ gaId || '<id>' }}</code></td>
                  <td>Google Analytics: keeps track of your current visit. Only set if analytics is on.</td>
                  <td>2 years</td>
                </tr>
                <tr>
                  <td><code>{{ GEO_COOKIE }}</code></td>
                  <td>
                    Your country’s two-letter code and nothing else, set on every visit so the
                    site knows whether to ask before analytics.
                  </td>
                  <td>1 day</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Your choice is saved in your browser’s local storage under
            <code>{{ CONSENT_KEY }}</code>. Only the answer itself is kept, and it never leaves
            your device.
          </p>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="choice-title">
        <h2 id="choice-title">Change your choice</h2>
        <div class="privacy-text">
          <p v-if="analyticsAvailable">
            <button type="button" class="privacy-button" @click="openCookieSettings">
              Cookie settings
            </button>
          </p>
          <p>
            You can change your mind whenever you like with Cookie settings, here or at the foot
            of every page. Choosing <strong>No thanks</strong> stops analytics and deletes its
            cookies. You can also install
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener"
              >Google’s opt-out browser add-on</a
            >, or block cookies in your browser’s settings.
          </p>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="services-title">
        <h2 id="services-title">Other services</h2>
        <div class="privacy-text">
          <p>The site relies on a few other services to work:</p>
          <ul>
            <li>
              <strong>Netlify</strong> hosts the site. Like any web host it keeps short-lived
              server logs (such as IP address, the page asked for and browser type) to run and
              protect the service, and it looks up your country from your IP address to set the
              country cookie above.
            </li>
            <li>
              <strong>Supabase</strong> stores the daily readings. Your browser fetches each
              reading from it directly, so it sees the same basic request details as any web
              server. Nothing about you is stored there.
            </li>
            <li>
              <strong>Google Fonts</strong> serves the site’s typefaces, so your browser connects
              to Google to fetch them. No cookies are set for this.
            </li>
            <li>
              <strong>Google Gemini</strong> helps write each day’s reflection on the server. No
              information about visitors is sent to it.
            </li>
          </ul>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="retention-title">
        <h2 id="retention-title">How long data is kept</h2>
        <div class="privacy-text">
          <p>
            Google Analytics data is kept for up to 14 months, then deleted automatically. Any
            message you send is kept only as long as needed to answer it.
          </p>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="rights-title">
        <h2 id="rights-title">Your rights</h2>
        <div class="privacy-text">
          <p>
            Depending on where you live, laws such as the GDPR (in Europe), the UK GDPR and the
            California Consumer Privacy Act give you the right to know what data is held about
            you, to get a copy of it, to have it corrected or deleted, and to object to or opt
            out of its use, without being treated any differently for doing so. In Europe and the
            UK you can also complain to your local data protection authority.
          </p>
          <p>
            Most of these rights you can use straight away with Cookie settings. For anything
            else, get in touch.
          </p>
        </div>
      </section>

      <section class="privacy-row" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <div class="privacy-text">
          <p>
            Questions about privacy, or a request about your data, can be sent through the
            contact form on
            <a
              href="https://iamtomfarrell.com/?utm_source=graceoftheday&utm_medium=referral&utm_campaign=privacy"
              target="_blank"
              rel="noopener"
              >Tom Farrell’s website</a
            >.
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../scss/variables' as *;
@use '../scss/mixins' as *;

.privacy-inner {
  max-width: $content-max;
  margin-inline: auto;
}

// The intro continues the header's navy, as on Past readings
.privacy-intro {
  padding: clamp(3rem, 6vw, 5rem) $page-margin clamp(3.5rem, 7vw, 5.5rem);
  background: $color-navy;
  color: $color-ivory;

  h1 {
    font-family: $font-family-serif;
    font-size: clamp(2.75rem, 1rem + 4.4vw, 4.5rem);
    font-style: italic;
    font-weight: 500;
    line-height: 1.05;
    letter-spacing: -0.015em;
  }
}

.privacy-lead {
  max-width: $measure;
  margin-top: 1.25rem;
  font-size: $step-lead;
  line-height: 1.5;
  color: $color-navy-ink-soft;
}

.privacy-updated {
  margin-top: 1rem;
  font-size: $step-small;
  color: $color-navy-ink-soft;
}

.privacy-body {
  // Dark ink on the light stone, so links hover to dark text rather than the page's ivory
  --ink: #{$color-text-primary};
  --highlight: #{$color-accent-gold-dark};
  padding: clamp(3rem, 6vw, 5rem) $page-margin clamp(4.5rem, 8vw, 7rem);
  background: $color-stone;
  color: $color-text-primary;
}

// Each section is a row of the page grid: its name on the left, the words on the right
.privacy-row {
  @include page-grid;
  align-items: baseline;
  padding-block: clamp(1.75rem, 3vw, 2.5rem);

  & + & {
    border-top: 1px solid rgba($color-text-primary, 0.1);
  }

  h2 {
    font-size: $step-label;
    line-height: 1.15;
  }
}

.privacy-text {
  max-width: $measure;
  font-size: $step-body;
  line-height: 1.65;

  > * + * {
    margin-top: 1rem;
  }

  ul {
    padding-left: 1.25rem;
    list-style: disc;
  }

  li + li {
    margin-top: 0.5rem;
  }

  strong {
    font-weight: 600;
  }

  code {
    font-size: 0.9em;
    overflow-wrap: anywhere;
  }
}

.table-wrap {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: $step-small;
  line-height: 1.5;

  th,
  td {
    padding: 0.625rem 0.75rem 0.625rem 0;
    text-align: left;
    vertical-align: top;
    border-bottom: 1px solid rgba($color-text-primary, 0.12);
  }

  th {
    font-weight: 600;
  }

  td:last-child {
    white-space: nowrap;
  }
}

.privacy-button {
  padding: 0.625rem 1.25rem;
  border: 1px solid $color-accent-gold-dark;
  border-radius: 999px;
  background: transparent;
  color: $color-text-primary;
  font: 500 #{$step-body}/1.2 $font-family-sans;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background: $color-accent-gold-dark;
    color: $color-ivory;
  }

  &:focus-visible {
    outline: 2px solid $color-accent-gold-dark;
    outline-offset: 2px;
  }
}
</style>
