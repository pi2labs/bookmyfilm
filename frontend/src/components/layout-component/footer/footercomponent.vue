<script setup>
import { computed, inject } from 'vue'
import { openCookieSettings } from '../../../analytics'

import logoTaglineLight from '../../../assets/images/logo-horizontal-tagline-de-light.svg'
import logoTaglineDark from '../../../assets/images/logo-horizontal-tagline-de-dark.svg'

const theme = inject('theme')
const isDarkMode = computed(() => theme?.isDarkMode?.value ?? false)
const year = new Date().getFullYear()
const linkClass = computed(() => [
  'text-sm font-medium transition-colors',
  isDarkMode.value ? 'text-slate-300! hover:text-[#FFC24D]!' : 'text-slate-700! hover:text-[#D08400]!'
])
</script>

<template>
  <footer
    :class="[
      'mt-10 border-t transition-colors duration-300',
      isDarkMode ? 'border-slate-700/40 bg-slate-900/95' : 'border-slate-200 bg-white'
    ]"
  >
    <div
      class="w-full max-w-7xl mx-auto px-4 pt-8 pb-6 flex flex-col items-center gap-4 sm:grid sm:grid-cols-3 sm:items-center"
    >
      <img
        :src="isDarkMode ? logoTaglineDark : logoTaglineLight"
        alt="BookMyFilm – Alle Kinos auf einen Blick"
        class="h-10 w-auto sm:justify-self-start"
      />
      <div class="flex flex-col items-center gap-2 sm:contents">
        <p :class="['text-xs sm:justify-self-center', isDarkMode ? 'text-slate-500' : 'text-slate-400']">
          © {{ year }} Book My Film
        </p>
        <nav
          aria-label="Rechtliches"
          class="flex flex-row flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-self-end"
        >
          <router-link to="/impressum" :class="linkClass">Impressum</router-link>
          <router-link to="/datenschutz" :class="linkClass">Datenschutz</router-link>
          <button type="button" :class="['cursor-pointer', linkClass]" @click="openCookieSettings">
            Cookie-Einstellungen
          </button>
        </nav>
      </div>
    </div>
  </footer>
</template>
