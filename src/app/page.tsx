"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, ShoppingCart, Package, Leaf, Instagram, Facebook, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="large"
      background="circleGradient"
      cardStyle="solid"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Mero"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "Products", id: "products" },
            { name: "About", id: "about" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Shop Now",            href: "#products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboard
          logoText="Mero"
          description="Handcrafted ceramic cups that elevate your daily rituals. Discover our collection of premium drinkware designed with quality and artistry in mind."
          buttons={[
            { text: "Shop Collection", href: "#products" },
            { text: "Learn More", href: "#about" }
          ]}
          background={{ variant: "sparkles-gradient" }}
          imageSrc="https://img.b2bpic.net/free-photo/vanilla-cookies-pralines-with-cup-tea_114579-4412.jpg"
          imageAlt="Mero premium ceramic cups"
          frameStyle="card"
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Featured Products"
          description="Explore our carefully curated selection of premium ceramic cups and drinkware"
          tag="New Arrivals"
          textboxLayout="default"
          products={[
            {
              id: "1",              name: "Classic White Ceramic Mug",              price: "$24.99",              variant: "White  2 Sizes",              imageSrc: "https://img.b2bpic.net/free-photo/cup-coffee-by-laptop_53876-128132.jpg",              imageAlt: "Classic white ceramic mug"
            },
            {
              id: "2",              name: "Modern Minimalist Cup",              price: "$32.99",              variant: "Beige  3 Colors",              imageSrc: "https://img.b2bpic.net/free-photo/coffee-cup-outdoor_74190-1318.jpg",              imageAlt: "Modern minimalist cup"
            },
            {
              id: "3",              name: "Artisan Handmade Mug",              price: "$45.99",              variant: "Earth Tones  Limited",              imageSrc: "https://img.b2bpic.net/free-photo/winter-clothes-two-cups-mulled-wine_1163-3161.jpg",              imageAlt: "Artisan handmade mug"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Mero: Where Craftsmanship Meets Daily Life. Premium ceramic cups handcrafted with care for coffee lovers and tea enthusiasts everywhere."
          metrics={[
            { icon: Award, label: "Years of Expertise", value: "15+" },
            { icon: ShoppingCart, label: "Happy Customers", value: "50K+" },
            { icon: Package, label: "Cups Shipped", value: "500K+" },
            { icon: Leaf, label: "Sustainable", value: "100%" }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="collections" data-section="collections">
        <FeatureCardTwelve
          title="Our Collections"
          description="Each collection tells a story of craftsmanship and design"
          features={[
            {
              id: "artisan",              label: "Artisan",              title: "Handcrafted Excellence",              items: [
                "Handmade by skilled artisans",                "Unique patterns and finishes",                "Limited production runs",                "Perfect for collectors"
              ],
              buttons: [{ text: "Explore Artisan", href: "#" }]
            },
            {
              id: "modern",              label: "Modern",              title: "Contemporary Design",              items: [
                "Sleek minimalist aesthetics",                "Functional simplicity",                "Available in multiple colors",                "Perfect for everyday use"
              ],
              buttons: [{ text: "Shop Modern", href: "#" }]
            },
            {
              id: "vintage",              label: "Vintage",              title: "Timeless Classics",              items: [
                "Retro-inspired designs",                "Premium ceramic quality",                "Perfect for nostalgia lovers",                "Collectible pieces"
              ],
              buttons: [{ text: "View Vintage", href: "#" }]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              imageSrc: "https://img.b2bpic.net/free-photo/closeup-smiling-beautiful-adult-businesswoman_1262-1760.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Michael Chen",              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emma Davis",              imageSrc: "https://img.b2bpic.net/free-photo/close-up-good-looking-smiling-friendly-female-trainee-ready-tackle-assignments-smiling-broadly-feeling-lucky-day-work-self-assured-encouraged-achieve-success-goal-white-wall_176420-35567.jpg",              imageAlt: "Emma Davis"
            },
            {
              id: "4",              name: "James Wilson",              imageSrc: "https://img.b2bpic.net/free-photo/blond-business-woman-blue-shirt_23-2148095792.jpg",              imageAlt: "James Wilson"
            },
            {
              id: "5",              name: "Lisa Rodriguez",              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-banner-concept-with-copy-space_23-2149601533.jpg",              imageAlt: "Lisa Rodriguez"
            },
            {
              id: "6",              name: "David Park",              imageSrc: "https://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg",              imageAlt: "David Park"
            }
          ]}
          cardTitle="Over 50,000 customers worldwide trust Mero for their daily cup"
          cardTag="Customer Reviews"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <MetricCardTen
          title="Featured In"
          description="Trusted by leading brands and publications"
          metrics={[
            {
              id: "1",              title: "Coffee Culture Magazine",              subtitle: "Featured in top 10 cup brands",              category: "Media",              value: "⭐⭐⭐⭐⭐"
            },
            {
              id: "2",              title: "Design Excellence Awards",              subtitle: "Recognized for innovation",              category: "Awards",              value: "2024"
            },
            {
              id: "3",              title: "Sustainability Leader",              subtitle: "Eco-friendly ceramic production",              category: "Impact",              value: "Gold"
            },
            {
              id: "4",              title: "Customer Choice Award",              subtitle: "Highest rated drinkware brand",              category: "Recognition",              value: "Top 1%"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Newsletter"
          title="Stay Updated with Mero"
          description="Subscribe to receive exclusive offers, new product launches, and ceramic care tips delivered to your inbox."
          background={{ variant: "sparkles-gradient" }}
          useInvertedBackground="noInvert"
          imageSrc="https://img.b2bpic.net/free-photo/coffee-shop-with-people_1162-118.jpg"
          imageAlt="Newsletter signup"
          mediaPosition="right"
          inputPlaceholder="your@email.com"
          buttonText="Subscribe"
          termsText="We respect your privacy. Unsubscribe anytime."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Mero"
          copyrightText="© 2025 Mero Cups. All rights reserved. Handcrafted with care."
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com/merocups", ariaLabel: "Instagram" },
            { icon: Facebook, href: "https://facebook.com/merocups", ariaLabel: "Facebook" },
            { icon: Twitter, href: "https://twitter.com/merocups", ariaLabel: "Twitter" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}