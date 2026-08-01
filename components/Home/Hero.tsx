'use client';
import { Menu, X } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const Hero = () => {


  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* linear Overlay for better text visibility
      <div className="absolute top-0 left-0 w-full h-full bg-linear-to-b from-black/60 via-black/30 to-black/70"></div> */}


    </div>
  );
};

export default Hero;
