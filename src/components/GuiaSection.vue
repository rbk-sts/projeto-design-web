
<template>
  <section class="guia-section">
    <template v-if="bloco.tipo === 'secao'">
      <header class="section-heading">
        <h2>{{ semAcentos(bloco.titulo) }}</h2>
        <p v-if="bloco.descricao">{{ semAcentos(bloco.descricao) }}</p>
      </header>

      <ul class="guia-topicos">
        <li
          v-for="topico in bloco.topicos"
          :key="topico.id"
          class="guia-topico"
        >
          <span
            v-if="topico.tipo"
            class="marcador"
            :class="`marcador-${topico.tipo}`"
          >
            {{ nomesMarcadores[topico.tipo] }}
          </span>

          <p>{{ semAcentos(topico.texto) }}</p>

          <div v-if="topico.detalhe" class="topico-detalhe">
            <button
              v-if="topico.tipo === 'spoiler' && !spoilersRevelados.includes(topico.id)"
              class="spoiler-button"
              @click="revelarSpoiler(topico.id)"
            >
              Revelar spoiler
            </button>

            <p v-else>{{ semAcentos(topico.detalhe) }}</p>
          </div>
        </li>
      </ul>
    </template>

    <div v-else class="decisao-container">
      <span class="marcador marcador-importante">Decisao importante</span>

      <h2>{{ semAcentos(bloco.titulo) }}</h2>
      <p class="decisao-pergunta">{{ semAcentos(bloco.pergunta) }}</p>

      <p v-if="bloco.explicacao" class="decisao-explicacao">
        {{ semAcentos(bloco.explicacao) }}
      </p>

      <div class="decisao-opcoes">
        <button
          v-for="opcao in bloco.opcoes"
          :key="opcao.valor"
          class="decisao-opcao"
          :class="{ selecionada: opcaoSelecionada(opcao.valor) }"
          @click="selecionarOpcao(opcao.valor)"
        >
          <strong>{{ semAcentos(opcao.texto) }}</strong>
          <span>{{ semAcentos(opcao.descricao) }}</span>
        </button>
      </div>

      <p v-if="rotaSelecionada" class="decisao-confirmacao">
        Escolha salva. Voce pode altera-la depois.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGuiaStore } from '@/stores/useGuiaStore'
import type {
  BlocoGuia,
  TipoMarcador,
} from '@/data/guiaData'

const props = defineProps<{ bloco: BlocoGuia }>()
const guiaStore = useGuiaStore()

const spoilersRevelados = ref<string[]>([])

const nomesMarcadores: Record<TipoMarcador, string> = {
  opcional: 'Opcional',
  aviso: 'Atencao',
  spoiler: 'Spoiler',
  importante: 'Importante',
}

const semAcentos = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const rotaSelecionada = computed(() => {
  if (props.bloco.tipo !== 'decisao') return false

  return props.bloco.rota === 'yabusame'
    ? guiaStore.rotaYabusame !== null
    : guiaStore.rotaKannaShin !== null
})

function revelarSpoiler(id: string) {
  if (!spoilersRevelados.value.includes(id)) {
    spoilersRevelados.value.push(id)
  }
}

function opcaoSelecionada(valor: string) {
  if (props.bloco.tipo !== 'decisao') return false

  return props.bloco.rota === 'yabusame'
    ? guiaStore.rotaYabusame === valor
    : guiaStore.rotaKannaShin === valor
}

function selecionarOpcao(valor: string) {
  if (props.bloco.tipo !== 'decisao') return

  if (props.bloco.rota === 'yabusame') {
    if (valor === 'reko' || valor === 'alice') {
      guiaStore.definirRotaYabusame(valor)
    }
  } else if (valor === 'kanna' || valor === 'shin') {
    guiaStore.definirRotaKannaShin(valor)
  }
}
</script>

<style scoped>
.guia-section {
  margin-bottom: 38px;
}

.section-heading {
  margin-bottom: 18px;
  padding-bottom: 10px;
  border-bottom: 1px solid #493039;
}

.section-heading h2,
.decisao-container h2 {
  color: #f0d9dc;
  font-size: 1.35rem;
  margin-bottom: 8px;
}

.section-heading p,
.decisao-explicacao {
  color: #aaa0a5;
  font-size: 0.9rem;
}

.guia-topicos {
  list-style: none;
  padding: 0;
  margin: 0;
}

.guia-topico {
  padding: 13px 16px;
  margin-bottom: 9px;
  background: #191619;
  border-left: 3px solid #493039;
  border-radius: 4px;
}

.guia-topico p {
  color: #d7cdd1;
  line-height: 1.65;
  margin: 0;
}

.marcador {
  display: inline-block;
  margin-bottom: 7px;
  padding: 3px 8px;
  border-radius: 3px;
  font-size: 0.7rem;
  font-weight: bold;
  text-transform: uppercase;
}

.marcador-opcional { color: #d6c38d; background: #403820; }
.marcador-aviso { color: #edaaaa; background: #4b252b; }
.marcador-spoiler { color: #c9a5d9; background: #38253f; }
.marcador-importante { color: #f0b2b2; background: #54272d; }

.topico-detalhe {
  margin-top: 10px;
}

.topico-detalhe p {
  color: #a99ba2;
  font-size: 0.9rem;
}

.spoiler-button {
  padding: 7px 12px;
  border: 1px solid #69404b;
  border-radius: 4px;
  background: #2a1d23;
  color: #e9c5cd;
  cursor: pointer;
}

.spoiler-button:hover {
  background: #492832;
}

.decisao-container {
  padding: 22px;
  margin: 35px 0;
  background: #21191d;
  border: 1px solid #59323c;
  border-radius: 6px;
}

.decisao-pergunta {
  color: #eee0e3;
  margin: 12px 0;
  font-size: 1.05rem;
}

.decisao-opcoes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.decisao-opcao {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 15px;
  text-align: left;
  border: 1px solid #50313a;
  border-radius: 5px;
  background: #191619;
  color: #e8d9dd;
  cursor: pointer;
}

.decisao-opcao:hover,
.decisao-opcao.selecionada {
  border-color: #bd5969;
  background: #382129;
}

.decisao-opcao span {
  color: #b9aab0;
  font-size: 0.85rem;
  line-height: 1.5;
}

.decisao-confirmacao {
  margin-top: 15px;
  color: #c9a5ad;
  font-size: 0.85rem;
}

@media (max-width: 600px) {
  .decisao-opcoes {
    grid-template-columns: 1fr;
  }
}
</style>
