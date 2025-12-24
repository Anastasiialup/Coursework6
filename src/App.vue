<template>
  <div class="app-layout">
    <!-- HEADER -->
    <header class="header header-big">
      <h1 class="logo-big">
        ~ТВІЙ СТУДЕНТСЬКИЙ ГУРТОЖИТОК~
      </h1>
      <p class="subtitle">
        "Житомирська політехніка"
      </p>
    </header>

    <!-- MAIN -->
    <div class="main">
      <!-- SIDEBAR -->
      <aside class="sidebar">
        <router-link to="/">🏠 Головна</router-link>
        <router-link to="/board">📌 Дошка</router-link>
        <router-link to="/about">ℹ️ Про нас</router-link>
        <router-link to="/student">🎓 Студенту</router-link>
        <router-link to="/rooms">🛏 Кімнати</router-link>
        <router-link to="/students">📓 Облік</router-link>
        <router-link to="/profile">👤 Профіль</router-link>
      </aside>

      <!-- CONTENT -->
      <main class="content">
        <router-view />
      </main>
    </div>

    <!-- FOOTER -->
    <footer class="footer">
      © 2025 Житомирська політехніка · Студентський гуртожиток
    </footer>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap');

.logo-big {
  font-family: 'Comic Neue', 'Comic Sans MS', cursive;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  margin: 0;
}

.subtitle {
  font-size: 14px;
  opacity: 0.9;
  letter-spacing: 0.5px;
}
</style>
<script setup lang="ts">
</script>
