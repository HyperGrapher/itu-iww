"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react"
import Image from "next/image"

export default function IWW2025Page() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const slides = ["/modern-academic-conference-venue-with-attendees.jpg", "/research-laboratory-with-advanced-technology.jpg", "/international-conference-hall-presentation.jpg"]

  const navItems = [
    "HOMEPAGE",
    "THEMES",
    "PROGRAM & VENUES",
    "SUBMISSION",
    "REGISTRATION",
    "PUBLICATIONS",
    "FURTHER INFORMATION",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-background shadow-md">
        {/* Logo Section */}
        <div className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4 flex justify-center">
            <Image
              src="https://iww.itu.edu.tr/images/librariesprovider119/default-album/banner.jpg?sfvrsn=f950fca5_2&MaxWidth=440&MaxHeight=72&ScaleUp=false&Quality=High&Method=ResizeFitToAreaArguments&Signature=971F5AF52770A291E216D6E2C27D04CB21279008"
              alt="IWW 2025 Conference Logo"
              width={440}
              height={72}
              className="h-16 w-auto"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="bg-primary">
          <div className="container mx-auto px-4">
            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center justify-center py-3 gap-1">
              {navItems.map((item) => (
                <button
                  key={item}
                  className="px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary-foreground/10 transition-colors rounded"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Navigation */}
            <div className="lg:hidden flex items-center justify-between py-3">
              <span className="text-primary-foreground font-semibold text-sm">MENU</span>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-primary-foreground">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Dropdown */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-primary-foreground/5 border-t border-primary-foreground/20">
              <div className="container mx-auto px-4 py-2 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item}
                    className="block w-full text-left px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Image Slider */}
      <section className="relative w-full h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden bg-muted">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image src={slide || "/placeholder.svg"} alt={`Slide ${index + 1}`} fill className="object-cover" />
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-full transition-colors"
          aria-label="Previous slide"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background text-foreground p-2 rounded-full transition-colors"
          aria-label="Next slide"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? "bg-primary w-8" : "bg-background/60 hover:bg-background/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Main Content Area with Three Columns */}
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Aside */}
          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-sm text-primary mb-3 uppercase tracking-wide">Quick Links</h3>
              <nav className="space-y-2">
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Call for Papers
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Distinguished Speakers
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  IWW at a Glance
                </a>
                <a href="#" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  Registration
                </a>
              </nav>
            </div>

            <div className="bg-accent/30 border border-accent rounded-lg p-4">
              <h3 className="font-semibold text-sm text-accent-foreground mb-2 uppercase tracking-wide">
                Conference Date
              </h3>
              <p className="text-2xl font-bold text-primary">Nov 3-5</p>
              <p className="text-sm text-muted-foreground">2025</p>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-8 space-y-8">
            <div className="bg-card border border-border rounded-lg p-6 lg:p-8 shadow-sm">
              <h1 className="text-3xl lg:text-4xl font-bold text-primary mb-6 text-balance">Welcome to IWW 2025!</h1>

              <div className="prose prose-slate max-w-none space-y-4 text-foreground">
                <p className="text-base leading-relaxed">
                  The 12th International Conference of Image Processing, Wavelet and Applications on Real World Problems
                  (IWW 2025) is going to be held in a hybrid mode, which blends both physical and virtual participation,
                  between <strong>November 3 and 5, 2025</strong> at Istanbul Technical University, Istanbul, Türkiye.
                </p>

                <p className="text-base leading-relaxed">
                  The aims of IWW conference are to ensure, maintain and enhance the successful and rooted tradition of
                  the academic event by providing the participants with the opportunity to discuss recent challenges,
                  compelling issues across different scientific theoretical, computational and applied disciplines. The
                  conference serves to offer novel and innovative methods to be employed in diverse academic,
                  industrial, economic, scientific and professional domains for the purpose of advancing technologies,
                  application areas and approaches to attain applicable solutions. In tandem with these purposes and
                  inputs, IWW conference is going to foster and reinforce productive cooperation between the following
                  entities, namely universities-universities, universities-industries as well as public
                  domains-universities-industries. Besides these, the significance of wavelets, theory and applications
                  used for extracting information from different spectra are foregrounded among the other conference
                  themes within the intersection and upon the foundation of mathematics. The conference, thereby, is
                  intended to be an academic opportunity for scholars, researchers, practitioners, and so forth to
                  discuss and disseminate related experience, theories, ideas and implementations besides fostering
                  steady and extensive collaboration in their respective fields. Thus, it is a great pleasure and honor
                  to invite you to this academic event of ours with profound exchange of information and ideas aside
                  from thought-provoking discussions.
                </p>

                <p className="text-base leading-relaxed italic">
                  Sincerely Yours,
                  <br />
                  General Chairs and Organizing Committee Members of IWW 2025
                </p>
              </div>
            </div>

            {/* Important Dates */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 rounded-lg p-6 lg:p-8">
              <h2 className="text-2xl font-bold text-primary mb-6">Important Dates:</h2>
              <div className="space-y-3 text-sm">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">Deadline for abstract submission:</span>
                  <span className="text-muted-foreground">
                    <span className="line-through">August 25, 2025</span> October 22, 2025
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">
                    Deadline for full paper (conference proceeding) submission:
                  </span>
                  <span className="text-muted-foreground">
                    <span className="line-through">August 25, 2025</span> October 22, 2025
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">
                    Deadline for proposals for special sessions submission:
                  </span>
                  <span className="text-muted-foreground">
                    <span className="line-through">August 4, 2025</span> September 8, 2025
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">
                    Notification of abstract/full papers' (conference proceeding) acceptance:
                  </span>
                  <span className="text-muted-foreground">September 8, 2025 October 24, 2025</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">Early bird registration:</span>
                  <span className="text-muted-foreground">September 22, 2025 October 25, 2025</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">Camera-ready paper submission:</span>
                  <span className="text-muted-foreground">September 29, 2025 October 25, 2025</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">Source file submission:</span>
                  <span className="text-muted-foreground">October 25, 2025 (hard deadline)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2 border-b border-border/50">
                  <span className="font-medium text-foreground">
                    Deadline of author late registration for paper publication in proceedings:
                  </span>
                  <span className="text-muted-foreground">October 25, 2025 (hard deadline)</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2">
                  <span className="font-bold text-primary">IWW 2025 Conference:</span>
                  <span className="font-bold text-primary">November 3-5, 2025</span>
                </div>
              </div>
            </div>

            {/* Additional Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a
                href="#"
                className="bg-card border-2 border-primary hover:bg-primary/5 rounded-lg p-6 text-center transition-all hover:shadow-md group"
              >
                <h3 className="font-semibold text-primary group-hover:underline">Information on Call for Papers</h3>
              </a>
              <a
                href="#"
                className="bg-card border-2 border-primary hover:bg-primary/5 rounded-lg p-6 text-center transition-all hover:shadow-md group"
              >
                <h3 className="font-semibold text-primary group-hover:underline">
                  Information on Our Distinguished Speakers
                </h3>
              </a>
              <a
                href="#"
                className="bg-card border-2 border-primary hover:bg-primary/5 rounded-lg p-6 text-center transition-all hover:shadow-md group"
              >
                <h3 className="font-semibold text-primary group-hover:underline">IWW 2025 at a Glance</h3>
              </a>
            </div>

            {/* Contact Information */}
            <div className="bg-card border border-border rounded-lg p-6 lg:p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-primary mb-6">Contact Information:</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Professor Dr. Yeliz Karaca (IWW General Chair)</h3>
                  <p className="text-sm text-muted-foreground">
                    University of Massachusetts Chan Medical School, Worcester, MA 01655, USA
                  </p>
                  <p className="text-sm text-primary mt-1">
                    Email:{" "}
                    <a href="mailto:yeliz.karaca@ieee.org" className="hover:underline">
                      yeliz.karaca@ieee.org
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Professor Dr. Nizamettin Aydın</h3>
                  <p className="text-sm text-muted-foreground">
                    İstanbul Technical University, Faculty of Computer and Informatics, İTÜ Ayazağa Campus, Maslak
                    34469, Istanbul-Türkiye
                  </p>
                  <p className="text-sm text-primary mt-1">
                    Email:{" "}
                    <a href="mailto:naydin@itu.edu.tr" className="hover:underline">
                      naydin@itu.edu.tr
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </main>

          {/* Right Aside */}
          <aside className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-sm text-primary mb-3 uppercase tracking-wide">Important</h3>
              <div className="space-y-3">
                <div className="bg-accent/20 rounded p-3">
                  <p className="text-xs font-medium text-accent-foreground">Hybrid Mode</p>
                  <p className="text-xs text-muted-foreground mt-1">Physical & Virtual Participation</p>
                </div>
                <div className="bg-primary/10 rounded p-3">
                  <p className="text-xs font-medium text-primary">Location</p>
                  <p className="text-xs text-muted-foreground mt-1">Istanbul Technical University, Istanbul, Türkiye</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-6 shadow-md">
              <h3 className="font-bold text-sm mb-2 uppercase tracking-wide">Stay Updated</h3>
              <p className="text-xs mb-4 opacity-90">Subscribe to receive conference updates and announcements</p>
              <button className="w-full bg-background text-primary hover:bg-background/90 font-medium py-2 px-4 rounded transition-colors text-sm">
                Subscribe
              </button>
            </div>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-sm opacity-90">
              © 2025 Istanbul Technical University - 12th International Conference on Image Processing, Wavelet and
              Applications
            </p>
            <p className="text-xs opacity-75 mt-2">IWW 2025 | November 3-5, 2025</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
