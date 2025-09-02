import { createApp } from 'vue'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'
import MainPage from './pages/MainPage.vue'
import FavoritesPage from './pages/FavoritesPage.vue'
import ProfilePage from './pages/ProfilePage.vue'

const routes = [
  { path: '/', name: 'Home', component: MainPage },
  { path: '/favorites', name: 'Favorites', component: FavoritesPage },
  { path: '/profile', name: 'Profile', component: ProfilePage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const app = createApp(App)
app.use(router)
app.use(autoAnimatePlugin)

app.mount('#app')
