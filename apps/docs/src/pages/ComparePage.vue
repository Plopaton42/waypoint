<script setup lang="ts">
// Avant / après : le même contenu sans et avec le design system. `#/avant-apres/avant` et
// `#/avant-apres/apres` montrent un seul des deux, sans l'habillage de la vitrine.
import Before from "../../../../composition/screens/workshop-tracking/Before.vue"
import WorkshopTracking from "../../../../composition/screens/workshop-tracking/WorkshopTracking.vue"

defineProps<{ only?: string }>()
</script>

<template>
  <Before v-if="only === 'avant'" class="compare-full" />
  <WorkshopTracking v-else-if="only === 'apres'" class="compare-full" />
  <main v-else class="compare">
    <section aria-label="Avant">
      <h2>Avant</h2>
      <div class="compare__frame"><Before /></div>
    </section>
    <section aria-label="Après">
      <h2>Après, avec Waypoint</h2>
      <div class="compare__frame"><WorkshopTracking /></div>
    </section>
  </main>
</template>

<style>
.compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  max-width: 1840px;
  margin: 0 auto;
  padding: 24px;
}
.compare h2 {
  margin: 0 0 12px;
  font-size: 18px;
}
.compare__frame {
  overflow: hidden;
  border: 1px solid #dcdde0;
  border-radius: 16px;
}
.compare-full {
  min-height: 100vh;
}
@media (width < 1000px) {
  .compare {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
