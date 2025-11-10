import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import AddJob from '../views/AddJob.vue'
import EditJob from '../views/EditJob.vue'
import JobDetail from '../components/JobDetail.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/jobs', component: Home },
  { path: '/add', component: AddJob },
  { path: '/edit/:id', component: EditJob },
  { path: '/detail/:id', component: JobDetail }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
