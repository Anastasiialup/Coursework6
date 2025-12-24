<template>
  <div class="card post-form">
    <h3>{{ editingPost ? "Редагувати оголошення" : "Додати оголошення" }}</h3>
    <input v-model="title" placeholder="Заголовок" />
    <textarea v-model="content" placeholder="Текст оголошення"></textarea>
    <button @click="submitPost">{{ editingPost ? "Оновити" : "Опублікувати" }}</button>
  </div>
</template>

<script>
export default {
  name: "PostForm",
  props: ["editingPost"],
  emits: ["new-post", "update-post"],
  data() {
    return {
      title: "",
      content: ""
    };
  },
  watch: {
    editingPost: {
      immediate: true,
      handler(post) {
        if (post) {
          this.title = post.title;
          this.content = post.content;
        } else {
          this.title = "";
          this.content = "";
        }
      }
    }
  },
  methods: {
    submitPost() {
      if (!this.title || !this.content) {
        alert("Заповніть заголовок та текст оголошення");
        return;
      }
      if (this.editingPost) {
        this.$emit("update-post", { ...this.editingPost, title: this.title, content: this.content });
      } else {
        const post = {
          id: Date.now(),
          title: this.title,
          content: this.content,
          date: new Date().toISOString().split("T")[0]
        };
        this.$emit("new-post", post);
      }
      this.title = "";
      this.content = "";
    }
  }
};
</script>
