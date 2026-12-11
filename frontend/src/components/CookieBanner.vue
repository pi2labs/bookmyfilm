<script setup>
import { computed, inject } from 'vue'
import { setConsent, cookieBannerOpen } from '../analytics'

const theme = inject('theme')
const isDarkMode = computed(() => theme?.isDarkMode?.value ?? false)

function choose(value) {
  setConsent(value)
}
</script>

<template>
  <div
    v-if="cookieBannerOpen"
    role="dialog"
    aria-label="Cookie-Einstellungen"
    :class="[
      'fixed inset-x-0 bottom-0 z-90 border-t shadow-2xl',
      isDarkMode ? 'border-slate-700 bg-slate-900 text-slate-200' : 'border-slate-200 bg-white text-slate-700'
    ]"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-sm">
        Wir verwenden Cookies, um zu verstehen, wie unsere Website genutzt wird, und sie zu verbessern. Du
        entscheidest, ob du zustimmst, und kannst deine Wahl jederzeit ändern. Mehr dazu in der
        <router-link to="/datenschutz" :class="isDarkMode ? 'text-slate-100!' : 'text-slate-900!'" class="underline">Datenschutzerklärung</router-link>.
      </p>
      <div class="flex shrink-0 gap-3">
        <button
          type="button"
          :class="[
            'rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
            isDarkMode ? 'border-slate-600 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'
          ]"
          @click="choose('declined')"
        >
          Ablehnen
        </button>
        <button
          type="button"
          :class="[
            'rounded-full px-4 py-2 text-sm font-semibold text-[#1E1A16] transition-colors bg-[#FFB020]',
            isDarkMode ? 'hover:bg-[#FFC24D]' : 'hover:bg-[#D08400]'
          ]"
          @click="choose('accepted')"
        >
          Akzeptieren
        </button>
      </div>
    </div>
  </div>
</template>
