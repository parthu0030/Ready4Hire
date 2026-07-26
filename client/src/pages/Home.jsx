import { useNavigate } from "react-router-dom";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function Home() {
  const navigate = useNavigate();
  const heroRef = useScrollAnimation(0, "fade-up");
  const statsRef = useScrollAnimation(100, "scale-in");
  const bentoRef = useScrollAnimation(200, "blur-in");

  return (
    <div className="bg-background-deep text-on-surface min-h-screen">
      <main className="px-5 py-8 space-y-8 max-w-4xl mx-auto">
        {/* Hero Section */}
        <section ref={heroRef} className="space-y-6 opacity-0">
          <div className="inline-flex items-center px-3 py-1 bg-[#2C3BFF]/20 rounded-full border border-[#2C3BFF]/30">
            <span className="material-symbols-outlined text-xs mr-2 text-[#93d0df]" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#93d0df]">YOUR AI CAREER WINGMAN</span>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready<span className="text-accent-teal">4</span>Hire
              <br />
              <span className="text-surface-cream/90 text-2xl sm:text-3xl italic font-normal">Because "winging it" isn't a strategy</span>
            </h2>
            <p className="text-on-surface-variant text-base max-w-[90%]">
              Tired of wondering if your resume will get past the robots? We'll help you charm the ATS, ace the interview, and land that dream job. <span className="text-secondary font-medium">No sweat. Well, maybe a little.</span>
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            {/* CTA Primary */}
            <button 
              onClick={() => navigate("/resume")}
              className="ai-gradient-border p-5 w-full flex items-center justify-between shadow-2xl active:scale-[0.98] transition-transform cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-teal/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-accent-teal" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <div className="text-left">
                  <span className="block text-lg font-bold text-white">Analyze my resume</span>
                  <span className="block text-xs text-on-surface-variant">Instant ATS compatibility check</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-accent-teal">chevron_right</span>
            </button>

            {/* CTA Secondary */}
            <button 
              onClick={() => navigate("/landing")}
              className="w-full h-[56px] border border-outline-variant/30 rounded-xl flex items-center justify-center gap-2 hover:bg-[#629FAD]/10 transition-colors cursor-pointer active:scale-95 duration-200 text-secondary"
            >
              <span className="material-symbols-outlined text-secondary">movie</span>
              <span className="font-semibold text-sm">See the magic</span>
            </button>
          </div>
        </section>

        {/* Stats Row */}
        <section ref={statsRef} className="grid grid-cols-2 gap-4 opacity-0">
          <div className="glass-card p-4 rounded-xl">
            <span className="block text-accent-teal text-3xl font-bold">92%</span>
            <span className="block text-xs text-on-surface-variant/80 mt-1">ATS friendliness boost</span>
          </div>
          <div className="glass-card p-4 rounded-xl">
            <span className="block text-secondary text-3xl font-bold">2x</span>
            <span className="block text-xs text-on-surface-variant/80 mt-1">Interview confidence</span>
          </div>
        </section>

        {/* Bento Sections */}
        <section ref={bentoRef} className="space-y-8 opacity-0">
          {/* Next Interview Card */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-accent-teal">psychology_alt</span>
              Next Interview
            </h3>
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="p-5 flex items-start gap-4">
                <div className="flex-grow">
                  <span className="text-xs text-accent-teal font-bold uppercase tracking-wider">Product Designer @ Vercel</span>
                  <p className="text-base mt-1 font-semibold text-white">Technical Round & Portfolio Review</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-on-surface-variant">
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">calendar_today</span> Oct 24</span>
                    <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">schedule</span> 10:30 AM</span>
                  </div>
                </div>
                <div className="w-14 h-14 rounded-lg bg-surface-container-highest flex flex-col items-center justify-center border border-outline-variant/20">
                  <span className="text-accent-teal font-bold text-lg leading-none">24</span>
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant mt-1">OCT</span>
                </div>
              </div>
              <div className="bg-surface-variant/30 p-3 px-5 flex items-center justify-between border-t border-outline-variant/20">
                <span className="text-xs text-on-surface-variant">Ready to practice?</span>
                <button 
                  onClick={() => navigate("/interview")}
                  className="bg-accent-teal text-background-deep font-bold text-sm px-4 py-1.5 rounded-lg active:scale-95 transition-transform cursor-pointer"
                >
                  Start Prep
                </button>
              </div>
            </div>
          </div>

          {/* Resume Score Card */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2 text-white">
                <span className="material-symbols-outlined text-secondary">description</span>
                Resume Score
              </h3>
              <span className="text-xs text-secondary font-bold">Updated 2d ago</span>
            </div>
            <div className="glass-card p-5 rounded-2xl">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Circular Progress Mock */}
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle className="text-surface-container-highest" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                    <circle className="text-accent-teal" cx="48" cy="48" fill="transparent" r="40" stroke="currentColor" stroke-dasharray="251.2" stroke-dashoffset="37.6" stroke-width="8"></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-white leading-none">85</span>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold tracking-tighter mt-1">/ 100</span>
                  </div>
                </div>
                
                <div className="flex-grow w-full space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-on-surface-variant">Keywords</span>
                      <span className="text-secondary font-semibold">High</span>
                    </div>
                    <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-[90%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-on-surface-variant">Readability</span>
                      <span className="text-accent-teal font-semibold">Medium</span>
                    </div>
                    <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                      <div className="h-full bg-accent-teal w-[65%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-error-container/20 border border-[#ffb4ab]/10 rounded-xl">
                  <span className="text-[10px] text-error font-bold uppercase block mb-1">Critical Fix</span>
                  <p className="text-xs leading-tight text-white/85">Add more "System Architecture" context.</p>
                </div>
                <div className="p-3 bg-secondary-container/20 border border-[#296374]/30 rounded-xl">
                  <span className="text-[10px] text-[#97cfe2] font-bold uppercase block mb-1">Quick Win</span>
                  <p className="text-xs leading-tight text-white/85">Convert PDF to ATS-friendly format.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Suggestion Chip Scroll */}
          <div className="pb-4">
            <h3 className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest mb-3">Trending Skills in Design</h3>
            <div className="flex flex-wrap gap-2 py-1">
              <span className="whitespace-nowrap px-4 py-2 bg-surface-container rounded-full text-sm border border-[#296374]/30">System Design</span>
              <span className="whitespace-nowrap px-4 py-2 bg-surface-container rounded-full text-sm border border-[#296374]/30">Prototyping</span>
              <span className="whitespace-nowrap px-4 py-2 bg-accent-teal/10 text-accent-teal rounded-full text-sm border border-accent-teal/30">AI Prompting</span>
              <span className="whitespace-nowrap px-4 py-2 bg-surface-container rounded-full text-sm border border-[#296374]/30">Agile</span>
              <span className="whitespace-nowrap px-4 py-2 bg-surface-container rounded-full text-sm border border-[#296374]/30">User Testing</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
