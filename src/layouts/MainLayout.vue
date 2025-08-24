<script setup lang="ts">

import Header from "./Header.vue";
import Footer from "./Footer.vue";
</script>

<template>
<div class="flex flex-col">
  <Header />
  <RouterView />
  <Footer />
</div>
</template>

<style scoped>

</style>