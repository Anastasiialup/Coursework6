<template>
  <div class="content">
    <h2>Студенту</h2>

    <!-- Заявка майстру -->
    <div class="card">
      <h3>Заявка майстру</h3>
      <textarea v-model="maintenanceDesc" placeholder="Номер кімнати, опис проблеми"></textarea>
      <button @click="submitMaintenance">Надіслати</button>
    </div>

    <!-- Бронювання спільної кімнати -->
    <div class="card">
      <h3>Бронювання спільної кімнати</h3>

      <label>Виберіть кімнату:</label>
      <select v-model="selectedRoom">
        <option disabled value="">Оберіть кімнату</option>
        <option v-for="room in rooms" :key="room">{{ room }}</option>
      </select>

      <label>Дата:</label>
      <input type="date" v-model="selectedDate" />

      <label>Час від:</label>
      <input type="time" v-model="startTime" />

      <label>Час до:</label>
      <input type="time" v-model="endTime" />

      <button @click="bookRoom">Забронювати</button>
    </div>

    <!-- Оплата гуртожитку -->
    <div class="card">
      <h3>Оплата гуртожитку</h3>
      <button @click="payDorm">Оплатити</button>
    </div>
  </div>
</template>

<script setup>
import db from "../services/databaseService";
import { ref } from "vue";

// Заявка майстру
const maintenanceDesc = ref("");

// Список кімнат для бронювання
const rooms = ["Пральня", "Спортзал", "Ванна", "Кімната відпочинку"];
const selectedRoom = ref("");
const selectedDate = ref("");
const startTime = ref("");
const endTime = ref("");

// Методи
const submitMaintenance = () => {
  if(!maintenanceDesc.value) {
    alert("Введіть опис проблеми");
    return;
  }
  let requests = db.get("maintenance") || [];
  requests.push({
    id: Date.now(),
    description: maintenanceDesc.value,
    status: "Нова",
    createdAt: new Date().toISOString()
  });
  db.save("maintenance", requests);
  maintenanceDesc.value = "";
  alert("Заявка надіслана майстру");
};

const bookRoom = () => {
  if(!selectedRoom.value || !selectedDate.value || !startTime.value || !endTime.value) {
    alert("Заповніть усі поля для бронювання");
    return;
  }
  if(startTime.value >= endTime.value){
    alert("Час початку має бути менше часу закінчення");
    return;
  }
  let bookings = db.get("bookings") || [];
  bookings.push({
    id: Date.now(),
    room: selectedRoom.value,
    date: selectedDate.value,
    startTime: startTime.value,
    endTime: endTime.value
  });
  db.save("bookings", bookings);
  selectedRoom.value = "";
  selectedDate.value = "";
  startTime.value = "";
  endTime.value = "";
  alert("Кімната заброньована");
};

const payDorm = () => {
  alert("Оплата успішна (мок)");
};
</script>

<style scoped>
.card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 18px;
  margin-bottom: 20px;
  box-shadow: 0 4px 12px rgba(90, 62, 43, 0.12);
}

label {
  display: block;
  margin-top: 10px;
  margin-bottom: 4px;
  font-weight: 600;
}

input, select, textarea {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--brown-light);
  margin-bottom: 10px;
}
</style>
