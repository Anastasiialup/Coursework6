<template>
  <div class="content">
    <h2>Кімнати гуртожитку</h2>

    <table>
      <thead>
      <tr>
        <th>Поверх</th>
        <th>Номер</th>
        <th>Місць</th>
        <th class="occupants-col">Мешканці</th>
        <th>Оплата</th>
        <th>Дії</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="room in rooms" :key="room.id">
        <td>
          <input type="number" v-model.number="room.floor" @change="updateRoom(room)" />
        </td>
        <td>
          <input type="number" v-model.number="room.number" @change="updateRoom(room)" />
        </td>
        <td>
          <input type="number" v-model.number="room.capacity" @change="updateRoom(room)" />
        </td>
        <td class="occupants-col">
          <input type="text" v-model="room.occupantsStr" @change="updateOccupants(room)" />
        </td>
        <td>
          <input type="text" v-model="room.paymentsStr" @change="updatePayments(room)" />
        </td>
        <td>
          <button @click="deleteRoom(room.id)">Видалити</button>
        </td>
      </tr>
      </tbody>
    </table>

    <!-- Додати кімнату -->
    <div class="add-room-btn">
      <button @click="addRoom">Додати кімнату</button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import db from "../services/databaseService";

let rooms = reactive(
  db.get("rooms").map(r => ({
    ...r,
    occupantsStr: r.occupants.join(", "),
    paymentsStr: r.payments.join(", ")
  }))
);

const saveRooms = () => {
  db.save("rooms", rooms.map(r => ({
    id: r.id,
    floor: r.floor,
    number: r.number,
    capacity: r.capacity,
    occupants: r.occupants,
    payments: r.payments
  })));
};

const updateRoom = (room) => saveRooms();

const updateOccupants = (room) => {
  room.occupants = room.occupantsStr.split(",").map(s => s.trim()).filter(Boolean);
  saveRooms();
};

const updatePayments = (room) => {
  room.payments = room.paymentsStr.split(",").map(s => s.trim()).filter(Boolean);
  saveRooms();
};

const deleteRoom = (id) => {
  if(confirm("Видалити кімнату?")) {
    const index = rooms.findIndex(r => r.id === id);
    if(index !== -1) {
      rooms.splice(index,1);
      saveRooms();
    }
  }
};

const addRoom = () => {
  const newRoom = {
    id: Date.now().toString(),
    floor: 1,
    number: 0,
    capacity: 2,
    occupants: [],
    payments: [],
    occupantsStr: "",
    paymentsStr: ""
  };
  rooms.push(newRoom);
  saveRooms();
};
</script>

<style scoped>
/* Ширше поле для мешканців */
.occupants-col {
  width: 250px;
}

/* Кнопка додати кімнату під таблицею */
.add-room-btn {
  margin-top: 20px;
  text-align: left;
}
</style>
