<script setup>
import { defineProps, defineEmits } from 'vue'
const props = defineProps({ modelValue: String })
const emit = defineEmits(['update:modelValue'])

function setFilter(value) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="filter-nav">
    <button @click="setFilter('all')">Tous</button>
    <button @click="setFilter('pending')">En attente</button>
    <button @click="setFilter('completed')">Complété</button>
  </div>
</template>

<style scoped>
.filter-nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.filter-nav button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 6px;
  background-color: #42b983;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

.filter-nav button:hover {
  opacity: 0.8;
}
</style>
