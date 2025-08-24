<script setup lang="ts">

</script>

<template>
<div>
  <!-- Hero Section -->
  <section id="hero-section" class="bg-primary text-white h-[400px] flex items-center">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="text-center">
        <h1 class="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
        <p class="text-xl text-blue-100 max-w-2xl mx-auto">
          Ready to transform your healthcare technology? Let's discuss how DRXTech Solutions can help drive your digital transformation.
        </p>
      </div>
    </div>
  </section>

  <!-- Contact Information Section -->
  <section id="contact-info-section" class="py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div id="contact-card-1" class="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-100 text-center">
          <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-phone text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-semibold text-primary mb-2">Phone</h3>
          <p class="text-gray-600">+1 (555) 123-4567</p>
          <p class="text-gray-600">+1 (555) 987-6543</p>
        </div>
        <div id="contact-card-2" class="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-100 text-center">
          <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-envelope text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-semibold text-primary mb-2">Email</h3>
          <p class="text-gray-600">info@drxtechsolutions.com</p>
          <p class="text-gray-600">support@drxtechsolutions.com</p>
        </div>
        <div id="contact-card-3" class="bg-white p-8 rounded-lg shadow-sm border-2 border-gray-100 text-center">
          <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <i class="fa-solid fa-location-dot text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-semibold text-primary mb-2">Office</h3>
          <p class="text-gray-600">123 Healthcare Blvd</p>
          <p class="text-gray-600">Tech City, TC 12345</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Form Section -->
  <section id="contact-form-section" class="py-16 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold text-primary mb-4">Send Us a Message</h2>
        <p class="text-gray-600 text-lg">Fill out the form below and we'll get back to you within 24 hours.</p>
      </div>

      <div id="contact-form-container" class="bg-gray-50 p-8 rounded-lg shadow-sm border-2 border-gray-100">
        <!-- Contact Details Section -->
        <div id="contact-details-section" class="mb-8">
          <h3 class="text-xl font-semibold text-primary mb-6">Contact Details</h3>
          <div class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Position/Title</label>
              <div class="relative">
                <select class="appearance-none w-full px-4 py-3 border-2 border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
                  <option disabled selected>Select your position...</option>
                  <option>CEO/President</option>
                  <option>CTO/IT Director</option>
                  <option>Healthcare Administrator</option>
                  <option>Medical Director</option>
                  <option>Practice Manager</option>
                  <option>Other</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <i class="fa-solid fa-chevron-down text-sm"></i>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
              <input type="email" class="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div class="flex">
                <div class="relative inline-flex items-center">
                  <button class="flex items-center justify-between px-4 py-3 border-2 border-gray-200 rounded-l-md bg-white text-sm">
                    <span class="text-gray-700">+1</span>
                    <i class="fa-solid fa-chevron-down text-xs ml-2 text-gray-500"></i>
                  </button>
                </div>
                <input type="tel" class="flex-1 px-4 py-3 border-2 border-gray-200 border-l-0 rounded-r-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
              <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
            </div>
          </div>
        </div>

        <!-- Project Details Section -->
        <div id="project-details-section" class="mb-8">
          <h3 class="text-xl font-semibold text-primary mb-6">Project Information</h3>
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Services Interested In</label>
              <div class="relative">
                <select class="appearance-none w-full px-4 py-3 border-2 border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
                  <option disabled selected>Select services...</option>
                  <option>Telemedicine Platforms</option>
                  <option>Electronic Health Records (EHR)</option>
                  <option>Health Analytics</option>
                  <option>Digital Transformation</option>
                  <option>Business Modeling</option>
                  <option>Branding & Content Creation</option>
                  <option>Multiple Services</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <i class="fa-solid fa-chevron-down text-sm"></i>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Project Timeline</label>
              <div class="relative">
                <select class="appearance-none w-full px-4 py-3 border-2 border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
                  <option disabled selected>Select timeline...</option>
                  <option>ASAP</option>
                  <option>Within 1 month</option>
                  <option>1-3 months</option>
                  <option>3-6 months</option>
                  <option>6+ months</option>
                  <option>Just exploring options</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <i class="fa-solid fa-chevron-down text-sm"></i>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
              <div class="relative">
                <select class="appearance-none w-full px-4 py-3 border-2 border-gray-200 rounded-md text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary">
                  <option disabled selected>Select budget range...</option>
                  <option>Under $10,000</option>
                  <option>$10,000 - $25,000</option>
                  <option>$25,000 - $50,000</option>
                  <option>$50,000 - $100,000</option>
                  <option>$100,000+</option>
                  <option>Prefer to discuss</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-700">
                  <i class="fa-solid fa-chevron-down text-sm"></i>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Project Details</label>
              <textarea class="w-full px-4 py-3 border-2 border-gray-200 rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary" placeholder="Tell us more about your project, current challenges, and goals..."></textarea>
            </div>
          </div>
        </div>

        <!-- Form Actions -->
        <div id="form-actions" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button type="button" class="px-6 py-3 border-2 border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary font-medium">
            Clear Form
          </button>
          <button type="submit" class="px-6 py-3 bg-primary text-white rounded-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary font-medium">
            Send Message
          </button>
        </div>
      </div>
    </div>
  </section>


</div>
</template>

<style scoped>

</style>