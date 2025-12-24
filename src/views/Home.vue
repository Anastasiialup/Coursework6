<template>
  <div class="home">
    <section class="hero card">
      <div class="hero-text">
        <h1>Студентський гуртожиток<br>Житомирської політехніки</h1>
        <p>
          Інформаційна система управління студентським гуртожитком.
          Тут ви можете переглядати оголошення, подавати заявки,
          бронювати спільні кімнати та керувати проживанням.
        </p>
      </div>

      <div class="hero-image">
        <img
          src="https://www.chnu.edu.ua/media/3akbrvbj/unnamed-1.jpg?rmode=max&width=1920&height=1440"
          alt="Гуртожиток Житомирської політехніки"
        />
      </div>
    </section>

    <section class="features">
      <div class="card feature">
        <h3>🏠 Проживання</h3>
        <p>
          Управління кімнатами, мешканцями та кількістю вільних місць
          у гуртожитку.
        </p>
      </div>

      <div class="card feature">
        <h3>🛠 Заявки майстру</h3>
        <p>
          Подання заявок на ремонт та контроль статусу їх виконання.
        </p>
      </div>

      <div class="card feature">
        <h3>📅 Бронювання</h3>
        <p>
          Онлайн-бронювання спільних кімнат для навчання та заходів.
        </p>
      </div>

      <div class="card feature">
        <h3>💳 Оплата</h3>
        <p>
          Перегляд та оплата проживання в гуртожитку.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

/* ===== HERO ===== */
.hero {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 24px;
  align-items: center;
}

.hero-text h1 {
  font-size: 28px;
  margin-bottom: 12px;
}

.hero-text p {
  font-size: 15px;
  color: #5a3e2b;
}

.hero-image img {
  width: 100%;
  border-radius: 14px;
  object-fit: cover;
  box-shadow: 0 8px 20px rgba(90, 62, 43, 0.25);
}

/* ===== FEATURES ===== */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.feature h3 {
  margin-top: 0;
  margin-bottom: 8px;
}

.feature p {
  font-size: 14px;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .hero-text h1 {
    font-size: 24px;
  }
}
</style>
