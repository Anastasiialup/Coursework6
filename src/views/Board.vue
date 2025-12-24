<template>
  <div class="content">
    <h2>Дошка оголошень</h2>

    <!-- Форма додавання оголошень (тільки адмін) -->
    <PostForm v-if="user.role === 'admin'" @new-post="addPost" :editingPost="editingPost" @update-post="updatePost" />

    <!-- Список оголошень -->
    <div v-for="post in posts" :key="post.id">
      <PostCard
        :post="post"
        :isAdmin="user.role === 'admin'"
        @edit-post="startEditing"
        @delete-post="deletePost"
      />
    </div>

    <!-- Графік чергувань -->
    <h3>Графік чергувань кімнат (Січень)</h3>
    <table>
      <thead>
      <tr>
        <th>Дата</th>
        <th>Кімната</th>
        <th>Студент</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="item in schedule" :key="item.date + item.room">
        <td>{{ item.date }}</td>
        <td>{{ item.room }}</td>
        <td>{{ item.student }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import PostForm from "@/components/PostForm.vue";
import PostCard from "@/components/PostCard.vue";

export default {
  name: "Board",
  components: { PostForm, PostCard },
  data() {
    return {
      user: {
        role: "admin" // "student" або "admin"
      },
      posts: [],
      schedule: [
        { date: "2025-01-01", room: "101", student: "Іваненко Петро" },
        { date: "2025-01-01", room: "102", student: "Сидоренко Марія" },
        { date: "2025-01-02", room: "101", student: "Ковальчук Олексій" },
        { date: "2025-01-02", room: "103", student: "Левченко Андрій" },
        { date: "2025-01-03", room: "102", student: "Петренко Сергій" }
      ],
      editingPost: null
    };
  },
  mounted() {
    // Завантажуємо пости з localStorage при старті
    const savedPosts = localStorage.getItem("posts");
    if (savedPosts) this.posts = JSON.parse(savedPosts);
  },
  methods: {
    saveToLocalStorage() {
      localStorage.setItem("posts", JSON.stringify(this.posts));
    },
    addPost(post) {
      this.posts.unshift(post);
      this.saveToLocalStorage();
    },
    deletePost(id) {
      if (confirm("Видалити оголошення?")) {
        this.posts = this.posts.filter(p => p.id !== id);
        this.saveToLocalStorage();
      }
    },
    startEditing(post) {
      this.editingPost = { ...post };
    },
    updatePost(updatedPost) {
      const index = this.posts.findIndex(p => p.id === updatedPost.id);
      if (index !== -1) this.posts.splice(index, 1, updatedPost);
      this.editingPost = null;
      this.saveToLocalStorage();
    }
  }
};
</script>
