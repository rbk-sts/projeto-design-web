<template>
  <div id="app">
    <HeaderComponent />

    <main class="content">
      <RouterView />
    </main>
  </div>
</template>


<script>
import { RouterView } from 'vue-router'
import HeaderComponent from './components/HeaderComponent.vue'


export default {
  name: 'App',
  components: {
    HeaderComponent,
    RouterView
  }
}
</script>