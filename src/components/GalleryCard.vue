
<template>
  <article class="gallery-card">
    <div class="image-container">
      <img :src="image.src" :alt="image.titulo" loading="lazy">
    </div>

    <div class="gallery-info">
      <h3>{{ image.personagem }}</h3>
      <p>{{ image.titulo }}</p>

      <span v-if="image.spoiler" class="spoiler-label">
        ⚠ Spoiler
      </span>
    </div>
  </article>
</template>

<script>
export default {
  name: 'GalleryCard',
  props: {
    image: {
      type: Object,
      required: true
    }
  }
}
</script>

<style scoped>
.gallery-card {
  background: #1b1719;
  border: 1px solid #493638;
  color: white;
  overflow: hidden;
  transition: .2s;
}

.gallery-card:hover {
  border-color: #b33c45;
  transform: translateY(-3px);
}

.image-container {
  height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #100d10;
  padding: 10px;
}

.image-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.gallery-info {
  padding: 12px;
}

.gallery-info h3 {
  color: #d87878;
  text-transform: capitalize;
}

.gallery-info p {
  color: #ccc;
  font-size: 13px;
}

.spoiler-label {
  display: inline-block;
  margin-top: 8px;
  color: #e3b45b;
  font-size: 12px;
}
</style>
