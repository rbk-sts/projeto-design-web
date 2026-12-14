
<template>
  <main class="home">
    <section class="intro">
      <h1>YOUR TURN TO DIE</h1>
      <p class="subtitle">Death Game by Majority</p>

      <p>
        Um jogo de mistério, escolhas e sobrevivência criado por Nankidai.
        Conheça os personagens, explore os termos do jogo e descubra
        os diferentes caminhos que suas decisões podem revelar.
      </p>

      <a
        class="download-button"
        href="https://vgperson.com/games/yourturntodie/"
        target="_blank"
        rel="noopener noreferrer"
      >
        ACESSAR O JOGO
      </a>
    </section>

    <section class="home-links">
      <h2>Explore o site</h2>

      <div class="link-list">
        <RouterLink to="/glossario">Glossário</RouterLink>
        <RouterLink to="/personagens">Personagens</RouterLink>
        <RouterLink to="/guia">Guia de rotas</RouterLink>
        <RouterLink to="/galeria">Galeria</RouterLink>
      </div>
    </section>

    <footer class="credits">
      <p>Jogo criado por <strong>Nankidai</strong>.</p>
      <p>Este é um projeto de fã, sem vínculo oficial com o criador.</p>
      <p>Todos os direitos dos personagens e materiais originais pertencem aos seus respectivos criadores.</p>
    </footer>
  </main>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'HomeView',
  components: { RouterLink }
}
</script>

<style scoped>

.home {
  color: #d8c4c8;
  text-align: center;
}

.intro {
  max-width: 650px;
  margin: 35px auto 55px;
}

.intro h1 {
  font-size: 38px;
  color: #e0525c;
}

.subtitle {
  color: #d16b79;
  margin-bottom: 25px;
}

.intro p {
  color: #d0b9be;
  line-height: 1.8;
}

.download-button {
  display: inline-block;
  margin-top: 25px;
  padding: 12px 30px;
  background: #291519;
  border: 1px solid #a34c5c;
  color: #f0cbd0;
  text-decoration: none;
  font-family: 'Yuzu PenJi', serif;
  transition: .2s;
}

.download-button:hover {
  background: #762d38;
  border-color: #d45b69;
  color: white;
  transform: scale(1.04);
}

.home-links h2 {
  color: #d86a75;
  margin-bottom: 18px;
}

.link-list {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
}

.link-list a {
  color: #d98b96;
  text-decoration: none;
  padding: 8px;
  transition: .2s;
}

.link-list a:hover {
  color: #f06b78;
}

.credits {
  margin-top: 65px;
  padding-top: 20px;
  border-top: 1px solid #63343d;
  color: #a7838a;
  font-size: 12px;
  line-height: 1.8;
}

</style>
