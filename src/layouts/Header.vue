<script setup lang="ts">
import logo from "../assets/logo.png";
</script>

<template>
  <header id="header" class="bg-white shadow-sm border-b-2 border-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <div class="flex items-center">
<!--          <div class="text-2xl font-bold text-primary">DRXTech </div>-->
          <img :src="logo" alt=" Logo" class="w-24" />
        </div>
        <nav class="hidden md:flex space-x-8">
          <router-link to="/" class="text-primary font-medium hover:text-secondary transition-colors duration-300 cursor-pointer">Home</router-link>
          <router-link to="/about" class="text-gray-700 hover:text-primary transition-colors duration-300 cursor-pointer">About Us</router-link>
          <router-link to="/services" class="text-gray-700 hover:text-primary transition-colors duration-300 cursor-pointer">Our Services</router-link>
          <router-link to="/contact" class="text-gray-700 hover:text-primary transition-colors duration-300 cursor-pointer">Contact</router-link>
        </nav>
        <div class="md:hidden">
          <button class="text-primary">
            <i class="fa-solid fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>

</style>