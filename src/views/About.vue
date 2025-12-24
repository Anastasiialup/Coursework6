<template>
  <div class="content">
    <h2>Про гуртожиток Житомирської Політехніки</h2>
    <p>Наш гуртожиток забезпечує комфортне проживання студентів із усіма необхідними умовами для навчання та дозвілля.</p>

    <!-- Інформація про гуртожиток -->
    <div class="card">
      <h3>Основна інформація</h3>
      <p><strong>Адреса:</strong> м. Житомир, вул. Черняховського, 103</p>
      <p><strong>Години роботи:</strong> Пн–Нд, 08:00–22:00</p>
      <p><strong>Телефон:</strong> <a href="tel:+380671234567">+380 67 123 45 67</a></p>
      <p><strong>Email:</strong> <a href="mailto:dorm@ztu.edu.ua">dorm@ztu.edu.ua</a></p>
    </div>

    <!-- Карточки персоналу -->
    <h3>Персонал гуртожитку</h3>
    <div class="staff-cards">
      <div class="card" v-for="person in staff" :key="person.id">
        <h4>{{ person.name }}</h4>
        <p><strong>Посада:</strong> {{ person.position }}</p>
        <p><strong>Телефон:</strong> <a :href="'tel:' + person.phone">{{ person.phone }}</a></p>
        <p><strong>Email:</strong> <a :href="'mailto:' + person.email">{{ person.email }}</a></p>
      </div>
    </div>

    <!-- Вахтери -->
    <h3>Вахтери та графік роботи</h3>
    <div class="staff-cards">
      <div class="card" v-for="guard in guards" :key="guard.id">
        <h4>{{ guard.name }}</h4>
        <p><strong>Графік роботи:</strong> {{ guard.schedule }}</p>
        <p><strong>Телефон:</strong> <a :href="'tel:' + guard.phone">{{ guard.phone }}</a></p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "About",
  data() {
    return {
      staff: [
        {
          id: 1,
          name: "Іваненко Петро",
          position: "Директор гуртожитку",
          phone: "+380671234567",
          email: "ivanenko@ztu.edu.ua"
        },
        {
          id: 2,
          name: "Сидоренко Марія",
          position: "Завідуюча господарством",
          phone: "+380671234568",
          email: "sidorenko@ztu.edu.ua"
        },
        {
          id: 3,
          name: "Ковальчук Олексій",
          position: "Майстер",
          phone: "+380671234569",
          email: "kovalchuk@ztu.edu.ua"
        }
      ],
      guards: [
        { id: 1, name: "Петренко Сергій", schedule: "Пн-Пт 08:00-16:00", phone: "+380671234570" },
        { id: 2, name: "Кравченко Ірина", schedule: "Пн-Пт 16:00-00:00", phone: "+380671234571" },
        { id: 3, name: "Левченко Андрій", schedule: "Сб-Нд 08:00-20:00", phone: "+380671234572" },
        { id: 4, name: "Грищенко Оксана", schedule: "Сб-Нд 20:00-08:00", phone: "+380671234573" }
      ]
    };
  }
};
</script>

<style scoped>
.staff-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 20px;
}

.card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 4px 12px rgba(90, 62, 43, 0.15);
  flex: 1 1 250px;
}

.card h3, .card h4 {
  margin-top: 0;
  color: var(--brown-dark);
}

.card p {
  margin: 4px 0;
  font-size: 14px;
}

.card a {
  color: var(--accent);
  text-decoration: none;
}

.card a:hover {
  text-decoration: underline;
}
</style>
