import { useState, useEffect } from "react";
import { dramaProjects, milestones } from "./data";
import { DramaProject } from "./types";
import { BackgroundPetals } from "./components/BackgroundPetals";
import { GalaxyOrbit } from "./components/GalaxyOrbit";
import { DetailsCard } from "./components/DetailsCard";
import { StatsPanel } from "./components/StatsPanel";
import { Milestones } from "./components/Milestones";
import { Star, RefreshCw, Heart, Music, Sparkles } from "lucide-react";

export default function App() {
  const [selectedDrama, setSelectedDrama] = useState<DramaProject | null>(null);
  const [starCount, setStarCount] = useState(1280560);
  const [currentTime, setCurrentTime] = useState("");

  // Live timer for UTC clock & star power increments
  useEffect(() => {
    const timer = setInterval(() => {
      // Direct increment of star energy count imitating live fan discussions
      setStarCount((prev) => prev + Math.floor(Math.random() * 8) + 1);

      // Simple time formatting
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("zh-CN", { hour12: false }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Soft resets of focus
  const handleReset = () => {
    setSelectedDrama(null);
  };

  return (
    <main
      className="relative w-full min-h-screen bg-[#FDF5ED] flex flex-col justify-between overflow-x-hidden text-[#2C2F4A]"
      style={{
        backgroundImage: "radial-gradient(circle at 10% 20%, rgba(253, 245, 237, 1) 0%, rgba(254, 239, 224, 0.7) 90%)",
      }}
    >
      {/* 1. floating organic petal system */}
      <BackgroundPetals />

      {/* 2. Primary layout grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col min-h-screen px-4 py-5 md:px-8 md:py-6 gap-6">
        
        {/* Dynamic header row */}
        <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#D4AF7F]/20 pb-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FF8E9E]/10 border border-[#FF8E9E]/30 flex items-center justify-center text-[#FF8E9E]">
              <Heart className="w-5 h-5 fill-[#FF8E9E]/20" />
            </div>
            <div>
              <div className="flex items-baseline gap-2.5">
                <h1 className="text-2xl md:text-3xl font-normal tracking-[0.2em] font-sans text-[#2C2F4A]">
                  SWEET ORBIT
                </h1>
                <span className="text-[10px] uppercase tracking-widest font-bold text-white bg-[#FF8E9E] px-2 py-0.5 rounded-full font-mono">
                  v3.1
                </span>
              </div>
              <span className="text-xs font-semibold text-[#D4AF7F] tracking-[0.15em] block mt-0.5">
                田曦薇 · 全能宇宙星系解构档案
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 self-end sm:self-auto">
            <div className="text-right">
              <span className="block font-mono text-base font-medium tracking-wider text-[#2C2F4A]">
                {currentTime || "00:00:00"}
              </span>
              <span className="text-[9px] uppercase tracking-widest font-black text-[#FF8E9E] font-mono block mt-0.5">
                ● LIVE MONITOR SYNCED
              </span>
            </div>
          </div>
        </header>

        {/* Multi-grid responsive system */}
        <section className="flex-grow grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          
          {/* Column A: Information Focus on Left Side (Grid 4/12) */}
          <div className="md:col-span-4 lg:col-span-3.5 flex flex-col gap-6 md:max-h-[720px] lg:max-h-[760px]">
            <DetailsCard selectedDrama={selectedDrama} />
            <StatsPanel selectedDrama={selectedDrama} starCount={starCount} />
          </div>

          {/* Column B: Primary central Active Physics system (Grid 5/12) */}
          <div className="md:col-span-8 lg:col-span-5 h-[340px] md:h-auto min-h-[380px] md:min-h-0 flex flex-col">
            <div className="flex-grow relative rounded-3xl overflow-hidden border border-white/60 shadow-inner flex flex-col">
              <GalaxyOrbit
                dramaProjects={dramaProjects}
                selectedDrama={selectedDrama}
                onSelectDrama={setSelectedDrama}
              />
            </div>
          </div>

          {/* Column C: Historical timeline records on Right Side (Grid 3/12) */}
          <div className="md:col-span-12 lg:col-span-3.5 flex flex-col md:max-h-[720px] lg:max-h-[760px]">
            <Milestones milestones={milestones} />
          </div>

        </section>

        {/* Footer Area */}
        <footer className="flex flex-col sm:flex-row justify-between items-center border-t border-[#D4AF7F]/10 pt-4 text-[11px] text-[#D4AF7F] opacity-80 gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FF8E9E]" />
            <span>自适应物理重力系统已载入，支持移动终端多点触控与惯性阻尼。</span>
          </div>
          <div className="flex items-center gap-4 font-mono font-bold">
            <span className="hover:text-[#FF8E9E] transition-colors cursor-pointer" onClick={handleReset}>
              [ 终端归零 ]
            </span>
            <span>TIAN XIWEI Fan Space © 2026</span>
          </div>
        </footer>

      </div>
    </main>
  );
}
