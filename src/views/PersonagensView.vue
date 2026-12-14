
<template>
  <main class="personagens">
    <h1>Personagens</h1>

    <p>
      Conheça os participantes, dummies e mestres dos andares
      de Your Turn To Die.
    </p>

    <div class="filters">
      <input
        v-model="store.searchQuery"
        type="text"
        placeholder="Pesquisar personagem..."
      />

      <select v-model="selectedGroup">
        <option value="todos">Todos os grupos</option>
        <option value="participante">Participantes</option>
        <option value="dummy">Dummies</option>
        <option value="mestre">Mestres dos andares</option>
        <option value="outro">Outros</option>
      </select>

      <label>
        <input
          v-model="showSpoilers"
          type="checkbox"
        />
        Mostrar personagens com spoilers
      </label>

      <label>
        <input
          v-model="onlyFavorites"
          type="checkbox"
        />
        Mostrar apenas favoritos
      </label>
    </div>

    <div class="character-grid">
      <CharacterCard
        v-for="character in filteredCharacters"
        :key="character.id"
        :character="character"
        :favorite="store.isFavorite(character.id)"
        @toggle-favorite="store.toggleFavorite"
      />
    </div>

    <p v-if="filteredCharacters.length === 0">
      Nenhum personagem encontrado.
    </p>
  </main>
</template>

<script>
import { ref, computed } from 'vue'
import CharacterCard from '../components/CharacterCard.vue'
import { personagensData } from '../data/personagensData'
import { usePersonagemStore } from '../stores/usePersonagemStore'

export default {
  name: 'PersonagensView',

  components: {
    CharacterCard
  },

  setup() {
    const store = usePersonagemStore()

    const selectedGroup = ref('todos')
    const showSpoilers = ref(false)
    const onlyFavorites = ref(false)

    const filteredCharacters = computed(() => {
      return personagensData.filter(character => {
        const matchesSearch = character.nome
          .toLowerCase()
          .includes(store.searchQuery.toLowerCase())

        const matchesGroup =
          selectedGroup.value === 'todos' ||
          character.grupo === selectedGroup.value

        const matchesSpoilers =
          showSpoilers.value || !character.spoiler

        const matchesFavorites =
          !onlyFavorites.value ||
          store.isFavorite(character.id)

        return (
          matchesSearch &&
          matchesGroup &&
          matchesSpoilers &&
          matchesFavorites
        )
      })
    })

    return {
      store,
      selectedGroup,
      showSpoilers,
      onlyFavorites,
      filteredCharacters
    }
  }
}
</script>

<style scoped>

.personagens {
  color: #d8c4c8;
  padding: 30px;
}

.personagens h1 {
  text-align: center;
  color: #d34a4a;
  margin-bottom: 10px;
}

.personagens > p {
  text-align: center;
  color: #c09ba2;
}

.filters {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin: 30px 0;
}

.filters input,
.filters select {
  padding: 10px;
  background: #1b1215;
  color: #e2cbd0;
  border: 1px solid #63343d;
  border-radius: 3px;
}

.filters input::placeholder {
  color: #a7838a;
}

.filters input:focus,
.filters select:focus {
  outline: 1px solid #b34b5a;
  border-color: #b34b5a;
}

.filters label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 13px;
  color: #d49ba3;
}

.filters input[type="checkbox"] {
  accent-color: #d34a4a;
}

.character-grid {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}

</style>
