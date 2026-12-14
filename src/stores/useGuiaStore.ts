
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { RotaYabusame, RotaKannaShin } from '@/data/guiaData'

const STORAGE_KEY = 'yttd-guia-rotas'

function carregarRotas() {
  try {
    const dados = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')

    return {
      rotaYabusame: ['reko', 'alice'].includes(dados.rotaYabusame)
        ? dados.rotaYabusame as RotaYabusame
        : null,

      rotaKannaShin: ['kanna', 'shin'].includes(dados.rotaKannaShin)
        ? dados.rotaKannaShin as RotaKannaShin
        : null,
    }
  } catch {
    return {
      rotaYabusame: null,
      rotaKannaShin: null,
    }
  }
}

export const useGuiaStore = defineStore('guia', () => {
  const inicial = carregarRotas()

  const rotaYabusame = ref<RotaYabusame>(inicial.rotaYabusame)
  const rotaKannaShin = ref<RotaKannaShin>(inicial.rotaKannaShin)

  function definirRotaYabusame(rota: RotaYabusame) {
    rotaYabusame.value = rota
  }

  function definirRotaKannaShin(rota: RotaKannaShin) {
    rotaKannaShin.value = rota
  }

  function reiniciarRotas() {
    rotaYabusame.value = null
    rotaKannaShin.value = null
  }

  watch(
    [rotaYabusame, rotaKannaShin],
    ([yabusame, kannaShin]) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        rotaYabusame: yabusame,
        rotaKannaShin: kannaShin,
      }))
    }
  )

  return {
    rotaYabusame,
    rotaKannaShin,
    definirRotaYabusame,
    definirRotaKannaShin,
    reiniciarRotas,
  }
})
