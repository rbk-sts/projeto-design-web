
<template>
  <RouterLink
    :to="to"
    class="menu-button"
    :class="{ selected: isActive }"
  >
    <span>{{ label }}</span>
  </RouterLink>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'MenuButton',

  props: {
    label: {
      type: String,
      required: true
    },
    to: {
      type: String,
      required: true
    }
  },

  setup(props) {
    const route = useRoute()

    const isActive = computed(() => route.path === props.to)

    return { isActive }
  }
}
</script>

<style scoped>
.menu-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;

  width: 205px;
  height: 55px;

  background: transparent url('../assets/buttons/blackbutton.png') center / 100% 100% no-repeat;

  border: none;
  outline: none;
  box-shadow: none;

  color: white;
  text-decoration: none;

  font-family: 'Yuzu PenJi', serif;
  font-size: 20px;
  font-weight: normal;

  transition: transform 0.2s;
}

.menu-button span {
  font-family: 'Yuzu PenJi', serif !important;
}

.menu-button:hover,
.menu-button.selected {
  background-image: url('../assets/buttons/redbutton.png');
  transform: scale(1.04);
}

.menu-button:hover,
.menu-button.selected {
  background-image: url('../assets/buttons/redbutton.png');
  transform: scale(1.04);
}

.menu-button,
.menu-button span {
  font-family: 'Yuzu PenJi', serif !important;
  font-weight: normal;
}

.menu-button:focus-visible {
  outline: 2px solid #d6b94b;
  outline-offset: 3px;
}
</style>
