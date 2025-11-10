<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const job = ref({})
const route = useRoute()

onMounted(async () => {
  const res = await fetch(`http://localhost:3000/jobs/${route.params.id}`)
  job.value = await res.json()
})
</script>

<template>
  <div v-if="job.title" class="job-detail">
    <h1>{{ job.title }}</h1>
    <p>{{ job.description }}</p>
    <p>Salaire : {{ job.salary }}</p>
    <p>Expérience : {{ job.experience }} ans</p>
    <p>Date de création : {{ job.createdAt }}</p>
    <p>Statut : <span :class="job.completed ? 'completed' : 'pending'">{{ job.completed ? 'Complété' : 'En attente' }}</span></p>
  </div>
</template>

<style scoped>
.job-detail {
  background: #f4f4f4;
  padding: 1.5rem;
  border-radius: 10px;
  max-width: 600px;
  margin: 0 auto;
}

h1 {
  color: #42b983;
  margin-bottom: 1rem;
}

.completed {
  color: green;
  font-weight: bold;
}

.pending {
  color: orange;
  font-weight: bold;
}
</style>
