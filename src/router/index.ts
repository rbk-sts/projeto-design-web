
import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import GlossarioView from '../views/GlossarioView.vue'
import PersonagensView from '../views/PersonagensView.vue'
import GuiaView from '../views/GuiaView.vue'
import GaleriaView from '../views/GaleriaView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/personagens', name: 'personagens', component: PersonagensView },
  { path: '/guia', name: 'guia', component: GuiaView },
  { path: '/galeria', name: 'galeria', component: GaleriaView },
  { path: '/glossario', name: 'glossario', component: GlossarioView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
