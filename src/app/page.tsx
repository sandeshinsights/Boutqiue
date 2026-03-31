'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Heart,
  Gem,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Send,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

/* ─── Data ─── */
const collections = [
  {
    name: 'Sarees',
    description: 'Elegant silk & cotton sarees with traditional designs',
    image: '/product-saree.png',
  },
  {
    name: 'Kurta Suruwal',
    description: 'Classic Nepali ethnic wear for every occasion',
    image: '/product-kurta.png',
  },
  {
    name: 'Lehenga',
    description: 'Stunning bridal & festive lehenga collection',
    image: '/product-lehenga.png',
  },
  {
    name: 'Dhaka Fabric',
    description: 'Authentic handwoven Dhaka textiles',
    image: '/product-dhaka.png',
  },
  {
    name: 'Jewelry',
    description: 'Traditional Nepali gold & silver jewelry',
    image: '/product-jewelry.png',
  },
  {
    name: 'Pashmina',
    description: 'Luxurious Cashmere pashmina shawls',
    image: '/product-pashmina.png',
  },
];

const bestsellers = [
  {
    name: 'Banarasi Silk Saree',
    price: 'NPR 12,500',
    image: '/product-saree.png',
    badge: 'Bestseller',
    badgeVariant: 'default' as const,
  },
  {
    name: 'Embroidered Kurta Set',
    price: 'NPR 8,900',
    image: '/product-kurta.png',
    badge: 'New Arrival',
    badgeVariant: 'secondary' as const,
  },
  {
    name: 'Bridal Lehenga Choli',
    price: 'NPR 25,000',
    image: '/product-lehenga.png',
    badge: 'Bestseller',
    badgeVariant: 'default' as const,
  },
  {
    name: 'Pure Pashmina Shawl',
    price: 'NPR 15,750',
    image: '/product-pashmina.png',
    badge: 'New Arrival',
    badgeVariant: 'secondary' as const,
  },
];

