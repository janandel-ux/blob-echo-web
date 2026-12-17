<script setup>
import AppNav from './components/AppNav.vue'
import HeroScenes from './components/HeroScenes.vue'
import DoneMarquee from './components/DoneMarquee.vue'
import ProblemSection from './components/ProblemSection.vue'
import TenXSection from './components/TenXSection.vue'
import HomeSection from './components/HomeSection.vue'
import SetupSection from './components/SetupSection.vue'
import PocketSection from './components/PocketSection.vue'
import HowSection from './components/HowSection.vue'
import WhySection from './components/WhySection.vue'
import DaySection from './components/DaySection.vue'
import SafeSection from './components/SafeSection.vue'
import ComplianceSection from './components/ComplianceSection.vue'
import PartnerSection from './components/PartnerSection.vue'
import StartSection from './components/StartSection.vue'
import AboutSection from './components/AboutSection.vue'
import FaqSection from './components/FaqSection.vue'
import CtaSection from './components/CtaSection.vue'
import DemoModal from './components/DemoModal.vue'
import CookieBar from './components/CookieBar.vue'
import { locale } from './composables/useCopy.js'
</script>

<template>
  <div id="top" />
  <AppNav />
  <!-- :key překreslí stránku při změně jazyka, aby se znovu spustily animace -->
  <main :key="locale">
    <HeroScenes />
    <DoneMarquee />
    <ProblemSection />
    <TenXSection />
    <HomeSection />
    <SetupSection />
    <PocketSection />
    <HowSection />
    <WhySection />
    <DaySection />
    <SafeSection />
    <ComplianceSection />
    <PartnerSection />
    <StartSection />
    <AboutSection />
    <FaqSection />
    <CtaSection />
  </main>
  <DemoModal />
  <CookieBar />
</template>
