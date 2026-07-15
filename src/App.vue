<script setup>
import HomeView from './views/HomeView.vue'
import CommunitySection from './components/community/CommunitySection.vue'
import BusanMapSection from './components/place/BusanMapSection.vue'
</script>

<template>
  <main class="app-shell">
    <HomeView />
    <CommunitySection />
    <BusanMapSection />
  </main>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  padding: 0 0 3rem;
  background: linear-gradient(135deg, #f8fbff 0%, #eef4ff 100%);
}
</style>
