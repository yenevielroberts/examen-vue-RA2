<script setup>


</script>

<template>
 <header>
  <h2>VueGameStore</h2>
  <nav>
    <RouterLink to="/" class="enlace-nav">Catàleg</RouterLink>
    <RouterLink to="/cart" class="enlace-nav">Carret</RouterLink>
  </nav>
 </header>
 <RouterView></RouterView>
</template>

<style scoped>
body {
  width: 100%;
}

.enlace-nav{
 margin-left: 10px;
}
</style>
