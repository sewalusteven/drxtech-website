<script setup lang="ts">

</script>

<template>
<div>
  <section id="hero-section" class="bg-gradient-to-br from-primary to-primary-800 text-white py-20">
    <div class="max-w-7xl mx-auto px-6 text-center">
      <h1 class="text-4xl md:text-5xl font-bold mb-6">Our Comprehensive Services</h1>
      <p class="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
        Empowering healthcare organizations with cutting-edge technology solutions, strategic consulting, and digital transformation expertise
      </p>
      <div class="flex flex-wrap justify-center gap-4">
        <div class="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <span class="text-white font-medium">Healthcare Technology</span>
        </div>
        <div class="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <span class="text-white font-medium">Business Strategy</span>
        </div>
        <div class="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full">
          <span class="text-white font-medium">Digital Solutions</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Main Services Grid -->
  <section id="main-services" class="py-20">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Technology Solutions</h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Advanced healthcare technology platforms designed to transform patient care and streamline operations
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Telemedicine Platform -->
        <div id="telemedicine-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-8 hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
            <i class="fa-solid fa-video text-white text-2xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Telemedicine Platforms</h3>
          <p class="text-gray-600 mb-6">
            Secure, HIPAA-compliant telemedicine solutions enabling remote consultations, patient monitoring, and virtual care delivery.
          </p>
          <ul class="space-y-2 mb-6">
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Video Consultations
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Patient Scheduling
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Secure Messaging
            </li>
          </ul>
          <button class="w-full bg-primary hover:bg-primary-800 text-white py-3 rounded-lg font-medium transition-colors border-2 border-primary">
            Learn More
          </button>
        </div>

        <!-- EHR Systems -->
        <div id="ehr-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-8 hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center mb-6">
            <i class="fa-solid fa-file-medical text-white text-2xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Electronic Health Records</h3>
          <p class="text-gray-600 mb-6">
            Comprehensive EHR systems that digitize patient records, streamline workflows, and improve care coordination.
          </p>
          <ul class="space-y-2 mb-6">
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-secondary mr-3"></i>
              Digital Records Management
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-secondary mr-3"></i>
              Clinical Decision Support
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-secondary mr-3"></i>
              Interoperability
            </li>
          </ul>
          <button class="w-full bg-secondary hover:bg-secondary-600 text-white py-3 rounded-lg font-medium transition-colors border-2 border-secondary">
            Learn More
          </button>
        </div>

        <!-- Health Analytics -->
        <div id="analytics-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-8 hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mb-6">
            <i class="fa-solid fa-chart-line text-white text-2xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Health Analytics</h3>
          <p class="text-gray-600 mb-6">
            Advanced analytics platforms that transform healthcare data into actionable insights for better patient outcomes.
          </p>
          <ul class="space-y-2 mb-6">
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Predictive Analytics
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Population Health
            </li>
            <li class="flex items-center text-gray-700">
              <i class="fa-solid fa-check text-primary mr-3"></i>
              Performance Metrics
            </li>
          </ul>
          <button class="w-full bg-primary hover:bg-primary-800 text-white py-3 rounded-lg font-medium transition-colors border-2 border-primary">
            Learn More
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Business Services Section -->
  <section id="business-services" class="bg-white py-20">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Strategic Consulting</h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Expert guidance to optimize operations, drive growth, and navigate digital transformation
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Operational Streamlining -->
        <div id="operations-card" class="bg-gray-50 rounded-xl border-2 border-gray-100 p-8">
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fa-solid fa-cogs text-white"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Operational Streamlining</h3>
              <p class="text-gray-600 mb-4">
                Optimize workflows, reduce inefficiencies, and implement best practices to enhance operational performance.
              </p>
              <ul class="space-y-2">
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Process Optimization
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Workflow Automation
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Quality Improvement
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Digital Transformation -->
        <div id="transformation-card" class="bg-gray-50 rounded-xl border-2 border-gray-100 p-8">
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fa-solid fa-rocket text-white"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Digital Transformation</h3>
              <p class="text-gray-600 mb-4">
                Guide your organization through comprehensive digital transformation initiatives.
              </p>
              <ul class="space-y-2">
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Technology Integration
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Change Management
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Digital Strategy
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Market Research -->
        <div id="research-card" class="bg-gray-50 rounded-xl border-2 border-gray-100 p-8">
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fa-solid fa-search text-white"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Market Research</h3>
              <p class="text-gray-600 mb-4">
                In-depth market analysis and competitive intelligence to inform strategic decisions.
              </p>
              <ul class="space-y-2">
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Competitive Analysis
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Market Trends
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-secondary mr-2"></i>
                  Consumer Insights
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Business Modeling -->
        <div id="modeling-card" class="bg-gray-50 rounded-xl border-2 border-gray-100 p-8">
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <i class="fa-solid fa-sitemap text-white"></i>
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900 mb-3">Business Modeling</h3>
              <p class="text-gray-600 mb-4">
                Develop sustainable business models and strategic frameworks for long-term success.
              </p>
              <ul class="space-y-2">
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Revenue Modeling
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Strategic Planning
                </li>
                <li class="flex items-center text-gray-700">
                  <i class="fa-solid fa-arrow-right text-primary mr-2"></i>
                  Risk Assessment
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Creative Services Section -->
  <section id="creative-services" class="bg-gradient-to-br from-gray-50 to-white py-20">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Creative & Digital Solutions</h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Comprehensive branding, content creation, and media production services to amplify your message
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Branding -->
        <div id="branding-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-palette text-white text-xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Branding & Identity</h3>
          <p class="text-gray-600 mb-6">
            Create compelling brand identities that resonate with your target audience and differentiate your healthcare organization.
          </p>
          <div class="space-y-2 text-left">
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Logo & Visual Identity
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Brand Guidelines
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Marketing Materials
            </div>
          </div>
        </div>

        <!-- Content Creation -->
        <div id="content-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-pen-nib text-white text-xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Content Creation</h3>
          <p class="text-gray-600 mb-6">
            Develop engaging, educational content that establishes thought leadership and builds trust with your audience.
          </p>
          <div class="space-y-2 text-left">
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-primary mr-3 text-xs"></i>
              Blog Posts & Articles
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-primary mr-3 text-xs"></i>
              White Papers
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-primary mr-3 text-xs"></i>
              Social Media Content
            </div>
          </div>
        </div>

        <!-- Media Production -->
        <div id="media-card" class="bg-white rounded-xl shadow-lg border-2 border-gray-100 p-6 text-center hover:shadow-xl transition-shadow">
          <div class="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
            <i class="fa-solid fa-video text-white text-xl"></i>
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-4">Media Production</h3>
          <p class="text-gray-600 mb-6">
            Professional video production and digital storytelling to communicate complex healthcare concepts effectively.
          </p>
          <div class="space-y-2 text-left">
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Educational Videos
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Digital Storytelling
            </div>
            <div class="flex items-center text-gray-700">
              <i class="fa-solid fa-circle text-secondary mr-3 text-xs"></i>
              Interactive Media
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Growth Strategies Section -->
  <section id="growth-section" class="bg-primary py-20">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center text-white mb-12">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">Growth Strategies</h2>
        <p class="text-xl text-blue-100 max-w-2xl mx-auto">
          Accelerate your healthcare organization's growth with data-driven strategies and proven methodologies
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div id="strategy-1" class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
          <i class="fa-solid fa-chart-bar text-3xl mb-4"></i>
          <h3 class="text-lg font-bold mb-2">Performance Analysis</h3>
          <p class="text-blue-100 text-sm">
            Comprehensive analysis of current performance metrics and identification of growth opportunities.
          </p>
        </div>

        <div id="strategy-2" class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
          <i class="fa-solid fa-target text-3xl mb-4"></i>
          <h3 class="text-lg font-bold mb-2">Strategic Planning</h3>
          <p class="text-blue-100 text-sm">
            Development of actionable growth plans aligned with your organization's goals and market conditions.
          </p>
        </div>

        <div id="strategy-3" class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
          <i class="fa-solid fa-users text-3xl mb-4"></i>
          <h3 class="text-lg font-bold mb-2">Market Expansion</h3>
          <p class="text-blue-100 text-sm">
            Strategic guidance for entering new markets and expanding your patient base effectively.
          </p>
        </div>

        <div id="strategy-4" class="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white">
          <i class="fa-solid fa-lightbulb text-3xl mb-4"></i>
          <h3 class="text-lg font-bold mb-2">Innovation Strategy</h3>
          <p class="text-blue-100 text-sm">
            Foster innovation culture and implement cutting-edge solutions to stay ahead of the competition.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section id="cta-section" class="bg-white py-20">
    <div class="max-w-4xl mx-auto px-6 text-center">
      <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Ready to Transform Your Healthcare Organization?
      </h2>
      <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
        Let's discuss how our comprehensive solutions can help you achieve your goals and drive meaningful impact in healthcare.
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button class="bg-primary hover:bg-primary-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors border-2 border-primary">
          <i class="fa-solid fa-calendar-check mr-2"></i>
          Schedule Consultation
        </button>
        <button class="border-2 border-secondary text-secondary hover:bg-secondary hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors">
          <i class="fa-solid fa-download mr-2"></i>
          Download Brochure
        </button>
      </div>
    </div>
  </section>
</div>
</template>

<style scoped>

</style>