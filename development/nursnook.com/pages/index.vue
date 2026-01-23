<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-600 to-medical-green text-white">
      <div class="container-narrow py-20">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            NursNook
          </h1>
          <p class="text-xl md:text-2xl mb-8 text-blue-100 animate-fade-in">
            Healthcare-compliant social platform for nursing professionals
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button class="btn-primary bg-white text-primary-600 hover:bg-gray-100">
              Join Community
            </button>
            <button class="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20">
      <div class="container-narrow">
        <h2 class="text-3xl font-bold text-center mb-12">Why Nurses Choose NursNook</h2>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="card text-center">
            <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Professional Community</h3>
            <p class="text-gray-600">Connect with verified nursing professionals worldwide in a secure, healthcare-compliant environment.</p>
          </div>
          
          <div class="card text-center">
            <div class="w-12 h-12 bg-medical-green bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-medical-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Local Nookups</h3>
            <p class="text-gray-600">Discover and attend local nursing events, meetups, and professional development opportunities in your area.</p>
          </div>
          
          <div class="card text-center">
            <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">Knowledge Sharing</h3>
            <p class="text-gray-600">Share clinical insights, research findings, and professional experiences through Nookles and discussions.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="bg-primary-600 text-white py-16">
      <div class="container-narrow text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to Join the Community?</h2>
        <p class="text-xl mb-8 text-blue-100">Be part of the future of nursing professional networking.</p>
        <button class="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3">
          Get Started Today
        </button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
// SEO Meta
useHead({
  title: 'NursNook - Healthcare Social Platform for Nursing Professionals',
  meta: [
    { name: 'description', content: 'Join NursNook, the healthcare-compliant social platform connecting nursing professionals worldwide through digital community and local events.' }
  ]
})

// Page logic
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>
