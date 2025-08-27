import { createApp } from 'vue'
import { autoAnimatePlugin } from '@formkit/auto-animate/vue'
import App from './App.vue'
import { createMemoryHistory, createRouter } from 'vue-router'
import MainPage from './pages/MainPage.vue'
import FavoritesPage from './pages/FavoritesPage.vue'

const routes = [
  { path: '/', component: MainPage },
  { path: '/favorites', component: FavoritesPage },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

const app = createApp(App)
app.use(router)
app.use(autoAnimatePlugin)

app.mount('#app')
