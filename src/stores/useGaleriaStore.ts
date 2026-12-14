
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

interface GallerySettings {
  favorites: string[]
  category: string
  includeSpoilers: boolean
}

function loadSettings(): GallerySettings {
  try {
    const saved = localStorage.getItem('yttd-galeria')

    return saved
      ? JSON.parse(saved)
      : {
          favorites: [],
          category: 'Todas',
          includeSpoilers: false
        }
  } catch {
    return {
      favorites: [],
      category: 'Todas',
      includeSpoilers: false
    }
  }
}

export const useGaleriaStore = defineStore('galeria', () => {
  const saved = loadSettings()

  const favorites = ref<string[]>(saved.favorites)
  const category = ref(saved.category)
  const searchQuery = ref('')
  const includeSpoilers = ref(saved.includeSpoilers)

  function setCategory(newCategory: string) {
    category.value = newCategory
  }

  function toggleSpoilers() {
    includeSpoilers.value = !includeSpoilers.value
  }

  function toggleFavorite(id: string) {
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter(
        image => image !== id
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
    [favorites, category, includeSpoilers],
    () => {
      localStorage.setItem(
        'yttd-galeria',
        JSON.stringify({
          favorites: favorites.value,
          category: category.value,
          includeSpoilers: includeSpoilers.value
        })
      )
    },
    { deep: true }
  )

  return {
    favorites,
    category,
    searchQuery,
    includeSpoilers,
    setCategory,
    toggleSpoilers,
    toggleFavorite,
    isFavorite,
    clearFavorites
  }
})
