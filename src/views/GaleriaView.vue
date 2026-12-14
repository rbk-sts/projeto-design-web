
<template>
  <main class="galeria">
    <h1>Galeria</h1>
    <p>Explore sprites e cenários de Your Turn To Die.</p>

    <div class="gallery-filters">
      <input
        v-model="search"
        placeholder="Pesquisar imagem..."
      >

      <select v-model="category">
        <option value="Todas">Todas as categorias</option>
        <option value="Sprites">Sprites</option>
        <option value="Cenários">Cenários</option>
      </select>

      <select v-model="personagem">
        <option value="Todos">Todos os personagens</option>

        <option
          v-for="nome in personagens"
          :key="nome"
          :value="nome"
        >
          {{ nome }}
        </option>
      </select>

      <label>
        <input type="checkbox" v-model="showSpoilers">
        Mostrar spoilers
      </label>
    </div>

    <p class="image-count">
      {{ filteredImages.length }} imagens encontradas
    </p>

    <div class="gallery-grid">
      <GalleryCard
        v-for="image in filteredImages"
        :key="image.id"
        :image="image"
      />
    </div>

    <p v-if="filteredImages.length === 0">
      Nenhuma imagem encontrada.
    </p>
  </main>
</template>

<script>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import GalleryCard from '../components/GalleryCard.vue'
import { imagensGaleria } from '../data/galeriaData'

export default {
  name: 'GaleriaView',
  components: { GalleryCard },

  setup() {
    const route = useRoute()

    // Recupera os filtros enviados pela página de personagens
    const search = ref('')

    const category = ref(
      typeof route.query.categoria === 'string'
        ? route.query.categoria
        : 'Todas'
    )

    const personagem = ref(
      typeof route.query.personagem === 'string'
        ? route.query.personagem
        : 'Todos'
    )

    const showSpoilers = ref(false)

    // Lista os personagens disponíveis na galeria
    const personagens = computed(() =>
      [...new Set(
        imagensGaleria
          .filter(image => image.categoria === 'Sprites')
          .map(image => image.personagem)
      )].sort()
    )

    // Aplica todos os filtros
    const filteredImages = computed(() =>
      imagensGaleria.filter(image => {
        const matchesSearch =
          `${image.titulo} ${image.personagem}`
            .toLowerCase()
            .includes(search.value.toLowerCase())

        const matchesCategory =
          category.value === 'Todas' ||
          image.categoria === category.value

        const matchesCharacter =
          personagem.value === 'Todos' ||
          image.personagem === personagem.value

        const matchesSpoiler =
          showSpoilers.value || !image.spoiler

        return (
          matchesSearch &&
          matchesCategory &&
          matchesCharacter &&
          matchesSpoiler
        )
      })
    )
    return {
      search,
      category,
      personagem,
      personagens,
      showSpoilers,
      filteredImages
    }
  }
}
</script>

<style scoped>

.galeria {
  color: #d8c4c8;
}

.galeria h1 {
  margin-bottom: 10px;
  color: #d34a4a;
}

.galeria > p {
  color: #c09ba2;
}

.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 25px 0;
  align-items: center;
}

.gallery-filters input:not([type="checkbox"]),
.gallery-filters select {
  padding: 10px;
  background: #1b1215;
  color: #e2cbd0;
  border: 1px solid #63343d;
  border-radius: 3px;
  accent-color: #b83c4b;
}

.gallery-filters input:focus,
.gallery-filters select:focus {
  outline: 1px solid #b34b5a;
  border-color: #b34b5a;
}

.gallery-filters input::placeholder {
  color: #a7838a;
}

.gallery-filters label {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #d49ba3;
}

.gallery-filters input[type="checkbox"] {
  accent-color: #b83c4b;
  cursor: pointer;
}

.image-count {
  color: #d16b79;
  margin-bottom: 15px;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 18px;
}

@media (max-width: 600px) {
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
