'use client';

import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const Culture = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const cultureItems = [
    {
      title: 'Events',
      description: 'Team-building events that connect and inspire.',
    },
    {
      title: 'Growth',
      description: 'A clear path to career advancement.',
    },
    {
      title: 'Mentorship',
      description: 'A collaborative environment that fosters learning and growth.',
    },
  ];

  return (
    <section className="w-full py-16 px-10 md:py-24 md:px-20">
      <div className="mx-auto  ">
        <h2 className="mb-12 text-3xl font-bold text-gray-800 md:text-4xl">Our Culture</h2>

        <div className="flex flex-wrap-reverse justify-between items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {cultureItems.map((item) => (
              <div key={item.title} className=" pl-5">
                <div className="w-fit">
                  <h3 className="border-t border-b border-secondary py-3 text-2xl font-semibold text-gray-900">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Right Video */}
          <div className="relative overflow-hidden rounded-xl shadow-lg">
            <video ref={videoRef} src="/hero.mp4" className="h-[400px] w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Culture;
