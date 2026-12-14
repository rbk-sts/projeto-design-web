
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

function loadFavorites(): string[] {
  try {
    const saved = localStorage.getItem('yttd-personagens')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export const usePersonagemStore = defineStore('personagens', () => {
  const favorites = ref<string[]>(loadFavorites())
  const searchQuery = ref('')

  function toggleFavorite(id: string) {
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter(
        character => character !== id
      )
    } else {
      favorites.value.push(id)
    }
  }

  function isFavorite(id: string) {
    return favorites.value.includes(id)
  }

  function clearFavorites() {
    favorites.value = []
  }

  watch(
    favorites,
    (newFavorites) => {
      localStorage.setItem(
        'yttd-personagens',
        JSON.stringify(newFavorites)
      )
    },
    { deep: true }
  )

  return {
    favorites,
    searchQuery,
    toggleFavorite,
    isFavorite,
    clearFavorites
  }
})
