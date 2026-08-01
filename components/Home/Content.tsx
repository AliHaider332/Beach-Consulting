'use client';
import { useRouter } from 'next/navigation';

const About = () => {
  const router = useRouter();
  return (
    <div className="flex w-full justify-center items-center flex-col px-4 md:px-8 py-12 md:py-20 lg:py-28">
      <div className="w-full max-w-2xl mx-auto">
        {/* Main content block */}
        <div className="text-center mb-12 md:mb-16 flex flex-col gap-6 md:gap-8">
          <h2 className="font-poppins tracking-[0.06em] text-[2rem] md:text-[2.5rem]  font-semibold leading-tight md:leading-tight lg:leading-tight">
            Helping people get healthy is one of the best things you can do.
          </h2>

          <div className="space-y-4 md:space-y-5 text-[1rem] font-light text-gray-700 leading-relaxed ">
            <p>
              At Beach Consulting, we connect people to healthcare solutions that change their
              lives.
              <br />
              Our agents are the engine that drives our message of HOPE.
            </p>
            <p>
              Elevate your sales career with mentorship that matters. Join a high-performing team
              dedicated to your growth and success.
            </p>
          </div>
        </div>

        {/* Button block */}
        <div className="flex justify-center mb-12 md:mb-16">
          <button
            className="bg-secondary hover:bg-secondary-hover active:bg-secondary-active text-white  py-3.5 px-10 rounded-lg transition-all duration-200 text-base md:text-lg shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95 cursor-pointer"
            onClick={() => {
              router.push('/apply');
            }}
          >
            Apply Now
          </button>
        </div>

        {/* Bottom content block */}
        <div className="text-center">
          <h3 className="font-poppins tracking-[0.06em] text-[2rem] font-semibold leading-tight md:leading-tight lg:leading-tight">
            The Beach Consulting difference:
          </h3>

          <div className=" flex flex-col">
            {/* Unmatched Mentorship */}
            <div className="flex flex-col p-6 md:p-8">
              <p className="font-semibold text-lg md:text-xl mb-2">Unmatched Mentorship</p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                Receive hands-on guidance from experienced leaders who are dedicated to your
                success.
              </p>
            </div>

            {/* Proven Success Blueprint */}
            <div className="flex flex-col p-6 md:p-8">
              <p className="font-semibold text-lg md:text-xl mb-2">Proven Success Blueprint</p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                Work with a time-tested system that helps you achieve your goals efficiently and
                effectively.
              </p>
            </div>

            {/* Limitless Earning Potential */}
            <div className="flex flex-col p-6 md:p-8">
              <p className="font-semibold text-lg md:text-xl mb-2">Limitless Earning Potential</p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                Your hard work directly determines your success—there's no ceiling to what you can
                achieve.
              </p>
            </div>

            {/* Dynamic Team Environment */}
            <div className="flex flex-col p-6 md:p-8">
              <p className="font-semibold text-lg md:text-xl mb-2">Dynamic Team Environment</p>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                Be part of a driven and collaborative group that celebrates ambition and fosters
                personal growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
