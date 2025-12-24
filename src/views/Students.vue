<script setup>
import { ref, computed, onMounted } from "vue"
import db from "../services/databaseService"
import { getCurrentUser } from "../services/authService"

const user = ref(getCurrentUser())

const STUDENTS_KEY = "students"

// Завантаження студентів з локал сторидж або моки
const defaultStudents = [
  { id: 1, fullName: "Іван Петренко", email: "ivan@example.com", room: "101", role: "STUDENT", paymentStatus: "Оплачено" },
  { id: 2, fullName: "Марія Коваль", email: "maria@example.com", room: "102", role: "STUDENT", paymentStatus: "Не оплачено" }
]

const students = ref([])

onMounted(() => {
  const saved = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "[]")
  if (saved.length) students.value = saved
  else {
    students.value = defaultStudents
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(defaultStudents))
  }
})

// Функції для таблиці
const addStudent = () => {
  const newStudent = {
    id: Date.now(),
    fullName: "",
    email: "",
    room: "",
    role: "STUDENT",
    paymentStatus: "Не оплачено"
  }
  students.value.push(newStudent)
  saveStudents()
}

const deleteStudent = (id) => {
  students.value = students.value.filter(s => s.id !== id)
  saveStudents()
}

const saveStudents = () => {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students.value))
}

// Сортування по колонках
const sortKey = ref("")
const sortAsc = ref(true)

const sortedStudents = computed(() => {
  if (!sortKey.value) return students.value
  return [...students.value].sort((a, b) => {
    if (a[sortKey.value] < b[sortKey.value]) return sortAsc.value ? -1 : 1
    if (a[sortKey.value] > b[sortKey.value]) return sortAsc.value ? 1 : -1
    return 0
  })
})

const sortBy = (key) => {
  if (sortKey.value === key) sortAsc.value = !sortAsc.value
  else {
    sortKey.value = key
    sortAsc.value = true
  }
}
</script>

<template>
  <div v-if="user && user.role === 'ADMIN'">
    <h2>Студенти</h2>
    <table>
      <thead>
      <tr>
        <th @click="sortBy('fullName')">Full Name</th>
        <th @click="sortBy('email')">Email</th>
        <th @click="sortBy('room')">Room</th>
        <th @click="sortBy('role')">Role</th>
        <th @click="sortBy('paymentStatus')">Payment Status</th>
        <th>Дії</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="student in sortedStudents" :key="student.id">
        <td><input v-model="student.fullName" @input="saveStudents" /></td>
        <td><input v-model="student.email" @input="saveStudents" /></td>
        <td><input v-model="student.room" @input="saveStudents" /></td>
        <td>
          <select v-model="student.role" @change="saveStudents">
            <option>STUDENT</option>
            <option>ADMIN</option>
          </select>
        </td>
        <td>
          <select v-model="student.paymentStatus" @change="saveStudents">
            <option>Оплачено</option>
            <option>Не оплачено</option>
          </select>
        </td>
        <td>
          <button @click="deleteStudent(student.id)">Видалити</button>
        </td>
      </tr>
      </tbody>
    </table>

    <button @click="addStudent" style="margin-top: 15px;">Додати студента</button>
  </div>

  <div v-else>
    <p>Ви не маєте доступу до цієї сторінки</p>
  </div>
</template>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
  background: var(--bg-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 16px rgba(90, 62, 43, 0.15);
  margin-bottom: 20px;
}

th, td {
  padding: 10px;
  border-bottom: 1px solid var(--brown-light);
  text-align: left;
}

th {
  background: var(--brown-main);
  color: #fff;
  cursor: pointer;
}

tr:last-child td {
  border-bottom: none;
}

input, select {
  width: 100%;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--brown-light);
}

button {
  padding: 6px 12px;
  border-radius: 8px;
  border: none;
  background: linear-gradient(135deg, #8b6b55, #c49a6c);
  color: #fff;
  cursor: pointer;
}

button:hover {
  transform: translateY(-1px);
}
</style>
