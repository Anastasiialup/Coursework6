<script setup>
import { ref } from "vue"
import { login, getCurrentUser, logout } from "../services/authService"

const email = ref("")
const password = ref("")
const user = ref(getCurrentUser())

function doLogin() {
  if (login(email.value, password.value)) {
    user.value = getCurrentUser()
  } else {
    alert("Невірний email або пароль")
  }
}

function doLogout() {
  logout()
  user.value = null
}
</script>

<template>
  <div class="profile-page">
    <!-- Вхід -->
    <div v-if="!user" class="login-card card row-layout">
      <img src="https://i.pinimg.com/originals/ee/e0/c1/eee0c1dc806da44930fc6eb26b94a737.gif" alt="Profile" class="profile-img" />
      <div class="form-section">
        <h2>Вхід у профіль</h2>
        <input v-model="email" type="email" placeholder="Email" />
        <input v-model="password" type="password" placeholder="Пароль" />
        <button @click="doLogin">Увійти</button>
        <button class="register-btn">Зареєструватися</button>
      </div>
    </div>

    <!-- Інформація користувача -->
    <div v-else class="user-card card row-layout">
      <img src="https://i.pinimg.com/originals/ee/e0/c1/eee0c1dc806da44930fc6eb26b94a737.gif" alt="Profile" class="profile-img-large" />
      <div class="form-section">
        <h2>{{ user.fullName }}</h2>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Роль:</strong> {{ user.role }}</p>
        <button @click="doLogout">Вийти</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 20px;
}

.card {
  background: var(--bg-card);
  border-radius: 14px;
  padding: 25px;
  max-width: 1000px;
  width: 100%;
  box-shadow: 0 6px 16px rgba(90, 62, 43, 0.15);
  text-align: left;
  display: flex;
  gap: 20px;
  align-items: center;
}

.row-layout {
  flex-direction: row;
}

.profile-img {
  width: 500px;
  height: 300px;
  border-radius: 0; /* квадратна */
  object-fit: cover;
}

.profile-img-large {
  width: 500px;
  height: 300px;
  object-fit: cover;
}

.form-section {
  flex: 1;
}

input {
  width: 100%;
  margin-bottom: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid var(--brown-light);
}

button {
  width: 100%;
  padding: 10px 0;
  border-radius: 10px;
  border: none;
  font-weight: 600;
  background: linear-gradient(135deg, #8b6b55, #c49a6c);
  color: #fff;
  cursor: pointer;
  margin-top: 10px;
  box-shadow: 0 4px 10px rgba(90, 62, 43, 0.3);
  transition: 0.2s;
}

button:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(90, 62, 43, 0.35);
}

.register-btn {
  background: #d8c3b0;
  color: var(--brown-dark);
}

h2 {
  color: var(--brown-dark);
  margin-bottom: 10px;
  font-family: 'Comic Sans MS', cursive, sans-serif;
}

p {
  margin: 5px 0;
  font-size: 14px;
  line-height: 1.4;
}
</style>
