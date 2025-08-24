<script setup lang="ts">

</script>

<template>
<div class="flex flex-col">
  <!-- HERO SECTION -->
  <section id="hero" class="bg-gradient-to-br from-primary to-blue-800 text-white h-[600px] flex items-center">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <h1 class="text-4xl lg:text-6xl font-bold leading-tight">
            Comprehensive Business
            <span class="text-red-300">Solutions</span>
          </h1>
          <p class="text-xl text-blue-100 leading-relaxed">
            From healthcare technology to digital marketing, business strategy, and brand development - we provide end-to-end solutions for modern organizations.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <button class="bg-secondary hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-300 border-2 border-secondary">
              Get Started
            </button>
            <button class="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
        <div class="flex justify-center lg:justify-end">
          <img class="w-full max-w-md rounded-lg shadow-2xl" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/a1576b47ae-7059e7d422beb7a21177.png" alt="modern business dashboard showing healthcare, marketing, and strategy analytics, professional navy and red theme" />
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES OVERVIEW -->
  <section id="services-overview" class="py-20 bg-light-gray">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-primary mb-4">Our Core Expertise</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Multi-industry solutions spanning healthcare technology, digital marketing, business strategy, and brand development
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100 hover:border-primary transition-colors duration-300">
          <div class="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-heartbeat text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-bold text-primary mb-3">Healthcare Technology</h3>
          <p class="text-gray-600 text-sm">Telemedicine platforms, EHR systems, and health analytics solutions.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100 hover:border-secondary transition-colors duration-300">
          <div class="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-bullhorn text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-bold text-secondary mb-3">Digital Marketing</h3>
          <p class="text-gray-600 text-sm">Comprehensive digital campaigns, content strategy, and online presence.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100 hover:border-primary transition-colors duration-300">
          <div class="w-14 h-14 bg-primary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-chart-line text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-bold text-primary mb-3">Business Strategy</h3>
          <p class="text-gray-600 text-sm">Strategic planning, market research, and growth optimization.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100 hover:border-secondary transition-colors duration-300">
          <div class="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-palette text-white text-xl"></i>
          </div>
          <h3 class="text-lg font-bold text-secondary mb-3">Brand Development</h3>
          <p class="text-gray-600 text-sm">Creative branding, content creation, and brand storytelling.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ABOUT SECTION -->
  <section id="about" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <img class="w-full rounded-lg shadow-xl" src="../assets/guy.jpg" alt="diverse business team working on multiple projects including healthcare, marketing, and strategy, modern office environment" />
        </div>
        <div class="space-y-6">
          <h2 class="text-4xl font-bold text-primary">Multi-Industry Excellence</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            DRXTech Solutions bridges the gap between healthcare innovation, digital marketing excellence, strategic business consulting, and creative brand development.
          </p>
          <p class="text-gray-600 leading-relaxed">
            Our diverse expertise allows us to serve clients across multiple industries, providing comprehensive solutions that drive growth, enhance digital presence, and create lasting brand impact.
          </p>
          <div class="grid grid-cols-2 gap-6 mt-8">
            <div class="text-center">
              <div class="text-3xl font-bold text-secondary">200+</div>
              <div class="text-gray-600">Diverse Clients</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-primary">4</div>
              <div class="text-gray-600">Core Industries</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- DETAILED SERVICES -->
  <section id="services" class="py-20 bg-light-gray">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-primary mb-4">Complete Solution Portfolio</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Integrated services across healthcare technology, digital marketing, business strategy, and creative development
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-video text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-primary mb-3">Telemedicine Platforms</h3>
          <p class="text-gray-600">Advanced telehealth solutions and virtual consultation systems.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-share-nodes text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-secondary mb-3">Digital Campaigns</h3>
          <p class="text-gray-600">Comprehensive digital marketing and social media strategies.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-search text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-primary mb-3">Market Research</h3>
          <p class="text-gray-600">In-depth market analysis across multiple industries.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-pen-nib text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-secondary mb-3">Content Creation</h3>
          <p class="text-gray-600">Professional content strategy and creative storytelling.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-rocket text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-primary mb-3">Growth Strategies</h3>
          <p class="text-gray-600">Scalable business growth plans and optimization.</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
          <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
            <i class="fa-solid fa-database text-white"></i>
          </div>
          <h3 class="text-xl font-bold text-secondary mb-3">EHR Systems</h3>
          <p class="text-gray-600">Electronic health records and data management solutions.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- MEDIA PRODUCTION SECTION -->
  <section id="media-production" class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div class="space-y-6">
          <h2 class="text-4xl font-bold text-primary">Creative & Strategic Excellence</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            From healthcare innovation to brand storytelling, we combine technical expertise with creative vision to deliver comprehensive business solutions.
          </p>
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <div class="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <i class="fa-solid fa-video text-white text-sm"></i>
              </div>
              <span class="text-gray-700">Professional Media Production</span>
            </div>
            <div class="flex items-center space-x-4">
              <div class="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <i class="fa-solid fa-cogs text-white text-sm"></i>
              </div>
              <span class="text-gray-700">Operational Optimization</span>
            </div>
            <div class="flex items-center space-x-4">
              <div class="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                <i class="fa-solid fa-sitemap text-white text-sm"></i>
              </div>
              <span class="text-gray-700">Business Model Development</span>
            </div>
          </div>
        </div>
        <div>
          <img class="w-full rounded-lg shadow-xl" src="https://storage.googleapis.com/uxpilot-auth.appspot.com/89268527d9-16d42acafbd2a8f13285.png" alt="modern creative studio with business strategy boards, marketing materials, and technology displays, professional setup" />
        </div>
      </div>
    </div>
  </section>

  <!-- CTA SECTION -->
  <section id="cta" class="py-20 bg-gradient-to-r from-primary to-blue-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-4xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
      <p class="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
        Partner with DRXTech Solutions for comprehensive business transformation across healthcare, marketing, strategy, and brand development.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button class="bg-secondary hover:bg-red-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-300 border-2 border-secondary">
          Schedule Consultation
        </button>
        <button class="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 rounded-lg font-semibold transition-all duration-300">
          Request Demo
        </button>
      </div>
    </div>
  </section>

  <!-- CONTACT SECTION -->
  <section id="contact" class="py-20 bg-light-gray">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-primary mb-4">Get In Touch</h2>
        <p class="text-xl text-gray-600">Ready to discuss your healthcare technology needs? We're here to help.</p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2">
          <div class="bg-white p-8 rounded-lg shadow-lg border-2 border-gray-100">
            <form class="space-y-6">
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-300">
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-300">
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-300">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Organization</label>
                <input type="text" class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-300">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows="5" class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-300 resize-none"></textarea>
              </div>
              <button type="submit" class="w-full bg-primary hover:bg-blue-800 text-white py-4 rounded-lg font-semibold transition-colors duration-300 border-2 border-primary">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div class="space-y-8">
          <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
            <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
              <i class="fa-solid fa-envelope text-white"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mb-2">Email Us</h3>
            <p class="text-gray-600">info@drxtechsolutions.com</p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
            <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
              <i class="fa-solid fa-phone text-white"></i>
            </div>
            <h3 class="text-lg font-bold text-secondary mb-2">Call Us</h3>
            <p class="text-gray-600">+1 (555) 123-4567</p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-100">
            <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
              <i class="fa-solid fa-map-marker-alt text-white"></i>
            </div>
            <h3 class="text-lg font-bold text-primary mb-2">Visit Us</h3>
            <p class="text-gray-600">123 Healthcare Blvd<br>Tech City, TC 12345</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
</template>

<style scoped>

</style>