
<template>
  <article class="character-card">
    <img
      v-if="character.imagem"
      :src="character.imagem"
      :alt="character.nome"
      class="character-image"
    />

    <div class="character-info">
      <h3>{{ character.nome }}</h3>

      <span class="character-group">
        {{ character.grupo }}
      </span>

      <p class="description">
        {{ character.descricao }}
      </p>

      <div class="extra-info">
        <p v-if="character.ocupacao">
          <strong>Ocupação:</strong>
          {{ character.ocupacao }}
        </p>

        <p v-if="character.personalidade">
          <strong>Personalidade:</strong>
          {{ character.personalidade }}
        </p>

        <p v-if="character.relacoes">
          <strong>Relações:</strong>
          {{ character.relacoes }}
        </p>
      </div>

      <div class="card-actions">
        <button
          class="favorite-button"
          @click="$emit('toggle-favorite', character.id)"
        >
          {{ favorite ? '★ Favorito' : '☆ Favoritar' }}
        </button>

        <RouterLink
          class="sprites-button"
          :to="{
            path: '/galeria',
            query: {
              categoria: 'Sprites',
              personagem: character.id
            }
          }"
        >
          Ver sprites
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'CharacterCard',

  components: {
    RouterLink
  },

  props: {
    character: {
      type: Object,
      required: true
    },

    favorite: {
      type: Boolean,
      default: false
    }
  },

  emits: ['toggle-favorite']
}
</script>

<style scoped>

.character-card {
  width: 260px;
  background: #1b1215;
  color: #d8c4c8;
  border: 1px solid #63343d;
  padding: 15px;
  text-align: center;
  display: flex;
  flex-direction: column;
  transition: border-color 0.2s, transform 0.2s, background 0.2s;
}

.character-card:hover {
  background: #241519;
  border-color: #b34b5a;
  transform: translateY(-3px);
}

.character-image {
  width: 100%;
  height: 230px;
  object-fit: contain;
}

.character-info h3 {
  margin: 12px 0 5px;
  font-size: 19px;
  color: #e07883;
}

.character-group {
  display: inline-block;
  color: #d34a4a;
  font-size: 12px;
  text-transform: capitalize;
  margin-bottom: 12px;
}

.character-info p {
  font-size: 13px;
  color: #c9b2b8;
  line-height: 1.6;
  margin-bottom: 10px;
}

.extra-info {
  text-align: left;
  border-top: 1px solid #63343d;
  padding-top: 12px;
  margin-top: 12px;
  color: #c9b2b8;
}

.extra-info strong {
  color: #e07883;
}

.card-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
  padding-top: 12px;
}

.favorite-button,
.sprites-button {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 9px;
  background: #291519;
  color: #e8c5ca;
  border: 1px solid #80404b;
  text-decoration: none;
  cursor: pointer;
  font-family: 'Yuzu PenJi', serif;
  font-size: 14px;
  transition: background 0.2s, border-color 0.2s;
}

.favorite-button:hover,
.sprites-button:hover {
  background: #762d38;
  border-color: #d45b69;
  color: white;
}

</style>
