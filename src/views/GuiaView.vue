
<template>
  <main class="guia">
    <header class="guia-header">
      <h1>Guia</h1>
      <p>
        Walkthrough completo de Your Turn To Die.
        Acompanhe os capitulos, resolva os puzzles e descubra
        os caminhos disponiveis durante a historia.
      </p>
    </header>

    <nav class="capitulos-nav">
      <button
        v-for="capitulo in capitulosGuia"
        :key="capitulo.id"
        :class="{ ativo: capituloAtual === capitulo.id }"
        @click="capituloAtual = capitulo.id"
      >
        {{ capitulo.titulo }}
      </button>
    </nav>

    <article v-if="capituloSelecionado" class="capitulo-conteudo">
      <header class="capitulo-header">
        <h2>{{ capituloSelecionado.titulo }}</h2>
        <p>{{ capituloSelecionado.descricao }}</p>
      </header>

      <GuiaSection
        v-for="(bloco, index) in blocosVisiveis"
        :key="`${capituloAtual}-${index}`"
        :bloco="bloco"
      />
    </article>

    <footer class="guia-footer">
      <p>Guia baseado nos walkthroughs de VGperson e da comunidade.</p>
      <p>Alguns eventos e escolhas podem variar dependendo da rota.</p>
    </footer>
  </main>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import GuiaSection from '@/components/GuiaSection.vue'
import { capitulosGuia } from '@/data/guiaData'
import { useGuiaStore } from '@/stores/useGuiaStore'

const guiaStore = useGuiaStore()
const capituloAtual = ref(capitulosGuia[0]?.id ?? '')

const capituloSelecionado = computed(() =>
  capitulosGuia.find(c => c.id === capituloAtual.value)
)

const blocosVisiveis = computed(() =>
  capituloSelecionado.value?.blocos.filter(bloco => {
    if (bloco.tipo !== 'secao' || !bloco.condicao) return true

    const { rotaYabusame, rotaKannaShin } = bloco.condicao

    return (
      (rotaYabusame === undefined || rotaYabusame === guiaStore.rotaYabusame) &&
      (rotaKannaShin === undefined || rotaKannaShin === guiaStore.rotaKannaShin)
    )
  }) ?? []
)
</script>

<style scoped>

.guia {
  width: min(1100px, 92%);
  margin: 0 auto;
  padding: 45px 0;
  color: #d8c4c8;
}

.guia-header,
.capitulo-header {
  margin-bottom: 35px;
}

.guia-header h1,
.capitulo-header h2 {
  color: #d86a75;
  margin-bottom: 12px;
}

.guia-header h1 {
  font-size: 2.5rem;
}

.capitulo-header h2 {
  font-size: 1.8rem;
  color: #e28b96;
}

.guia-header p,
.capitulo-header p {
  color: #c09ba2;
  line-height: 1.7;
}

.guia-header p {
  max-width: 750px;
}

.capitulos-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  padding: 15px 0;
  margin-bottom: 30px;
  border-block: 1px solid #63343d;
}

.capitulos-nav button {
  padding: 10px 14px;
  border: 1px solid #63343d;
  border-radius: 4px;
  background: #1b1215;
  color: #d0b0b7;
  cursor: pointer;
  transition: 0.2s;
}

.capitulos-nav button:hover {
  background: #392027;
  border-color: #b34b5a;
  color: #f0c4cb;
}

.capitulos-nav button.ativo {
  background: #762d38;
  border-color: #c45b68;
  color: #fff0f2;
}

.guia-footer {
  margin-top: 50px;
  padding-top: 20px;
  border-top: 1px solid #63343d;
  color: #a7838a;
  font-size: 0.8rem;
  line-height: 1.6;
}

</style>