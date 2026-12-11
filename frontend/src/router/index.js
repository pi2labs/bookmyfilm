import { createRouter, createWebHistory } from 'vue-router'
import { setPageMeta } from '../seo'

import Home from '../pages/Home.vue'
import MovieDetail from '../pages/MovieDetail.vue'
import Impressum from '../pages/Impressum.vue'
import Datenschutz from '../pages/Datenschutz.vue'

const routes = [{
        path: '/',
        component: Home,
        meta: { seo: {} }
    },
    {
        path: '/movie/:title',
        component: MovieDetail
    },
    {
        path: '/impressum',
        component: Impressum,
        meta: {
            seo: {
                title: 'Impressum | bookmyfilm',
                description: 'Impressum und Kontakt von bookmyfilm.de, dem kostenlosen Kinoprogramm für München.',
                path: '/impressum'
            }
        }
    },
    {
        path: '/datenschutz',
        component: Datenschutz,
        meta: {
            seo: {
                title: 'Datenschutzerklärung | bookmyfilm',
                description: 'Datenschutzerklärung von bookmyfilm.de: welche Daten wir verarbeiten, welche Cookies wir nutzen und welche Rechte du hast.',
                path: '/datenschutz'
            }
        }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Pages with fixed text get their title and description here.
// Movie pages set their own once the movie has loaded (see MovieDetail.vue).
router.afterEach((to) => {
    if (to.meta.seo) setPageMeta(to.meta.seo)
})

export default router