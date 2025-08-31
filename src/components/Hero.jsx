import React from 'react';

const Hero = ({ images, onPrimaryClick }) => {
  return (
    <section id="home" className="relative gradient-bg">
      <div className="container mx-auto grid gap-12 py-16 lg:grid-cols-2">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[var(--text-primary)]">Your home away from home</h1>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed mt-6">Experience the warmth of Georgian Oasis...</p>
          <button onClick={onPrimaryClick} className="button-primary mt-8 px-8 py-4 text-white">
            Schedule a Tour
          </button>
        </div>
        <div>
          <img src={images[0].src} alt={images[0].alt} className="w-full rounded-3xl object-cover shadow-2xl" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
