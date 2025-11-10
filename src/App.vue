<template>
  <div id="app">
    <nav>
      <router-link to="/">Jobs</router-link>
      <router-link to="/add">Ajouter un job</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  color: #2c3e50;
  margin: 0 auto;
  max-width: 800px;
}

nav {
  display: flex;
  justify-content: center;
  gap: 2rem;
  background: #42b983;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

nav a {
  color: white;
  font-weight: bold;
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
}
</style>
