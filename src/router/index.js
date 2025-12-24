import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Board from '../views/Board.vue'
import About from '../views/About.vue'
import Student from '../views/Student.vue'
import Rooms from '../views/Rooms.vue'
import Profile from '../views/Profile.vue'
import { getCurrentUser } from '../services/authService'
import Students from "@/views/Students.vue";

const routes = [
  { path: '/', component: Home },
  { path: '/board', component: Board },
  { path: '/about', component: About },
  { path: '/student', component: Student },
  {
    path: '/rooms',
    component: Rooms,
    meta: { adminOnly: true }
  },
  {
    path: '/students',
    component: Students,
    meta: { adminOnly: true }
  },
  { path: '/profile', component: Profile }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  if (to.meta.adminOnly) {
    const user = getCurrentUser()
    if (!user || user.role !== 'ADMIN') {
      return '/profile'
    }
  }
})

export default router
