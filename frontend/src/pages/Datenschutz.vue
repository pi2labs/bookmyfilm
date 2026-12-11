<script setup>
import { computed, inject } from 'vue'
import { openCookieSettings } from '../analytics'

const theme = inject('theme')
const isDarkMode = computed(() => theme?.isDarkMode?.value ?? false)
</script>

<template>
  <article
    :class="[
      'mx-auto max-w-3xl px-4 py-10 sm:py-14',
      isDarkMode ? 'legal-dark' : 'legal-light'
    ]"
  >
    <h1 class="legal-title font-bold">Datenschutzerklärung</h1>
    <p class="mt-2 text-sm opacity-70">Stand: Dezember 2026</p>

    <div class="mt-8 space-y-8 leading-relaxed">
      <section>
        <h2>1. Wer ist verantwortlich?</h2>
        <p>Verantwortlich für die Datenverarbeitung auf bookmyfilm.de im Sinne der Datenschutz-Grundverordnung (DSGVO) sind:</p>
        <p class="mt-3">
          Nagarjun Bagalore, Wasserburger Landstraße 211, 81927 München, Deutschland<br />
          Nishant Chanana, Pumpwerkstr 20, 69502 Hemsbach, Deutschland
        </p>
        <p class="mt-3">
          E-Mail: <a href="mailto:nagarjun@bagalore.dev">nagarjun@bagalore.dev</a><br />
          Weitere Angaben findest du im <router-link to="/impressum">Impressum</router-link>.
        </p>
      </section>

      <section>
        <h2>2. Das Wichtigste in Kürze</h2>
        <ul>
          <li>bookmyfilm.de ist ein privates, nicht-kommerzielles Projekt. Du brauchst kein Konto und musst keine persönlichen Angaben machen.</li>
          <li>Ohne deine Einwilligung setzen wir keine Analyse-Cookies.</li>
          <li>Google Analytics läuft nur, wenn du im Cookie-Banner auf „Akzeptieren“ klickst. Du kannst diese Einwilligung jederzeit widerrufen.</li>
          <li>Beim Aufruf der Seite werden technisch notwendige Daten (z. B. deine IP-Adresse) von unseren Hosting-Anbietern verarbeitet.</li>
        </ul>
      </section>

      <section>
        <h2>3. Hosting und Server-Logfiles</h2>
        <p>
          Die Website wird über <strong>Cloudflare</strong> (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA) ausgeliefert.
          Das Kinoprogramm (Filme, Kinos, Spielzeiten) laden wir von unserem Server bei <strong>Render</strong>
          (Render Services, Inc., 525 Brannan St., San Francisco, CA 94107, USA).
        </p>
        <p class="mt-3">
          Bei jedem Aufruf verarbeiten diese Anbieter automatisch technische Daten, die dein Browser übermittelt: IP-Adresse,
          Datum und Uhrzeit, aufgerufene Seite, Referrer-URL, Browsertyp und Betriebssystem. Das ist nötig, um die Seite
          auszuliefern, stabil zu betreiben und vor Angriffen zu schützen. Rechtsgrundlage ist unser berechtigtes Interesse
          nach Art. 6 Abs. 1 lit. f DSGVO. Die Daten werden von den Anbietern nur kurzzeitig gespeichert und nicht mit anderen
          Daten zusammengeführt.
        </p>
        <p class="mt-3">
          Beide Anbieter sitzen in den USA. Die Übermittlung erfolgt auf Grundlage des EU-US Data Privacy Framework bzw.
          der EU-Standardvertragsklauseln (Art. 45 und 46 DSGVO).
        </p>
      </section>

      <section>
        <h2>4. Cookies und lokale Speicherung</h2>
        <p>
          Ohne deine Einwilligung speichern wir nur, was für die Funktion der Seite nötig ist. Dafür nutzen wir den lokalen
          Speicher deines Browsers (Local Storage). Diese Daten bleiben auf deinem Gerät und werden nicht an uns übertragen:
        </p>
        <div class="mt-3 overflow-x-auto">
          <table>
            <thead>
              <tr><th>Name</th><th>Zweck</th><th>Speicherdauer</th></tr>
            </thead>
            <tbody>
              <tr><td><code>cookie-consent</code></td><td>Merkt sich deine Auswahl im Cookie-Banner</td><td>bis du sie löschst</td></tr>
              <tr><td><code>selectedCity</code></td><td>Merkt sich die gewählte Stadt</td><td>bis du sie löschst</td></tr>
              <tr><td><code>theme</code></td><td>Merkt sich den hellen oder dunklen Modus</td><td>bis du sie löschst</td></tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3">
          Rechtsgrundlage ist § 25 Abs. 2 Nr. 2 TDDDG (unbedingt erforderlich für den von dir gewünschten Dienst) sowie
          Art. 6 Abs. 1 lit. f DSGVO.
        </p>
      </section>

      <section>
        <h2>5. Google Analytics (nur mit Einwilligung)</h2>
        <p>
          Wenn du zustimmst, nutzen wir <strong>Google Analytics 4</strong>, eingebunden über den
          <strong>Google Tag Manager</strong>. Anbieter ist die Google Ireland Limited, Gordon House, Barrow Street,
          Dublin 4, Irland („Google“). So sehen wir, welche Seiten und Filme gefragt sind, und können bookmyfilm.de verbessern.
        </p>
        <p class="mt-3"><strong>Was erfasst wird:</strong></p>
        <ul>
          <li>aufgerufene Seiten, Verweildauer und Herkunft (z. B. Suchmaschine)</li>
          <li>Klicks auf Filme, Kinos, Spielzeiten und Buchungslinks</li>
          <li>Geräte- und Browserinformationen, Bildschirmgröße, Sprache und ungefährer Standort (Land, Stadt)</li>
          <li>eine zufällige Kennung, mit der wiederkehrende Besuche erkannt werden</li>
        </ul>
        <p class="mt-3">
          Google Analytics 4 speichert keine vollständigen IP-Adressen. Die IP-Adresse wird nur kurz genutzt, um den
          ungefähren Standort zu bestimmen, und danach verworfen.
        </p>
        <p class="mt-3"><strong>Cookies von Google Analytics:</strong></p>
        <div class="mt-3 overflow-x-auto">
          <table>
            <thead>
              <tr><th>Name</th><th>Zweck</th><th>Speicherdauer</th></tr>
            </thead>
            <tbody>
              <tr><td><code>_ga</code></td><td>Unterscheidet Besucher anhand einer zufälligen Kennung</td><td>2 Jahre</td></tr>
              <tr><td><code>_ga_&lt;ID&gt;</code></td><td>Speichert den Status der aktuellen Sitzung</td><td>2 Jahre</td></tr>
            </tbody>
          </table>
        </div>
        <p class="mt-3">
          <strong>Rechtsgrundlage</strong> ist deine Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG.
          Google kann Daten auch an die Google LLC in den USA übermitteln. Google ist nach dem EU-US Data Privacy Framework
          zertifiziert (Art. 45 DSGVO). Die von Google Analytics erfassten Daten werden nach 14 Monaten gelöscht.
        </p>
        <p class="mt-3">
          <strong>Widerruf:</strong> Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen. Klicke dazu
          auf <button type="button" class="inline-link" @click="openCookieSettings">Cookie-Einstellungen</button>
          (auch unten auf jeder Seite) und wähle „Ablehnen“. Die Google-Analytics-Cookies werden dann gelöscht.
        </p>
        <p class="mt-3">
          Mehr Informationen: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Datenschutzerklärung von Google</a>
          und <a href="https://support.google.com/analytics/answer/6004245" target="_blank" rel="noopener">Datenschutz bei Google Analytics</a>.
        </p>
      </section>

      <section>
        <h2>6. Filmposter und externe Links</h2>
        <p>
          Filmposter und Bilder laden wir direkt von den Servern von The Movie Database (TMDB) und der jeweiligen Kinos.
          Dabei erhalten diese Anbieter deine IP-Adresse, weil dein Browser die Bilder von dort abruft. Rechtsgrundlage ist
          unser berechtigtes Interesse an einer ansprechenden Darstellung des Kinoprogramms (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
        <p class="mt-3">
          Wenn du auf einen Buchungs- oder Trailer-Link klickst, verlässt du bookmyfilm.de. Für die Seite des Kinos oder
          Anbieters gilt dessen eigene Datenschutzerklärung.
        </p>
      </section>

      <section>
        <h2>7. Deine Rechte</h2>
        <p>Du hast jederzeit das Recht auf:</p>
        <ul>
          <li>Auskunft über deine gespeicherten Daten (Art. 15 DSGVO)</li>
          <li>Berichtigung (Art. 16 DSGVO) und Löschung (Art. 17 DSGVO)</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
          <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
          <li>Widerruf einer erteilten Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
        </ul>
        <p class="mt-3">
          Schreib uns dazu einfach eine E-Mail an <a href="mailto:nagarjun@bagalore.dev">nagarjun@bagalore.dev</a>.
        </p>
        <p class="mt-3">
          Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen
          Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach,
          <a href="https://www.lda.bayern.de" target="_blank" rel="noopener">www.lda.bayern.de</a>.
        </p>
      </section>

      <section>
        <h2>8. Änderungen</h2>
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich die Seite oder die Rechtslage ändert. Es gilt die jeweils
          hier veröffentlichte Fassung.
        </p>
      </section>
    </div>
  </article>
</template>

<style scoped>
.legal-title {
  font-size: 2rem;
}

h2 {
  margin-bottom: 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
}

ul {
  margin-top: 0.5rem;
  padding-left: 1.25rem;
  list-style: disc;
}

li + li {
  margin-top: 0.25rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

th,
td {
  padding: 0.5rem 0.75rem;
  text-align: left;
  vertical-align: top;
  border-bottom: 1px solid rgb(148 163 184 / 0.35);
}

th {
  font-weight: 600;
}

.inline-link {
  cursor: pointer;
  text-decoration: underline;
}

.legal-light a,
.legal-light .inline-link {
  color: #1d4ed8;
}

.legal-dark a,
.legal-dark .inline-link {
  color: #93c5fd;
}

a:hover {
  text-decoration: underline;
}
</style>
