import React, { useState } from "react";
import { Milestone } from "../types";
import { Calendar, ChevronRight } from "lucide-react";

interface MilestonesProps {
  milestones: Milestone[];
}

export const Milestones: React.FC<MilestonesProps> = ({ milestones }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setActiveIdx(activeIdx === idx ? null : idx);
  };

  return (
    <div className="bg-white/45 backdrop-blur-xl border border-white/70 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 w-full flex-grow flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-[#D4AF7F]/10">
        <Calendar className="w-4 h-4 text-[#D4AF7F]" />
        <h3 className="text-xs font-bold text-[#D4AF7F] uppercase tracking-widest">
          星闪纪程 / MILESTONES
        </h3>
      </div>

      <div className="relative flex-grow pl-3 space-y-4 overflow-y-auto max-h-[380px] scrollbar-thin pr-1">
        {/* Vertical Timeline Rule Line */}
        <div className="absolute top-1 bottom-1 left-[15px] w-0.5 bg-gradient-to-bottom from-[#D4AF7F]/40 via-[#FF8E9E]/20 to-transparent" />

        {milestones.map((ms, idx) => {
          const isHovered = hoveredIdx === idx;
          const isActive = activeIdx === idx;

          return (
            <div
              key={idx}
              className="relative pl-5 group cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={() => handleToggle(idx)}
            >
              {/* Timeline Gold Pointer Circle */}
              <div
                className={`absolute left-0 top-1.5 w-2 h-2 rounded-full border-2 transition-all duration-300 transform -translate-x-[2px] ${
                  isHovered || isActive
                    ? "bg-[#FF8E9E] border-[#FF8E9E] scale-125 shadow-lg shadow-[#FF8E9E]/50"
                    : "bg-white border-[#D4AF7F]"
                }`}
              />

              {/* Text Area Card */}
              <div
                className={`p-3 rounded-2xl transition-all duration-300 ${
                  isActive
                    ? "bg-white/75 border border-[#FF8E9E]/25 shadow-sm"
                    : isHovered
                    ? "bg-white/40"
                    : "bg-transparent"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-[#D4AF7F] tracking-wide">
                    {ms.year}
                  </span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-[#2C2F4A]/30 transition-transform duration-300 ${
                      isActive ? "rotate-90 text-[#FF8E9E]" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </div>

                <h4 className="text-[12px] font-bold text-[#2C2F4A] mt-1 tracking-wide">
                  {ms.event}
                </h4>

                {/* Expanded details or default micro-detail preview */}
                <div
                  className={`text-[11px] text-[#2C2F4A]/70 leading-relaxed mt-1.5 transition-all duration-300 overflow-hidden ${
                    isActive ? "max-h-[120px] opacity-100" : "max-h-[34px] opacity-75 line-clamp-2"
                  }`}
                >
                  {ms.detail}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-[10px] text-[#2C2F4A]/40 text-center mt-3 pt-2 border-t border-[#D4AF7F]/5">
        点击节点展开详细演艺纪实
      </div>
    </div>
  );
};
