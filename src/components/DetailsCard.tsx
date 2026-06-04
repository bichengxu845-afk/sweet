import React from "react";
import { DramaProject } from "../types";
import { Sparkles, HelpCircle, Film, BookOpen, Star } from "lucide-react";

interface DetailsCardProps {
  selectedDrama: DramaProject | null;
}

export const DetailsCard: React.FC<DetailsCardProps> = ({ selectedDrama }) => {
  return (
    <div className="bg-white/45 backdrop-blur-xl border border-white/70 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-[300px] relative overflow-hidden group">
      {/* Absolute decorative star blur in background */}
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-[#FFC0CB]/15 rounded-full blur-2xl group-hover:bg-[#FFC0CB]/25 transition-colors pointer-events-none" />

      {selectedDrama ? (
        <div className="flex flex-col h-full justify-between z-10">
          <div>
            {/* Year and Role header line */}
            <div className="flex items-center justify-between text-[10px] font-bold text-[#D4AF7F] tracking-widest uppercase mb-1">
              <span className="flex items-center gap-1">
                <Film className="w-3 h-3" />
                DRAMA ARCHIVE // {selectedDrama.year}
              </span>
              <span className="text-[#FF8E9E]">饰：{selectedDrama.role}</span>
            </div>

            {/* Display Drama Title */}
            <h2 className="text-2xl font-black text-[#2C2F4A] tracking-wide mt-1 animate-fade-in">
              {selectedDrama.title}
            </h2>

            {/* Platform Rating / Status Badge */}
            {selectedDrama.rating && (
              <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 bg-[#FFF4E3] border border-[#D4AF7F]/30 rounded-full text-[10px] text-[#C5935E] font-bold">
                <Star className="w-3 h-3 text-[#D4AF7F] fill-[#D4AF7F]" />
                {selectedDrama.rating}
              </div>
            )}

            {/* Drama/Character Description plot synopsis */}
            <div className="text-[12.5px] text-[#2C2F4A]/75 leading-relaxed mt-3.5 line-clamp-5 overflow-y-auto pr-1 scrollbar-thin">
              {selectedDrama.desc}
            </div>
          </div>

          {/* Staggered tags on the bottom */}
          <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#D4AF7F]/10">
            {selectedDrama.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-white/80 border text-[#2C2F4A]/60"
                style={{
                  borderColor: selectedDrama.borderColor,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full justify-between items-start z-10 text-left">
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#D4AF7F] tracking-widest uppercase mb-1">
              <BookOpen className="w-3 h-3" />
              SYSTEM OVERVIEW // GUIDE
            </div>
            <h2 className="text-xl font-bold text-[#2C2F4A] tracking-tight leading-snug mt-2">
              探索甜美星系，解构全能档案。
            </h2>
            <p className="text-xs text-[#2C2F4A]/70 leading-relaxed mt-4">
              这里是专属于青年实力演员<b>田曦薇</b>的作品航道。六颗流莹星体围绕中央核心自主运转。
            </p>
            <p className="text-xs text-[#2C2F4A]/70 leading-relaxed mt-3 flex items-start gap-1.5">
              <span className="text-[#FF8E9E]">✦</span>
              <span>您可以任意<b>拖拽</b>各个星球感受重力，点击星球可锁定高精剧情详情。</span>
            </p>
            <p className="text-xs text-[#2C2F4A]/70 leading-relaxed mt-2 flex items-start gap-1.5">
              <span className="text-[#FF8E9E]">✦</span>
              <span>点击中央头像可触发<b>重置脉冲</b>效果。</span>
            </p>
          </div>

          <div className="text-[11px] text-[#D4AF7F]/80 font-bold flex items-center gap-1.5 mt-2 bg-white/70 px-3 py-1.5 rounded-full w-full justify-center border border-[#D4AF7F]/15">
            <HelpCircle className="w-3.5 h-3.5" />
            点击或拖动任意戏剧星球以开启解构
          </div>
        </div>
      )}
    </div>
  );
};
