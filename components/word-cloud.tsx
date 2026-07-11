"use client";

import type { WordCloudEntry } from "@/types/domain";

type AggregatedWord = {
  word: string;
  count: number;
  firstCreatedAt: string;
};

const palette = ["#111111", "#66BE00", "#2970FF", "#7A5AF8", "#F79009", "#12B76A"];

function aggregate(entries: WordCloudEntry[]) {
  const grouped = entries.reduce<Record<string, AggregatedWord>>((acc, entry) => {
    const key = entry.word.toLowerCase();
    acc[key] = acc[key] ?? { word: entry.word, count: 0, firstCreatedAt: entry.createdAt };
    acc[key].count += 1;
    return acc;
  }, {});
  return Object.values(grouped).sort((a, b) => new Date(a.firstCreatedAt).getTime() - new Date(b.firstCreatedAt).getTime());
}

export function WordCloud({ entries }: { entries: WordCloudEntry[] }) {
  const words = aggregate(entries);

  if (words.length === 0) {
    return (
      <div className="grid min-h-[320px] place-items-center rounded-lg border border-dashed border-[#D0D5DD] bg-[#F5F6F7] p-8 text-center text-sm font-semibold text-[#667085]">
        Le nuage attend les premiers mots.
      </div>
    );
  }

  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-[#E4E7EC] bg-white p-5 shadow-sm">
      <div className="absolute inset-0 shape-grid opacity-70" aria-hidden />
      <div className="relative flex min-h-[320px] flex-wrap items-center justify-center gap-x-7 gap-y-5">
        {words.map((item, index) => {
          const size = Math.min(52, 20 + item.count * 8 + (index % 3) * 3);
          const rotation = [-6, 4, -2, 7, 0, -4][index % 6];
          return (
            <span
              key={item.word}
              className="inline-flex rounded-md px-2 py-1 font-black transition hover:scale-105"
              style={{
                color: palette[index % palette.length],
                fontSize: `${size}px`,
                transform: `rotate(${rotation}deg)`
              }}
              title={`${item.count} contribution${item.count > 1 ? "s" : ""}`}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
}
