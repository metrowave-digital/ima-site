import React, { useState } from 'react';
import { Calendar, Mail, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

/**
 * Redesigned Home Page for Intercultural Media Alliance
 * Consolidating styles and components for a self-contained preview.
 */
export default function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <div className="min-h-screen bg-[#1B2021] text-[#FBFAF8] font-sans selection:bg-[#FFA400] selection:text-[#1B2021] flex flex-col lg:flex-row overflow-x-hidden">
      
      {/* Left Column: Branding & Primary Content */}
      <main className="flex-1 p-8 md:p-16 lg:p-24 flex flex-col justify-center relative min-h-[60vh] lg:min-h-screen">
        
        {/* Animated Background Glow */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-[#7F7CAF] blur-[120px] animate-pulse"></div>
        </div>

        {/* Brand / Logo Area */}
        <div className="mb-16 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-[#FBFAF8] flex items-center justify-center flex-shrink-0 shadow-lg">
            <div className="w-6 h-6 border-[3px] border-[#1B2021] rounded-sm transform rotate-45"></div>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-black tracking-tighter uppercase leading-none">Intercultural</h2>
            <h2 className="text-xl font-black tracking-tighter uppercase leading-none text-[#7F7CAF]">Media Alliance</h2>
          </div>
        </div>

        {/* Status Badge */}
        <div className="inline-flex items-center space-x-3 bg-[#1B2021]/50 backdrop-blur-md border border-[#FFA400]/30 px-4 py-2 rounded-full w-max mb-8 shadow-[0_0_20px_rgba(255,164,0,0.15)]">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFA400] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FFA400]"></span>
          </span>
          <span className="text-xs font-bold text-[#FFA400] tracking-widest uppercase">Redesign in Progress</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[0.95]">
          We’re Building <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFA400] via-[#942911] to-[#7F7CAF]">
            What’s Next.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-[#FBFAF8]/80 max-w-xl leading-relaxed mb-12 font-light">
          Intercultural Media Alliance is undergoing a comprehensive redesign
          as we prepare to launch the next phase of our institutional programs,
          platforms, and public offerings.
        </p>

        {/* Soft Launch Window */}
        <div className="flex items-center space-x-5 border-l-[3px] border-[#942911] pl-8 py-2 group">
          <div className="bg-[#942911]/10 p-3 rounded-xl group-hover:bg-[#942911]/20 transition-colors">
            <Calendar className="w-7 h-7 text-[#942911]" />
          </div>
          <div>
            <p className="text-xs text-[#7F7CAF] font-bold uppercase tracking-[0.2em] mb-1">Soft Launch Window</p>
            <p className="text-2xl font-bold text-[#FBFAF8]">February 2026</p>
          </div>
        </div>
      </main>

      {/* Right Column: Festival & Newsletter */}
      <aside className="w-full lg:w-[42%] bg-[#1B2021] border-t lg:border-t-0 lg:border-l border-[#7F7CAF]/10 p-8 md:p-16 lg:p-24 flex flex-col justify-center relative">
        
        {/* Subtle geometric accent */}
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-[#942911]/5 to-transparent pointer-events-none"></div>

        {/* Festival Teaser Card */}
        <section className="bg-white/[0.03] border border-[#7F7CAF]/20 rounded-3xl p-8 md:p-10 mb-12 backdrop-blur-xl relative overflow-hidden hover:border-[#7F7CAF]/40 transition-all duration-500 group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#7F7CAF]/10 blur-[50px] -z-10 group-hover:bg-[#7F7CAF]/20 transition-colors"></div>
          
          <div className="flex justify-between items-start mb-8">
            <div className="bg-[#7F7CAF]/20 p-3 rounded-2xl">
              <Sparkles className="w-6 h-6 text-[#7F7CAF]" />
            </div>
            <span className="bg-[#1B2021] text-[#7F7CAF] text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest border border-[#7F7CAF]/30">
              Launching 2028
            </span>
          </div>
          
          <h3 className="text-3xl font-bold mb-4 text-[#FBFAF8] tracking-tight">Nexus Festival</h3>
          <p className="text-[#FBFAF8]/70 leading-relaxed font-light text-base md:text-lg">
            Our inaugural multidisciplinary festival will bring together
            film, theatre, new media, live events, and cultural storytelling
            from across communities and continents.
          </p>
        </section>

        {/* Newsletter Section */}
        <section className="relative z-10">
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-[#FFA400]/10 rounded-lg">
              <Mail className="w-5 h-5 text-[#FFA400]" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">Join the Alliance</h3>
          </div>
          <p className="text-[#FBFAF8]/50 text-sm mb-8 font-light max-w-sm">
            Receive exclusive updates on our progress and early access to the Nexus Festival platform.
          </p>

          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="relative group">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-[#FBFAF8]/5 border border-[#7F7CAF]/30 text-[#FBFAF8] px-6 py-5 rounded-2xl focus:outline-none focus:border-[#FFA400] focus:ring-1 focus:ring-[#FFA400] transition-all placeholder:text-[#FBFAF8]/20 text-lg"
                disabled={isSubmitted}
              />
              <button
                type="submit"
                disabled={isSubmitted}
                className={`w-full mt-4 sm:mt-0 sm:absolute sm:right-2 sm:top-2 sm:bottom-2 sm:w-auto px-8 rounded-xl font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-xl ${
                  isSubmitted 
                    ? 'bg-[#7F7CAF] text-[#FBFAF8]' 
                    : 'bg-[#942911] hover:bg-[#FFA400] hover:text-[#1B2021] text-[#FBFAF8]'
                }`}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Subscribed</span>
                  </>
                ) : (
                  <>
                    <span>Notify Me</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
            
            {isSubmitted && (
              <p className="text-center sm:text-left text-sm font-medium text-[#FFA400] animate-in fade-in slide-in-from-top-1">
                Welcome to the Alliance. Check your inbox soon.
              </p>
            )}
          </form>
        </section>

      </aside>
    </div>
  );
}