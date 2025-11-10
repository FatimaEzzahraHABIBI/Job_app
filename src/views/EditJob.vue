<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const title = ref('')
const description = ref('')
const salary = ref('')
const experience = ref('')
const router = useRouter()
const route = useRoute()

async function loadJob() {
  const res = await fetch(`http://localhost:3000/jobs/${route.params.id}`)
  const job = await res.json()
  title.value = job.title
  description.value = job.description
  salary.value = job.salary
  experience.value = job.experience
}

function updateJob() {
  const job = {
    title: title.value,
    description: description.value,
    salary: Number(salary.value),
    experience: Number(experience.value),
    createdAt: new Date().toISOString().split('T')[0],
    completed: false
  }
  fetch(`http://localhost:3000/jobs/${route.params.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(job)
  })
    .then(() => router.push('/'))
    .catch(err => console.log(err))
}

onMounted(loadJob)
</script>

<template>
  <h1>Modifier un job</h1>
  <form @submit.prevent="updateJob" class="form">
    <input v-model="title" placeholder="Titre" required />
    <input v-model="description" placeholder="Description" required />
    <input v-model="salary" type="number" placeholder="Salaire" required />
    <input v-model="experience" type="number" placeholder="Années d'expérience" required />
    <button type="submit">Enregistrer</button>
  </form>
</template>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 1rem;
  color: #42b983;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  max-width: 400px;
  margin: 0 auto;
}

.form input {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.form button {
  background-color: #42b983;
  color: white;
  padding: 0.5rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.form button:hover {
  opacity: 0.8;
}
</style>
