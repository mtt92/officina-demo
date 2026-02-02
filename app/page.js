'use client';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Stats from '../components/Stats';
import Reviews from '../components/Reviews';
import Contact from '../components/Contact';
import FloatingActions from '../components/FloatingActions';
import Footer from '../components/Footer';
import BookingModal from '../components/BookingModal';

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const openBooking = () => setBookingOpen(true);

  return (
    <>
      <Navbar onBook={openBooking} />
      <Hero />
      <Services onBook={openBooking} />
      <Gallery />
      <Stats />
      <Reviews />
      <Contact />
      <Footer />
      <FloatingActions />
      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
