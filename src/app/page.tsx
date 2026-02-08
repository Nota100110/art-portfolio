"use client";

import ShopSection from '@/components/ShopSection'
import BlogSection from '@/components/BlogSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'

import Image from "next/image";
import { Carousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Home() {
  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen">
      
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-6">
        <h1 className="text-5xl font-extrabold mb-4">Tima the Artist</h1>
        <p className="text-lg max-w-xl mb-8 text-gray-700">
          A minimal gallery showcasing original digital and traditional artwork.
        </p>
        <a
          href="#shop"
          className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 transition"
        >
          View Shop
        </a>
      </section>

      {/* Gallery / Featured Art */}
      <section id="shop" className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-8 text-center">Featured Art</h2>

        <Carousel>
          <Carousel.Item>
            <Image
              src="/art1.jpg"
              alt="Artwork 1"
              width={800}
              height={600}
              className="mx-auto object-contain"
            />
            <Carousel.Caption>
              <h3>Artwork 1</h3>
              <p>Description for artwork 1</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <Image
              src="/art2.jpg"
              alt="Artwork 2"
              width={800}
              height={600}
              className="mx-auto object-contain"
            />
            <Carousel.Caption>
              <h3>Artwork 2</h3>
              <p>Description for artwork 2</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <Image
              src="/art3.jpg"
              alt="Artwork 3"
              width={800}
              height={600}
              className="mx-auto object-contain"
            />
            <Carousel.Caption>
              <h3>Artwork 3</h3>
              <p>Description for artwork 3</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        
      </section>

      {/* About */}
      <section className="py-16 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">About the Artist</h2>
        <p className="text-gray-700">
          Tima is a contemporary digital artist exploring color and form. Inspired by everyday life, Tima creates immersive visuals that invite you to pause and reflect.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p className="text-gray-700 mb-6">
          For commissions or inquiries, reach out below.
        </p>
        <a href="mailto:tima@example.com" className="px-6 py-3 bg-black text-white rounded hover:bg-gray-800 transition">
          Email Me
        </a>
      </section>

    </div>
  );
}