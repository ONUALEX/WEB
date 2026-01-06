import React, { useEffect, useState } from 'react';
import { Star, MapPin, Phone, Clock, Camera, Mail, Facebook, Instagram, Twitter, ChevronRight } from 'lucide-react';
import { mockData } from '../data/mock';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitStatus, setSubmitStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await axios.post(`${API}/contact`, formData);
      if (response.status === 201) {
        setSubmitStatus('Thank you! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitStatus(''), 5000);
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setSubmitStatus('Failed to submit. Please try again or call us directly.');
      setTimeout(() => setSubmitStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, { email: newsletterEmail });
      if (response.status === 201) {
        setSubmitStatus('Successfully subscribed to newsletter!');
        setNewsletterEmail('');
        setTimeout(() => setSubmitStatus(''), 5000);
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      if (error.response?.status === 400) {
        setSubmitStatus('This email is already subscribed!');
      } else {
        setSubmitStatus('Failed to subscribe. Please try again.');
      }
      setTimeout(() => setSubmitStatus(''), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full" style={{ background: 'linear-gradient(135deg, #6B1835 0%, #D4AF37 100%)' }}></div>
              <h1 className="text-xl md:text-2xl font-bold font-serif" style={{ color: 'var(--color-burgundy)' }}>
                {mockData.gallery.name}
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#about" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-charcoal)' }}>About</a>
              <a href="#gallery" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-charcoal)' }}>Gallery</a>
              <a href="#visit" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-charcoal)' }}>Visit</a>
              <a href="#contact" className="text-sm font-medium hover:underline" style={{ color: 'var(--color-charcoal)' }}>Contact</a>
            </nav>
            <a href="tel:08033322885" className="btn-primary text-sm px-6 py-2">Call Now</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden" style={{ marginTop: '0' }}>
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.pexels.com/photos/2261165/pexels-photo-2261165.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Art Gallery Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(107, 24, 53, 0.85) 0%, rgba(44, 44, 44, 0.75) 100%)' }}></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in-up">
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif mb-6" style={{ color: 'var(--color-cream)' }}>
            Where Art Meets Culture
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl mb-4" style={{ color: 'var(--color-gold)' }}>In the Heart of Abuja</p>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto" style={{ color: 'var(--color-beige)' }}>
            Experience Nigeria's premier art gallery showcasing diverse artworks across two magnificent floors
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#visit" className="btn-primary text-base px-8 py-3">Plan Your Visit</a>
            <a href="#gallery" className="btn-secondary text-base px-8 py-3" style={{ borderColor: 'var(--color-gold)', color: 'var(--color-gold)' }}>
              Explore Gallery
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="rotate-90" size={32} style={{ color: 'var(--color-gold)' }} />
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="scroll-reveal section-padding" style={{ background: 'var(--color-off-white)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card-hover bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="flex justify-center items-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} fill={i < 4 ? 'var(--color-gold)' : 'none'} stroke="var(--color-gold)" />
                ))}
              </div>
              <h3 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>{mockData.gallery.rating}</h3>
              <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>{mockData.gallery.reviews} Reviews</p>
            </div>

            <div className="card-hover bg-white rounded-lg shadow-lg p-6 text-center">
              <Clock size={48} className="mx-auto mb-3" style={{ color: 'var(--color-burgundy)' }} />
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Open Daily</h3>
              <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>Until 7:00 PM</p>
            </div>

            <div className="card-hover bg-white rounded-lg shadow-lg p-6 text-center">
              <div className="text-5xl font-bold mb-3" style={{ color: 'var(--color-gold)' }}>FREE</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Admission</h3>
              <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>No Entry Fee</p>
            </div>

            <div className="card-hover bg-white rounded-lg shadow-lg p-6 text-center">
              <Camera size={48} className="mx-auto mb-3" style={{ color: 'var(--color-burgundy)' }} />
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Photo Friendly</h3>
              <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>With the art</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-reveal section-padding" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 gold-accent" style={{ color: 'var(--color-burgundy)' }}>
                A Cultural Landmark in Abuja
              </h2>
              <p className="text-lg mb-6 leading-relaxed" style={{ color: 'var(--color-charcoal)' }}>
                {mockData.gallery.description}
              </p>
              <p className="text-lg mb-6 leading-relaxed" style={{ color: 'var(--color-charcoal-light)' }}>
                Located in the prestigious Wuse district, our two-floor gallery space offers an immersive journey through 
                contemporary and traditional art forms. From striking paintings to captivating sculptures, each piece tells 
                a unique story.
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="px-4 py-2 rounded-full" style={{ background: 'var(--color-beige)' }}>
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-burgundy)' }}>Two Floors</span>
                </div>
                <div className="px-4 py-2 rounded-full" style={{ background: 'var(--color-beige)' }}>
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-burgundy)' }}>Regular Exhibitions</span>
                </div>
                <div className="px-4 py-2 rounded-full" style={{ background: 'var(--color-beige)' }}>
                  <span className="text-sm font-semibold" style={{ color: 'var(--color-burgundy)' }}>Restaurant Nearby</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1269968/pexels-photo-1269968.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Contemporary Art"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-lg" style={{ background: 'var(--color-gold)', opacity: '0.2', zIndex: '-1' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Highlights */}
      <section id="gallery" className="scroll-reveal section-padding" style={{ background: 'var(--color-off-white)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" style={{ color: 'var(--color-burgundy)' }}>
              What to Expect
            </h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--color-charcoal-light)' }}>
              Discover a diverse collection spanning multiple artistic disciplines and cultural perspectives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockData.highlights.map((highlight, index) => (
              <div key={index} className="card-hover bg-white rounded-lg overflow-hidden shadow-lg" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="h-64 overflow-hidden">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 font-serif" style={{ color: 'var(--color-burgundy)' }}>
                    {highlight.title}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-charcoal-light)' }}>
                    {highlight.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Information */}
      <section id="visit" className="scroll-reveal section-padding" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" style={{ color: 'var(--color-burgundy)' }}>
              Plan Your Visit
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex items-start space-x-4 p-6 rounded-lg" style={{ background: 'var(--color-off-white)' }}>
                <MapPin size={32} className="flex-shrink-0 mt-1" style={{ color: 'var(--color-burgundy)' }} />
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Address</h3>
                  <p className="text-base" style={{ color: 'var(--color-charcoal)' }}>{mockData.gallery.address}</p>
                  <a href="https://maps.google.com/?q=18+Libreville+Crescent+Wuse+Abuja" target="_blank" rel="noopener noreferrer" 
                     className="inline-block mt-2 text-sm font-semibold hover:underline" style={{ color: 'var(--color-gold)' }}>
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 rounded-lg" style={{ background: 'var(--color-off-white)' }}>
                <Phone size={32} className="flex-shrink-0 mt-1" style={{ color: 'var(--color-burgundy)' }} />
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Contact</h3>
                  <a href={`tel:${mockData.gallery.phone}`} className="text-base hover:underline" style={{ color: 'var(--color-charcoal)' }}>
                    {mockData.gallery.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 rounded-lg" style={{ background: 'var(--color-off-white)' }}>
                <Clock size={32} className="flex-shrink-0 mt-1" style={{ color: 'var(--color-burgundy)' }} />
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Opening Hours</h3>
                  <p className="text-base" style={{ color: 'var(--color-charcoal)' }}>{mockData.gallery.hours}</p>
                  <p className="text-sm mt-2 font-semibold" style={{ color: 'var(--color-gold)' }}>FREE Admission • Parking Available</p>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-6 rounded-lg" style={{ background: 'var(--color-off-white)' }}>
                <Camera size={32} className="flex-shrink-0 mt-1" style={{ color: 'var(--color-burgundy)' }} />
                <div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--color-burgundy)' }}>Photography Policy</h3>
                  <p className="text-base" style={{ color: 'var(--color-charcoal)' }}>
                    {mockData.gallery.photoPolicy}
                  </p>
                </div>
              </div>
            </div>

            <div className="h-96 lg:h-full rounded-lg overflow-hidden shadow-xl">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.9779!2d7.4875!3d9.0579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMDMnMjguNCJOIDfCsDI5JzE1LjAiRQ!5e0!3m2!1sen!2sng!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Thought Pyramid Art Centre Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor Reviews */}
      <section className="scroll-reveal section-padding" style={{ background: 'var(--color-off-white)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" style={{ color: 'var(--color-burgundy)' }}>
              What Visitors Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockData.reviews.slice(0, 3).map((review, index) => (
              <div key={index} className="card-hover bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < review.rating ? 'var(--color-gold)' : 'none'} stroke="var(--color-gold)" />
                  ))}
                </div>
                <p className="text-base mb-4 italic" style={{ color: 'var(--color-charcoal)' }}>"{review.text}"</p>
                <p className="text-sm font-semibold" style={{ color: 'var(--color-burgundy)' }}>- {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Newsletter */}
      <section id="contact" className="scroll-reveal section-padding" style={{ background: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 gold-accent" style={{ color: 'var(--color-burgundy)' }}>
                Get in Touch
              </h2>
              <p className="text-lg mb-8" style={{ color: 'var(--color-charcoal-light)' }}>
                Have questions about exhibitions, private events, or partnerships? We'd love to hear from you.
              </p>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input 
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
                  style={{ borderColor: 'var(--color-beige)' }}
                />
                <input 
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
                  style={{ borderColor: 'var(--color-beige)' }}
                />
                <textarea 
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border-2 focus:outline-none"
                  style={{ borderColor: 'var(--color-beige)' }}
                ></textarea>
                <button type="submit" className="btn-primary w-full py-3 text-base" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>

              {submitStatus && (
                <div className="mt-4 p-4 rounded-lg text-center" style={{ background: 'var(--color-gold)', color: 'white' }}>
                  {submitStatus}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center" style={{ background: 'var(--color-off-white)', padding: '3rem', borderRadius: '1rem' }}>
              <h3 className="text-3xl font-bold font-serif mb-4" style={{ color: 'var(--color-burgundy)' }}>
                Stay Updated
              </h3>
              <p className="text-base mb-6" style={{ color: 'var(--color-charcoal-light)' }}>
                Subscribe to our newsletter for exhibition updates, artist features, and exclusive event invitations.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg border-2 focus:outline-none"
                  style={{ borderColor: 'var(--color-beige)' }}
                />
                <button type="submit" className="btn-primary px-6 py-3 whitespace-nowrap" disabled={isSubmitting}>
                  {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>

              <div className="flex items-center space-x-4 mt-8">
                <p className="text-sm font-semibold" style={{ color: 'var(--color-charcoal)' }}>Follow Us:</p>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                  <Facebook size={24} style={{ color: 'var(--color-burgundy)' }} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                  <Instagram size={24} style={{ color: 'var(--color-burgundy)' }} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform">
                  <Twitter size={24} style={{ color: 'var(--color-burgundy)' }} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ background: 'var(--color-charcoal)', color: 'var(--color-cream)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold font-serif mb-4" style={{ color: 'var(--color-gold)' }}>
                Thought Pyramid Art Centre
              </h3>
              <p className="text-sm" style={{ color: 'var(--color-beige)' }}>
                Abuja's premier destination for contemporary and traditional art.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--color-gold)' }}>Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="hover:underline" style={{ color: 'var(--color-beige)' }}>About Us</a></li>
                <li><a href="#gallery" className="hover:underline" style={{ color: 'var(--color-beige)' }}>Gallery</a></li>
                <li><a href="#visit" className="hover:underline" style={{ color: 'var(--color-beige)' }}>Visit Info</a></li>
                <li><a href="#contact" className="hover:underline" style={{ color: 'var(--color-beige)' }}>Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4" style={{ color: 'var(--color-gold)' }}>Contact Info</h4>
              <p className="text-sm mb-2" style={{ color: 'var(--color-beige)' }}>{mockData.gallery.address}</p>
              <p className="text-sm mb-2" style={{ color: 'var(--color-beige)' }}>Phone: {mockData.gallery.phone}</p>
              <p className="text-sm" style={{ color: 'var(--color-beige)' }}>Open Daily Until 7:00 PM</p>
            </div>
          </div>

          <div className="border-t pt-8 text-center text-sm" style={{ borderColor: 'var(--color-charcoal-light)' }}>
            <p style={{ color: 'var(--color-beige)' }}>
              © {new Date().getFullYear()} Thought Pyramid Art Centre. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;