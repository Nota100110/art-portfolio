import ShopSection from '@/components/ShopSection'
import BlogSection from '@/components/BlogSection'
import AboutSection from '@/components/AboutSection'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <div className="flex flex-col gap-32">
      <section id="shop">
        <ShopSection />
      </section>

      <section id="blog">
        <BlogSection />
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>
    </div>
  )
}