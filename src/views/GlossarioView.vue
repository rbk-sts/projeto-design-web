
<template>
  <main class="glossario">
    <header class="glossario-header">
      <h1>Glossario</h1>
      <p>
        Conheça os termos, conceitos e expressões do universo
        de Your Turn To Die.
      </p>
    </header>

    <section class="glossario-controls">
      <input
        v-model="pesquisa"
        type="text"
        placeholder="Pesquisar termo..."
        aria-label="Pesquisar termos"
      >

      <select v-model="categoria" aria-label="Filtrar por categoria">
        <option
          v-for="item in categoriasGlossario"
          :key="item"
          :value="item"
        >
          {{ item }}
        </option>
      </select>

      <label class="spoiler-toggle">
        <input
          v-model="mostrarSpoilers"
          type="checkbox"
        >
        Mostrar spoilers
      </label>
    </section>

    <section class="termos-grid">
      <article
        v-for="termo in termosFiltrados"
        :key="termo.id"
        class="termo-card"
      >
        <div class="termo-info">
          <span class="termo-categoria">
            {{ termo.categoria }}
          </span>

          <span v-if="termo.spoiler" class="termo-spoiler">
            Spoiler
          </span>
        </div>

        <h2>{{ termo.nome }}</h2>
        <p>{{ termo.descricao }}</p>
      </article>

      <p v-if="termosFiltrados.length === 0" class="sem-resultados">
        Nenhum termo encontrado.
      </p>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import {
  termosGlossario,
  categoriasGlossario
} from '../data/glossarioData'

const pesquisa = ref('')
const categoria = ref('Todas')

const mostrarSpoilers = ref(
  localStorage.getItem('yttd-glossario-spoilers') === 'true'
)

watch(mostrarSpoilers, (valor) => {
  localStorage.setItem('yttd-glossario-spoilers', String(valor))
})

const termosFiltrados = computed(() => {
  const busca = pesquisa.value.toLowerCase().trim()

  return termosGlossario.filter((termo) => {
    const correspondePesquisa =
      termo.nome.toLowerCase().includes(busca) ||
      termo.descricao.toLowerCase().includes(busca)

    const correspondeCategoria =
      categoria.value === 'Todas' ||
      termo.categoria === categoria.value

    const correspondeSpoiler =
      mostrarSpoilers.value || !termo.spoiler

    return (
      correspondePesquisa &&
      correspondeCategoria &&
      correspondeSpoiler
    )
  })
})
</script>

<style scoped>

.glossario {
  width: 100%;
  color: #d8c4c8;
}

.glossario-header {
  margin-bottom: 30px;
}

.glossario-header h1 {
  color: #d34a4a;
  margin-bottom: 10px;
}

.glossario-header p {
  color: #c09ba2;
  line-height: 1.7;
}

.glossario-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
}

.glossario-controls input[type="text"] {
  flex: 1;
  min-width: 180px;
}

.glossario-controls input,
.glossario-controls select {
  background: #1b1215;
  color: #e2cbd0;
  border: 1px solid #63343d;
  padding: 10px;
  border-radius: 3px;
}

.glossario-controls input::placeholder {
  color: #a7838a;
}

.glossario-controls input:focus,
.glossario-controls select:focus {
  outline: 1px solid #b34b5a;
  border-color: #b34b5a;
}

.spoiler-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #d49ba3;
  cursor: pointer;
}

.spoiler-toggle input {
  accent-color: #d34a4a;
}

.termos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 18px;
}

.termo-card {
  padding: 20px;
  background: #1b1215;
  border: 1px solid #63343d;
  border-radius: 3px;
  transition: border-color 0.2s, background 0.2s;
}

.termo-card:hover {
  background: #241519;
  border-color: #a34c5c;
}

.termo-info {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 0.8rem;
}

.termo-categoria {
  color: #d49ba3;
}

.termo-spoiler {
  color: #e56b75;
  border-left: 1px solid #63343d;
  padding-left: 8px;
}

.termo-card h2 {
  color: #d86a75;
  margin-bottom: 10px;
}

.termo-card p {
  color: #c9b2b8;
  line-height: 1.6;
}

.sem-resultados {
  grid-column: 1 / -1;
  text-align: center;
  padding: 30px;
  color: #c97880;
}

</style>
