import { agents } from '@/data/Agent';

const Feedback = () => {
  return (
    <div className="bg-secondary text-white w-full py-12 md:py-16 lg:py-20 flex flex-col justify-center items-center px-4 md:px-8">
      <div className="w-full max-w-6xl mx-auto">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16">
          What Agents Are Saying
        </h1>

        {/* Agents Grid - 2 columns on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 hover:bg-white/20 transition-all duration-300 border border-white/10 hover:border-white/20 flex flex-col items-center"
            >
              {/* Agent Picture */}
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-4 border-white/30 mb-4 flex-shrink-0">
                <img src={agent.picture} alt={agent.name} className="w-full h-full object-cover" />
              </div>

              {/* Agent Name */}
              <h3 className="text-xl md:text-2xl font-semibold text-center mb-3">{agent.name}</h3>

              {/* Agent Feedback - Truncated for grid view */}
              <p className="text-sm md:text-base text-white/90 leading-relaxed text-center font-light line-clamp-6">
                "{agent.feedback}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feedback;