const testimonials = [
  {
    name: 'Anita Shrestha',
    location: 'Kathmandu',
    initials: 'AS',
    color: 'bg-[var(--boutique-crimson)]',
    rating: 5,
    text: 'The saree I purchased for my wedding was absolutely stunning! The quality of the silk and the intricate embroidery were beyond my expectations. Buharri Boutique truly delivers premium quality.',
  },
  {
    name: 'Priya Maharjan',
    location: 'Lalitpur',
    initials: 'PM',
    color: 'bg-[var(--boutique-gold)]',
    rating: 5,
    text: 'I have been a loyal customer for over three years now. Their collection of traditional Nepali wear is unmatched. The staff is incredibly helpful and the fitting is always perfect.',
  },
  {
    name: 'Sita Tamang',
    location: 'Bhaktapur',
    initials: 'ST',
    color: 'bg-[var(--boutique-dark-gold)]',
    rating: 5,
    text: 'The Dhaka fabric I bought was authentic and beautifully handwoven. I love how Buharri Boutique preserves our traditional craftsmanship while offering modern designs. Highly recommended!',
  },
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

/* ─── Animation variants ─── */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Component ─── */
export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--boutique-cream)]">
      {/* ═══════════════ NAVBAR ═══════════════ */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[var(--boutique-charcoal)]/95 shadow-lg backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <img
              src="/boutique-logo.png"
              alt="Buharri Boutique"
              className="h-10 w-10 rounded-full object-cover sm:h-12 sm:w-12"
            />
            <span
              className="font-[family-name:var(--font-playfair)] text-lg font-semibold text-white sm:text-xl"
              style={{ color: 'var(--boutique-gold)' }}
            >
              Buharri
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium tracking-wide text-white/90 transition-colors hover:text-[var(--boutique-gold)]"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Social Icons */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="#"
              className="text-white/80 transition-colors hover:text-[var(--boutique-gold)]"
              aria-label="Instagram"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-white/80 transition-colors hover:text-[var(--boutique-gold)]"
              aria-label="Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-white/80 transition-colors hover:text-[var(--boutique-gold)]"
              aria-label="WhatsApp"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-72 bg-[var(--boutique-charcoal)] text-white"
              >
                <SheetHeader>
                  <SheetTitle
                    className="text-left font-[family-name:var(--font-playfair)]"
                    style={{ color: 'var(--boutique-gold)' }}
                  >
                    Buharri Boutique
                  </SheetTitle>
                </SheetHeader>
                <div className="mt-8 flex flex-col gap-6 px-4">
                  {navLinks.map((link) => (
                    <SheetClose key={link.href} asChild>
                      <a
                        href={link.href}
                        className="text-lg font-medium text-white/90 transition-colors hover:text-[var(--boutique-gold)]"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  ))}
                  <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-6">
                    <a
                      href="#"
                      className="text-white/70 transition-colors hover:text-[var(--boutique-gold)]"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      className="text-white/70 transition-colors hover:text-[var(--boutique-gold)]"
                      aria-label="Facebook"
                    >
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      className="text-white/70 transition-colors hover:text-[var(--boutique-gold)]"
                      aria-label="WhatsApp"
                    >
                      <Phone className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* ═══════════════ HERO ═══════════════ */}
        <section
          id="home"
          className="relative flex min-h-screen items-center justify-center overflow-hidden"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src="/hero-boutique.png"
              alt="Buharri Boutique"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[var(--boutique-charcoal)]/60" />
          </div>

          {/* Decorative gold border */}
          <div className="pointer-events-none absolute inset-4 sm:inset-8 border border-[var(--boutique-gold)]/20 rounded-sm" />

          {/* Content */}
          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 mx-auto max-w-4xl px-4 text-center"
          >
            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mx-auto mb-6 flex items-center justify-center gap-4"
            >
              <div className="h-px w-12 bg-[var(--boutique-gold)] sm:w-20" />
              <Sparkles className="h-5 w-5 text-[var(--boutique-gold)]" />
              <div className="h-px w-12 bg-[var(--boutique-gold)] sm:w-20" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-[family-name:var(--font-playfair)] text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
              style={{ color: 'var(--boutique-gold)' }}
            >
              Buharri Boutique
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-4 font-[family-name:var(--font-playfair)] text-xl italic text-white/80 sm:text-2xl lg:text-3xl"
            >
              Where Tradition Meets Elegance
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mx-auto mt-6 max-w-2xl text-base text-white/70 sm:text-lg"
            >
              Discover the finest collection of traditional Nepali fashion,
              handcrafted with love and heritage.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Button
                asChild
                size="lg"
                className="bg-[var(--boutique-gold)] px-8 py-6 text-sm font-semibold uppercase tracking-widest text-[var(--boutique-charcoal)] transition-all hover:bg-[var(--boutique-dark-gold)] hover:shadow-lg"
              >
                <a href="#collections">
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-[var(--boutique-gold)] px-8 py-6 text-sm font-semibold uppercase tracking-widest text-[var(--boutique-gold)] transition-all hover:bg-[var(--boutique-gold)] hover:text-[var(--boutique-charcoal)]"
              >
                <a href="#contact">Visit Store</a>
              </Button>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="mt-16"
            >
              <a href="#collections" className="inline-flex flex-col items-center gap-1 text-white/40 hover:text-[var(--boutique-gold)] transition-colors">
                <span className="text-xs uppercase tracking-widest">Scroll</span>
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <ChevronDown className="h-5 w-5" />
                </motion.div>
              </a>
            </motion.div>
          </motion.div>
        </section>

        {/* ═══════════════ COLLECTIONS ═══════════════ */}
        <section id="collections" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--boutique-crimson)]">
                Discover
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--boutique-charcoal)] sm:text-4xl lg:text-5xl"
              >
                Our Collections
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
                <Gem className="h-4 w-4 text-[var(--boutique-gold)]" />
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
              </div>
              <p className="mx-auto mt-4 max-w-xl text-[var(--boutique-charcoal)]/60">
                Explore our curated selection of traditional Nepali fashion, each piece telling a story of craftsmanship and heritage.
              </p>
            </motion.div>

            {/* Collection Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={staggerContainer}
              className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {collections.map((item, i) => (
                <motion.div key={item.name} variants={fadeInUp} custom={i}>
                  <Card className="group cursor-pointer overflow-hidden border-0 bg-white py-0 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--boutique-charcoal)]/70 via-transparent to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <h3
                          className="font-[family-name:var(--font-playfair)] text-xl font-bold text-white"
                        >
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm text-white/80">
                          {item.description}
                        </p>
                      </div>
                      {/* Gold hover bar */}
                      <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--boutique-gold)] transition-all duration-500 group-hover:w-full" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════ BESTSELLERS ═══════════════ */}
        <section className="bg-[var(--boutique-charcoal)] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--boutique-gold)]">
                Featured
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
              >
                Bestsellers
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
                <Heart className="h-4 w-4 text-[var(--boutique-gold)]" />
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
              </div>
            </motion.div>

            {/* Products Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={staggerContainer}
              className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {bestsellers.map((product, i) => (
                <motion.div key={product.name} variants={fadeInUp} custom={i}>
                  <Card className="group cursor-pointer overflow-hidden border-0 bg-white/5 py-0 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-white/10">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge
                          variant={product.badgeVariant}
                          className={
                            product.badgeVariant === 'default'
                              ? 'bg-[var(--boutique-crimson)] text-white hover:bg-[var(--boutique-crimson)]/90 border-0'
                              : 'bg-[var(--boutique-gold)] text-[var(--boutique-charcoal)] hover:bg-[var(--boutique-gold)]/90 border-0'
                          }
                        >
                          {product.badge}
                        </Badge>
                      </div>
                      {/* Overlay on hover */}
                      <div className="absolute inset-0 flex items-center justify-center bg-[var(--boutique-charcoal)]/0 transition-all duration-300 group-hover:bg-[var(--boutique-charcoal)]/40">
                        <Button
                          className="scale-0 bg-[var(--boutique-gold)] text-[var(--boutique-charcoal)] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 hover:bg-[var(--boutique-dark-gold)]"
                          size="sm"
                        >
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-[family-name:var(--font-playfair)] text-base font-semibold text-white">
                        {product.name}
                      </h3>
                      <p
                        className="mt-1 text-lg font-bold"
                        style={{ color: 'var(--boutique-gold)' }}
                      >
                        {product.price}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════ ABOUT US ═══════════════ */}
        <section id="about" className="overflow-hidden py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Image side */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative">
                  <img
                    src="/product-saree.png"
                    alt="Traditional Nepali Fashion"
                    className="h-[500px] w-full rounded-lg object-cover shadow-2xl"
                  />
                  {/* Decorative frame */}
                  <div className="absolute -bottom-4 -right-4 -z-10 h-[500px] w-full rounded-lg border-2 border-[var(--boutique-gold)]" />
                </div>
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="absolute -bottom-6 -left-6 rounded-lg bg-[var(--boutique-crimson)] px-6 py-4 text-white shadow-lg"
                >
                  <p className="font-[family-name:var(--font-playfair)] text-3xl font-bold">15+</p>
                  <p className="text-sm text-white/80">Years of Heritage</p>
                </motion.div>
              </motion.div>

              {/* Text side */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
              >
                <p className="text-sm font-semibold uppercase tracking-widest text-[var(--boutique-crimson)]">
                  Our Heritage
                </p>
                <h2
                  className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--boutique-charcoal)] sm:text-4xl lg:text-5xl"
                >
                  Our Story
                </h2>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-px w-12 bg-[var(--boutique-gold)]" />
                  <Gem className="h-4 w-4 text-[var(--boutique-gold)]" />
                </div>
                <p className="mt-6 text-base leading-relaxed text-[var(--boutique-charcoal)]/70">
                  Founded in the heart of Kathmandu, Buharri Boutique has been a beacon
                  of traditional Nepali fashion for over 15 years. We believe in preserving
                  the rich textile heritage of Nepal while embracing contemporary design sensibilities.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[var(--boutique-charcoal)]/70">
                  Each piece in our collection is carefully curated from master artisans
                  across Nepal — from the handloom weavers of Dhaka to the skilled
                  embroiderers of Bhaktapur. Our commitment to quality and authenticity
                  ensures that every garment tells a story of Nepali craftsmanship.
                </p>

                {/* Features */}
                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { icon: Heart, label: 'Handcrafted with Love' },
                    { icon: Sparkles, label: 'Authentic Nepali Design' },
                    { icon: Gem, label: 'Premium Quality Fabrics' },
                  ].map((feature) => (
                    <div
                      key={feature.label}
                      className="flex flex-col items-center gap-2 rounded-lg border border-[var(--boutique-gold)]/20 bg-white p-4 text-center transition-all hover:border-[var(--boutique-gold)]/60 hover:shadow-md"
                    >
                      <feature.icon
                        className="h-6 w-6"
                        style={{ color: 'var(--boutique-crimson)' }}
                      />
                      <p className="text-xs font-medium text-[var(--boutique-charcoal)]">
                        {feature.label}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ═══════════════ TESTIMONIALS ═══════════════ */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--boutique-crimson)]">
                Testimonials
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--boutique-charcoal)] sm:text-4xl lg:text-5xl"
              >
                What Our Customers Say
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
                <Star className="h-4 w-4 text-[var(--boutique-gold)]" />
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
              </div>
            </motion.div>

            {/* Desktop Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={staggerContainer}
              className="mt-16 hidden gap-6 lg:grid lg:grid-cols-3"
            >
              {testimonials.map((t, i) => (
                <motion.div key={t.name} variants={fadeInUp} custom={i}>
                  <Card className="h-full border-0 bg-[var(--boutique-cream)] py-6 shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <CardContent className="flex flex-col gap-4 pt-0">
                      {/* Stars */}
                      <div className="flex gap-1">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star
                            key={j}
                            className="h-4 w-4 fill-[var(--boutique-gold)] text-[var(--boutique-gold)]"
                          />
                        ))}
                      </div>
                      {/* Text */}
                      <p className="text-sm leading-relaxed text-[var(--boutique-charcoal)]/70">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      {/* Author */}
                      <div className="mt-auto flex items-center gap-3 border-t border-[var(--boutique-gold)]/20 pt-4">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${t.color}`}
                        >
                          {t.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--boutique-charcoal)]">
                            {t.name}
                          </p>
                          <p className="text-xs text-[var(--boutique-charcoal)]/50">
                            {t.location}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* Mobile Carousel */}
            <div className="mt-16 lg:hidden">
              <Carousel
                opts={{ loop: true }}
                className="mx-auto w-full max-w-sm"
              >
                <CarouselContent>
                  {testimonials.map((t) => (
                    <CarouselItem key={t.name}>
                      <Card className="h-full border-0 bg-[var(--boutique-cream)] py-6 shadow-md">
                        <CardContent className="flex flex-col gap-4 pt-0">
                          <div className="flex gap-1">
                            {Array.from({ length: t.rating }).map((_, j) => (
                              <Star
                                key={j}
                                className="h-4 w-4 fill-[var(--boutique-gold)] text-[var(--boutique-gold)]"
                              />
                            ))}
                          </div>
                          <p className="text-sm leading-relaxed text-[var(--boutique-charcoal)]/70">
                            &ldquo;{t.text}&rdquo;
                          </p>
                          <div className="mt-auto flex items-center gap-3 border-t border-[var(--boutique-gold)]/20 pt-4">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white ${t.color}`}
                            >
                              {t.initials}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-[var(--boutique-charcoal)]">
                                {t.name}
                              </p>
                              <p className="text-xs text-[var(--boutique-charcoal)]/50">
                                {t.location}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-0 hidden sm:flex" />
                <CarouselNext className="right-0 hidden sm:flex" />
              </Carousel>
            </div>
          </div>
        </section>

        {/* ═══════════════ CONTACT ═══════════════ */}
        <section id="contact" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeInUp}
              className="text-center"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--boutique-crimson)]">
                Get in Touch
              </p>
              <h2
                className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-bold text-[var(--boutique-charcoal)] sm:text-4xl lg:text-5xl"
              >
                Visit Us
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
                <MapPin className="h-4 w-4 text-[var(--boutique-gold)]" />
                <div className="h-px w-12 bg-[var(--boutique-gold)]" />
              </div>
            </motion.div>

            <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-[var(--boutique-charcoal)]">
                    Store Information
                  </h3>
                  <p className="mt-2 text-[var(--boutique-charcoal)]/60">
                    We&apos;d love to see you at our boutique. Visit us to explore our full collection in person.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    {
                      icon: MapPin,
                      title: 'Address',
                      lines: ['Ason, Kathmandu', 'Nepal 44600'],
                    },
                    {
                      icon: Phone,
                      title: 'Phone',
                      lines: ['+977-1-4245678', '+977-9801234567'],
                    },
                    {
                      icon: Mail,
                      title: 'Email',
                      lines: ['info@buharriboutique.com.np'],
                    },
                    {
                      icon: Clock,
                      title: 'Opening Hours',
                      lines: ['Sun - Fri: 10:00 AM - 8:00 PM', 'Saturday: 10:00 AM - 5:00 PM'],
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--boutique-crimson)]/10">
                        <item.icon
                          className="h-5 w-5"
                          style={{ color: 'var(--boutique-crimson)' }}
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-[var(--boutique-charcoal)]">
                          {item.title}
                        </p>
                        {item.lines.map((line) => (
                          <p
                            key={line}
                            className="text-sm text-[var(--boutique-charcoal)]/60"
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Decorative map placeholder */}
                <div className="mt-8 h-48 w-full overflow-hidden rounded-lg border border-[var(--boutique-gold)]/20 bg-[var(--boutique-charcoal)]">
                  <div className="flex h-full flex-col items-center justify-center text-white/40">
                    <MapPin className="mb-2 h-8 w-8" />
                    <p className="text-sm">Ason, Kathmandu</p>
                    <p className="text-xs text-white/20">Visit us at our store</p>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
              >
                <Card className="border-0 bg-white p-6 shadow-lg sm:p-8">
                  <CardContent className="pt-0">
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-[var(--boutique-charcoal)]">
                      Send us a Message
                    </h3>
                    <p className="mt-1 text-sm text-[var(--boutique-charcoal)]/50">
                      Have a question? We&apos;ll get back to you soon.
                    </p>
                    <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-[var(--boutique-charcoal)]"
                        >
                          Name
                        </label>
                        <Input
                          id="name"
                          placeholder="Your full name"
                          className="border-[var(--boutique-gold)]/30 bg-[var(--boutique-cream)]/50 focus-visible:border-[var(--boutique-gold)] focus-visible:ring-[var(--boutique-gold)]/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-[var(--boutique-charcoal)]"
                        >
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          className="border-[var(--boutique-gold)]/30 bg-[var(--boutique-cream)]/50 focus-visible:border-[var(--boutique-gold)] focus-visible:ring-[var(--boutique-gold)]/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="message"
                          className="text-sm font-medium text-[var(--boutique-charcoal)]"
                        >
                          Message
                        </label>
                        <Textarea
                          id="message"
                          placeholder="How can we help you?"
                          rows={4}
                          className="border-[var(--boutique-gold)]/30 bg-[var(--boutique-cream)]/50 focus-visible:border-[var(--boutique-gold)] focus-visible:ring-[var(--boutique-gold)]/20 resize-none"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full bg-[var(--boutique-crimson)] py-6 text-sm font-semibold uppercase tracking-widest text-white transition-all hover:bg-[var(--boutique-crimson)]/90 hover:shadow-lg"
                      >
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ═══════════════ FOOTER ═══════════════ */}
      <footer className="bg-[var(--boutique-charcoal)] text-white">
        {/* Main Footer */}
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2">
                <img
                  src="/boutique-logo.png"
                  alt="Buharri Boutique"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <span
                  className="font-[family-name:var(--font-playfair)] text-lg font-semibold"
                  style={{ color: 'var(--boutique-gold)' }}
                >
                  Buharri Boutique
                </span>
              </div>
              <p className="mt-4 max-w-xs text-sm text-white/50">
                Where Tradition Meets Elegance. Discover the finest collection of
                traditional Nepali fashion, handcrafted with love and heritage.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-[var(--boutique-gold)] hover:text-[var(--boutique-gold)]"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-[var(--boutique-gold)] hover:text-[var(--boutique-gold)]"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-[var(--boutique-gold)] hover:text-[var(--boutique-gold)]"
                  aria-label="WhatsApp"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-[family-name:var(--font-playfair)] text-sm font-semibold uppercase tracking-widest"
                style={{ color: 'var(--boutique-gold)' }}
              >
                Quick Links
              </h4>
              <ul className="mt-4 space-y-3">
                {['Home', 'Collections', 'Bestsellers', 'About Us', 'Contact'].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href={`#${link.toLowerCase().replace(' ', '-')}`}
                        className="text-sm text-white/50 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Collections */}
            <div>
              <h4 className="font-[family-name:var(--font-playfair)] text-sm font-semibold uppercase tracking-widest"
                style={{ color: 'var(--boutique-gold)' }}
              >
                Collections
              </h4>
              <ul className="mt-4 space-y-3">
                {collections.map((item) => (
                  <li key={item.name}>
                    <a
                      href="#collections"
                      className="text-sm text-white/50 transition-colors hover:text-white"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-[family-name:var(--font-playfair)] text-sm font-semibold uppercase tracking-widest"
                style={{ color: 'var(--boutique-gold)' }}
              >
                Contact
              </h4>
              <ul className="mt-4 space-y-3">
                <li className="flex items-start gap-2 text-sm text-white/50">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  Ason, Kathmandu, Nepal
                </li>
                <li className="flex items-center gap-2 text-sm text-white/50">
                  <Phone className="h-4 w-4 shrink-0" />
                  +977-1-4245678
                </li>
                <li className="flex items-center gap-2 text-sm text-white/50">
                  <Mail className="h-4 w-4 shrink-0" />
                  info@buharriboutique.com.np
                </li>
                <li className="flex items-center gap-2 text-sm text-white/50">
                  <Clock className="h-4 w-4 shrink-0" />
                  10 AM - 8 PM
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
            <p className="text-xs text-white/30">
              &copy; 2026 Buharri Boutique. All Rights Reserved.
            </p>
            <div className="flex items-center gap-1 text-xs text-white/30">
              <span>Crafted with</span>
              <Heart className="h-3 w-3 fill-[var(--boutique-crimson)] text-[var(--boutique-crimson)]" />
              <span>in Nepal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
