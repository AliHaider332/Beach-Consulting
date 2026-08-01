'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { Plus, Minus } from 'lucide-react';

interface Leader {
  id: number;
  name: string;
  title: string;
  about: string;
  picture: string;
}

// Individual Leader Card Component - Completely Independent
const LeaderCard = ({ leader }: { leader: Leader }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Image Section */}
      <div className="relative w-full aspect-4/5 bg-gray-100">
        {leader.picture ? (
          <Image
            src={leader.picture}
            alt={leader.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-secondary to-secondary-hover text-white text-6xl font-bold">
            {leader.name.charAt(0)}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-1">
        {/* Light Bar Above Header */}
        <div className="w-full h-0.5 bg-linear-to-r from-transparent via-secondary-hover to-transparent opacity-50 mb-4"></div>

        {/* Name, Title, and Toggle Button in one row */}
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex-1">
            <h4 className="text-xl md:text-2xl font-bold text-gray-800">{leader.name}</h4>
            <p className="text-sm md:text-base text-secondary font-medium mt-1">{leader.title}</p>
          </div>

          {/* Toggle Button - Integrated with heading */}
          <button
            onClick={toggleExpand}
            className="shrink-0 w-10 h-10 rounded-full text-secondary hover:text-secondary-hover  flex items-center justify-center transition-all duration-300 hover:scale-105 mt-1 cursor-pointer"
            aria-expanded={isExpanded}
          >
            {isExpanded ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>
        </div>

        {/* Light Bar Below Header */}
        <div className="w-full h-0.5 bg-linear-to-r from-transparent via-secondary to-transparent opacity-50 mb-4"></div>

        {/* Expanded Content */}
        <div
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="pt-4">
            <div className="text-gray-600 leading-relaxed whitespace-pre-line text-sm">
              {leader.about}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Leadership = () => {
  const leader1: Leader = {
    id: 1,
    name: 'Eric Horstmeyer',
    title: 'Divisional Sales Leader',
    about: `Eric Horstmeyer brings years of experience and a wealth of knowledge to his role as Divisional Sales Leader at Beach Consulting. Known for his strategic thinking and steady leadership, Eric has played a pivotal role in shaping a dynamic, results-driven team that delivers exceptional healthcare solutions to clients across the region.

Eric's approach to leadership is grounded in collaboration and mentorship. He takes pride in helping agents develop their skills, overcome challenges, and build successful careers in a competitive industry. With a focus on growth and innovation, Eric fosters an environment where team members feel empowered to take charge of their goals and achieve lasting success.

Outside of work, Eric enjoys spending time with his family and exploring new opportunities for personal growth. His dedication to both his team and his own continuous improvement is what makes him an inspiring leader and a driving force behind Beach Consulting's success.`,
    picture: '/leader1.png',
  };

  const leader2: Leader = {
    id: 2,
    name: 'Leah Tewell',
    title: 'Satellite Sales Leader',
    about: `Leah Tewell is all about helping people succeed. As the Satellite Division Sales Leader at Beach Consulting, she's built a reputation for being both a hands-on mentor and an industry expert. With years of experience in health insurance and underwriting, Leah knows how to navigate the tough stuff and make it simple for her team to thrive.

Leah's leadership style is all about collaboration and connection. She's passionate about creating a culture where people feel supported, valued, and excited to grow. Whether it's tackling a complex case or celebrating a big win, Leah is always there to guide her team and cheer them on.

What sets Leah apart is her ability to combine business know-how with a personal touch. She's not just a leader—she's someone who genuinely cares about helping others achieve their goals. At Beach Consulting, Leah has created a space where driven professionals can take their careers to the next level while being part of a supportive and energetic team.

Outside of work, Leah loves to travel, try new foods, dance on tables, and spend time with friends and family. She's the kind of person who brings energy and positivity wherever she goes, making her a natural fit to lead and inspire at Beach Consulting.`,
    picture: '/leader2.png',
  };

  return (
    <section className="w-full py-16 px-4 md:py-24 bg-white lg:my-15">
      <div className="max-w-3xl mx-auto">
        {/* Header Section with Light Bars */}
        <div className="text-center mb-12 md:mb-16">
          {/* Light Bar Above Header */}
          <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-secondary-hover to-transparent mx-auto mb-4"></div>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            Leadership Spotlight
          </h3>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            These are the leaders taking the Division to new heights
          </p>

          {/* Light Bar Below Header */}
          <div className="w-24 h-0.5 bg-linear-to-r from-transparent via-secondary to-transparent mx-auto mt-4"></div>
        </div>

        {/* Leaders Grid - Side by Side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <LeaderCard leader={leader1} />
          <LeaderCard leader={leader2} />
        </div>
      </div>
    </section>
  );
};

export default Leadership;
