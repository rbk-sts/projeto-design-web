
<template>
  <header class="header">
    <img class="logo" src="../assets/menu/logo.png" alt="Your Turn To Die"/>
    <nav class="menu">
      <MenuButton
        v-for="item in menuItems"
        :key="item.path"
        :label="item.label"
        :to="item.path"
      />
    </nav>
  </header>
</template>

<script>
import MenuButton from './MenuButton.vue'

export default {
  name: 'HeaderComponent',

  components: {
    MenuButton
  },

  data() {
    return {
      menuItems: [
        { label: 'Inicio', path: '/' },
        { label: 'Personagens', path: '/personagens' },
        { label: 'Guia', path: '/guia' },
        { label: 'Galeria', path: '/galeria' },
        { label: 'Glossario', path: '/glossario' }
      ]
    }
  }
}
</script>

<style scoped>
.header {
  width: 100%;
  min-height: 230px;
  padding: 25px;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 25px;

  background-color: #06053a;
  border-bottom: 10px solid #534516;
}

.logo {
  display: block;
  width: 400px;
  max-width: 100%;
  height: 100%;
  margin: 0 auto;
}

.menu {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}
</style>
