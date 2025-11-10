<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// Champs du formulaire
const title = ref('')
const description = ref('')
const salary = ref('')
const experience = ref('')
const createdAt = ref(new Date().toISOString().split('T')[0])
const completed = ref(false)

// Fonction pour ajouter un job
async function addJob() {
  const job = {
    title: title.value,
    description: description.value,
    salary: Number(salary.value),
    experience: Number(experience.value),
    createdAt: createdAt.value,
    completed: completed.value
  }

  try {
    await fetch('http://localhost:3000/jobs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(job)
    })
    router.push('/') // Retour à la page d'accueil
  } catch (err) {
    console.error('Erreur lors de l’ajout du job :', err)
  }
}
</script>

<template>
  <div class="container">
    <h1>Ajouter un nouvel emploi</h1>
    <form @submit.prevent="addJob" class="form">
      <input v-model="title" placeholder="Titre du poste" required />
      <textarea v-model="description" placeholder="Description du poste" required></textarea>
      <input v-model="salary" type="number" placeholder="Salaire" required />
      <input v-model="experience" type="number" placeholder="Années d'expérience" required />
      <input v-model="createdAt" type="date" placeholder="Date de création" required />
      <label>
        <input type="checkbox" v-model="completed" /> Complété
      </label>
      <button type="submit">Ajouter</button>
    </form>
  </div>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 2rem auto;
  background-color: #f4f4f4;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 0 15px rgba(0,0,0,0.1);
}

h1 {
  text-align: center;
  color: #42b983;
  margin-bottom: 1.5rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form input,
.form textarea {
  padding: 0.7rem;
  font-size: 1rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

textarea {
  resize: vertical;
  min-height: 80px;
}

button {
  padding: 0.8rem;
  background-color: #42b983;
  color: white;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.3s;
}

button:hover {
  opacity: 0.85;
}

label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
</style>
