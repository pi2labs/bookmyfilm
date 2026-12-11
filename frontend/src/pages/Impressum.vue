<script setup>
import { computed, inject } from 'vue'

const theme = inject('theme')
const isDarkMode = computed(() => theme?.isDarkMode?.value ?? false)
</script>

<template>
  <article
    :class="[
      'mx-auto max-w-7xl px-4 py-10 sm:py-14',
      isDarkMode ? 'impressum-dark' : 'impressum-light'
    ]"
  >
    <h1 class="impressum-title font-bold">Impressum</h1>
    <div class="mt-8 space-y-6 leading-relaxed">
      <p>Angaben gemäß § 5 DDG und § 18 Abs. 1 MStV</p>
      <p>
        Nagarjun Bagalore<br />
        Wasserburger Landstraße 211<br />
        81927 München<br />
        Deutschland
      </p>
      <p>
        Nishant Chanana<br />
        Pumpwerkstr 20<br />
        69502 Hemsbach<br />
        Deutschland 
      </p>

      <section>
        <h2 class="mb-2 text-lg font-semibold">Kontakt</h2>
        <p>E-Mail: <a href="mailto:nagarjun@bagalore.dev">nagarjun@bagalore.dev</a></p>
      </section>
      <section>
        <h2 class="mb-2 text-lg font-semibold">Hinweis</h2>
        <p>Bookmyfilm.de ist ein privates, nicht-kommerzielles Projekt.</p>
      </section>
      <section>
        <h2 class="mb-2 text-lg font-semibold">Datenschutz</h2>
        <p>Informationen zur Verarbeitung deiner Daten und zu Cookies findest du in unserer <router-link to="/datenschutz">Datenschutzerklärung</router-link>.</p>
      </section>
    </div>
  </article>
</template>

<style scoped>
.impressum-title {
  font-size: 2rem;
}

.impressum-light a {
  color: #1d4ed8;
}

.impressum-dark a {
  color: #93c5fd;
}

a:hover {
  text-decoration: underline;
}
</style>
