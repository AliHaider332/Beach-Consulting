const Mission = () => {
  return (
    <section className="min-h-screen bg-white flex items-center justify-center px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap justify-between items-center">
          {/* Left */}
          <div className="">
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">Our Mission</h1>

            <div className="mt-6 h-1 w-20 rounded-full bg-secondary" />
          </div>

          {/* Right */}
          <div className="md:w-[40%] gap-5 md:gap-2">
            <p className="text-lg leading-8 text-gray-600 md:text-xl">
              We empower people with life-changing healthcare solutions while supporting the agents
              who bring that vision to life. Our team is the driving force behind delivering a
              message of HOPE and opportunity, and we’re dedicated to fostering their success every
              step of the way. Together, we create meaningful change—one policy at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
