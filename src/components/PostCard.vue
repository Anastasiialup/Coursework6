<template>
  <div class="card post-card">
    <div class="post-header">
      <h4>{{ post.title }}</h4>
      <div v-if="isAdmin">
        <button @click="$emit('edit-post', post)">✏️</button>
        <button @click="$emit('delete-post', post.id)">🗑️</button>
      </div>
    </div>
    <p>{{ post.content }}</p>
    <small>Опубліковано: {{ post.date }}</small>
  </div>
</template>

<script>
export default {
  name: "PostCard",
  props: {
    post: Object,
    isAdmin: Boolean
  }
};
</script>

<style scoped>
.post-card .post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.post-card button {
  background: none;
  border: none;
  cursor: pointer;
  margin-left: 6px;
  font-size: 16px;
}
</style>
