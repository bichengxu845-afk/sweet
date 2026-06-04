import React, { useEffect, useState } from "react";
import { DramaProject } from "../types";
import { TrendingUp, Sparkles, Star, Award } from "lucide-react";

interface StatsPanelProps {
  selectedDrama: DramaProject | null;
  starCount: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  selectedDrama,
  starCount,
}) => {
  const [sweetFill, setSweetFill] = useState(0);
  const [breakthroughFill, setBreakthroughFill] = useState(0);
  const [popularityFill, setPopularityFill] = useState(0);

  // Lifetime average stats
  const lifetimeStats = {
    sweetness: 99,
    breakthrough: 94,
    popularity: 96,
  };

  const currentStats = selectedDrama
    ? {
        sweetness: selectedDrama.stats.sweetness,
        breakthrough: selectedDrama.stats.breakthrough,
        popularity: selectedDrama.stats.popularity,
      }
    : lifetimeStats;

  useEffect(() => {
    // Trigger smooth transition fills on state adjustments
    const timer = setTimeout(() => {
      setSweetFill(currentStats.sweetness);
      setBreakthroughFill(currentStats.breakthrough);
      setPopularityFill(currentStats.popularity);
    }, 150);

    return () => clearTimeout(timer);
  }, [currentStats.sweetness, currentStats.breakthrough, currentStats.popularity]);

  return (
    <div className="flex flex-col gap-5 w-full">
      {/* 1. Star energy Live Monitor Card */}
      <div className="bg-white/45 backdrop-blur-xl border border-white/70 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform text-[#D4AF7F]">
          <TrendingUp className="w-16 h-16" />
        </div>

        <div className="flex items-center gap-2 mb-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF8E9E] animate-pulse" />
          <h3 className="text-xs font-bold text-[#D4AF7F] uppercase tracking-widest">
            星能监测 / LIVE POWER
          </h3>
        </div>

        <div className="flex items-baseline gap-1.5 mt-2">
          <span className="text-3xl font-extrabold tracking-tight text-[#2C2F4A] font-sans">
            {starCount.toLocaleString()}
          </span>
          <span className="text-[10px] text-[#FF8E9E] font-medium font-mono">
            +{(Math.random() * 5).toFixed(0)}/s
          </span>
        </div>
        <p className="text-[11px] text-[#2C2F4A]/60 mt-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#D4AF7F]" />
          田曦薇全域讨论度与演艺指数实时攀升中
        </p>
      </div>

      {/* 2. Dimension Progress bars */}
      <div className="bg-white/45 backdrop-blur-xl border border-white/70 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#D4AF7F]/10">
          <span className="text-xs font-bold text-[#D4AF7F] uppercase tracking-widest block">
            {selectedDrama ? `《${selectedDrama.title}》维度` : "全能维度 / LIFETIME"}
          </span>
          <span className="text-[10px] text-white bg-[#D4AF7F] font-semibold px-2 py-0.5 rounded-full tracking-wider font-sans">
            {selectedDrama ? "单作表现" : "综评指数"}
          </span>
        </div>

        <div className="space-y-4">
          {/* Dimension 1: Sweetness */}
          <div>
            <div className="flex justify-between items-center text-xs text-[#2C2F4A] font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-[#FF8E9E] fill-[#FF8E9E]" />
                甜美能量 / Sweetness
              </span>
              <span className="font-mono text-[13px] text-[#FF8E9E]">{currentStats.sweetness}%</span>
            </div>
            <div className="h-2.5 bg-white/60 rounded-full overflow-hidden border border-white/30">
              <div
                className="h-full rounded-full bg-gradient-to-right transition-all duration-1000 ease-out"
                style={{
                  width: `${sweetFill}%`,
                  backgroundImage: "linear-gradient(to right, #FFC0CB, #FF8E9E)",
                }}
              />
            </div>
          </div>

          {/* Dimension 2: Breakthrough */}
          <div>
            <div className="flex justify-between items-center text-xs text-[#2C2F4A] font-semibold mb-1">
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-[#D4AF7F] fill-[#D4AF7F]/20" />
                演技突破 / Breakthrough
              </span>
              <span className="font-mono text-[13px] text-[#D4AF7F]">{currentStats.breakthrough}%</span>
            </div>
            <div className="h-2.5 bg-white/60 rounded-full overflow-hidden border border-white/30">
              <div
                className="h-full rounded-full bg-[#D4AF7F] transition-all duration-1000 ease-out"
                style={{ width: `${breakthroughFill}%` }}
              />
            </div>
          </div>

          {/* Dimension 3: Popularity */}
          <div>
            <div className="flex justify-between items-center text-xs text-[#2C2F4A] font-semibold mb-1">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5 text-[#5F85DB]" />
                星能量影响力 / Impact
              </span>
              <span className="font-mono text-[13px] text-[#5F85DB]">{currentStats.popularity}%</span>
            </div>
            <div className="h-2.5 bg-white/60 rounded-full overflow-hidden border border-white/30">
              <div
                className="h-full rounded-full bg-[#5F85DB] transition-all duration-1000 ease-out"
                style={{ width: `${popularityFill}%` }}
              />
            </div>
          </div>
        </div>

        {selectedDrama && (
          <div className="mt-4 pt-3 border-t border-[#D4AF7F]/10 text-center">
            <span className="text-[10px] text-[#2C2F4A]/40">
              点击屏幕中间的“田曦薇”头像复位至常态 lifetime 档案
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
