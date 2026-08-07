import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSimple from '@/components/sections/faq/FaqSimple';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesTaggedCards from '@/components/sections/features/FeaturesTaggedCards';
import HeroOverlayMarquee from '@/components/sections/hero/HeroOverlayMarquee';
import PricingCenteredCards from '@/components/sections/pricing/PricingCenteredCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { BarChart, Rocket, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroOverlayMarquee
      tag="AI Powered Design"
      title="Redefining Digital Experiences with AI"
      description="We harness the power of artificial intelligence to craft stunning, high-converting websites at lightning speed."
      primaryButton={{
        text: "Start Project",
        href: "#contact",
      }}
      secondaryButton={{
        text: "See Portfolio",
        href: "#products",
      }}
      items={[
        {
          text: "Automated UI",
          icon: Zap,
        },
        {
          text: "Smart Analytics",
          icon: BarChart,
        },
        {
          text: "Rapid Deployment",
          icon: Rocket,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/abstract-digital-background-with-circuit-board-pattern_9975-32858.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="Who We Are"
      title="Bridging Creativity and Data"
      description="Our mission is to empower brands with intelligent digital solutions that scale. By combining human creativity with AI precision, we build the future of the web."
      imageSrc="http://img.b2bpic.net/free-photo/arab-business-worker-chatting-with-coworker-using-smartphone_482257-78117.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesTaggedCards
      tag="Our Capabilities"
      title="Intelligent Design Solutions"
      description="Powerful tools and strategies to ensure your digital presence is ahead of the curve."
      items={[
        {
          tag: "Speed",
          title: "Automated UI Generation",
          description: "Generate high-fidelity designs in minutes with AI.",
          primaryButton: {
            text: "View",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139314.jpg",
        },
        {
          tag: "Growth",
          title: "Intelligent Analytics",
          description: "Data-backed decisions that drive measurable growth.",
          primaryButton: {
            text: "View",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/panoramic-view-dubai-city-illuminated-neon-spectrum_23-2151305300.jpg",
        },
        {
          tag: "UX/UI",
          title: "Seamless Integration",
          description: "Design systems that talk to your current stack.",
          primaryButton: {
            text: "View",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/programming-background-concept_23-2150170140.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="products" data-section="products">
    <SectionErrorBoundary name="products">
          <FeaturesImageBento
      tag="Our Products"
      title="A Suite of AI Tools"
      description="Explore our curated toolkit for next-gen digital design."
      items={[
        {
          title: "Platform Engine",
          description: "Core AI model for UI layout.",
          imageSrc: "http://img.b2bpic.net/free-photo/telegram-logo-icon-3d-style_23-2152000223.jpg",
        },
        {
          title: "Design Tool",
          description: "AI-assisted design editor.",
          imageSrc: "http://img.b2bpic.net/free-photo/ui-ux-representations-with-laptop_23-2150201871.jpg",
        },
        {
          title: "Analytics Engine",
          description: "Neural insight extraction.",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-network-concept_23-2148999172.jpg",
        },
        {
          title: "Preview Tool",
          description: "Adaptive preview engine.",
          imageSrc: "http://img.b2bpic.net/free-photo/nutritional-counter-app-composition_23-2149880620.jpg",
        },
        {
          title: "Data Sync",
          description: "Real-time sync service.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-abstract-data-technology-background-with-low-poly-plexus-design_1048-17287.jpg",
        },
        {
          title: "Workflow AI",
          description: "Smart automation workflows.",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-medical-cabinet-private-clinic-with-laptop-diagnostics_482257-122738.jpg",
        },
        {
          title: "Api Connector",
          description: "Platform-wide integration.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-businessman-with-mockup-screen-analyzing-financial-data_482257-119116.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingCenteredCards
      tag="Flexible Plans"
      title="Scaling Together"
      description="Choose a plan that fits your growth ambitions."
      plans={[
        {
          tag: "Basic",
          price: "$1,999",
          description: "Perfect for startup launch projects.",
          features: [
            "1 Landing Page",
            "Basic AI Styling",
            "24/7 Support",
          ],
          primaryButton: {
            text: "Get Started",
            href: "#contact",
          },
        },
        {
          tag: "Pro",
          price: "$4,999",
          description: "Best for scaling businesses.",
          features: [
            "5 Page Site",
            "Full AI Suite",
            "Advanced Analytics",
            "Priority Support",
          ],
          primaryButton: {
            text: "Get Started",
            href: "#contact",
          },
        },
        {
          tag: "Enterprise",
          price: "Custom",
          description: "For large organizations with complex needs.",
          features: [
            "Unlimited Pages",
            "Custom AI Models",
            "Dedicated Manager",
            "SLA Support",
          ],
          primaryButton: {
            text: "Contact Us",
            href: "#contact",
          },
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialTrustCard
      quote="Their AI design process was mind-blowing. We reduced our turnaround time by 70% while improving our conversion rate."
      rating={5}
      author="David Miller, CTO at GrowthStream"
      avatars={[
        {
          name: "David",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-with-laptop_23-2149915909.jpg",
        },
        {
          name: "Sarah",
          imageSrc: "http://img.b2bpic.net/free-photo/photographer-working-retouching-pictures-with-software-media-production-studio-graphic-designer-doing-editing-work-touch-screen-computer-tablet-with-stylus-image-retouch_482257-38058.jpg",
        },
        {
          name: "Mike",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-shot-happy-black-afro-american-man-looks-gladfully-aside-wears-stylish-purple-jacket-hat-optical-glasses-expresses-sincere-emotions_273609-38659.jpg",
        },
        {
          name: "Jane",
          imageSrc: "http://img.b2bpic.net/free-photo/man-working-warehouse_23-2148923085.jpg",
        },
        {
          name: "Alex",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-confident-businessman-glasses-speaking-beige-wall_176420-132.jpg",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSimple
      tag="Common Questions"
      title="Frequently Asked"
      description="Everything you need to know about our AI design services."
      items={[
        {
          question: "How does AI impact design?",
          answer: "AI allows for rapid prototyping and data-driven iterations, ensuring your design is optimized for conversion.",
        },
        {
          question: "Can we manage the site later?",
          answer: "Absolutely, all our projects include a user-friendly CMS for content management.",
        },
        {
          question: "What's the typical timeline?",
          answer: "Average projects take 2-4 weeks depending on scope and complexity.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Let's Talk"
      text="Ready to transform your digital strategy with AI?"
      primaryButton={{
        text: "Book a Demo",
        href: "#",
      }}
      secondaryButton={{
        text: "Email Us",
        href: "#",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
