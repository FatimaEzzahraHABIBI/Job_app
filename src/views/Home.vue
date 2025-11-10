<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import FilterNav from '../components/FilterNav.vue'

const jobs = ref([])
const filter = ref('all')
const router = useRouter()

async function loadJobs() {
  try {
    const res = await fetch('http://localhost:3000/jobs')
    jobs.value = await res.json()
  } catch (err) {
    console.error(err)
  }
}

function deleteJob(id) {
  if (confirm('Voulez-vous vraiment supprimer ce job ?')) {
    fetch(`http://localhost:3000/jobs/${id}`, { method: 'DELETE' })
      .then(() => loadJobs())
      .catch(err => console.log(err))
  }
}

onMounted(loadJobs)

const filteredJobs = computed(() => {
  if (filter.value === 'completed') return jobs.value.filter(j => j.completed)
  if (filter.value === 'pending') return jobs.value.filter(j => !j.completed)
  return jobs.value
})
</script>

<template>
  <FilterNav v-model="filter" />
  <h1>Liste des emplois</h1>
  <ul>
    <li v-for="job in filteredJobs" :key="job.id" class="job-item">
      <router-link :to="`/detail/${job.id}`">{{ job.title }}</router-link>
      <span :class="job.completed ? 'completed' : 'pending'">
        ({{ job.completed ? 'Complété' : 'En attente' }})
      </span>
      <div class="buttons">
        <button @click="router.push(`/edit/${job.id}`)">Modifier</button>
        <button @click="deleteJob(job.id)">Supprimer</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 1rem;
  color: #42b983;
}

ul {
  list-style: none;
  padding: 0;
}

.job-item {
  background: #f4f4f4;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.job-item .buttons button {
  margin-left: 0.5rem;
  padding: 0.3rem 0.6rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.job-item .buttons button:hover {
  opacity: 0.8;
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
