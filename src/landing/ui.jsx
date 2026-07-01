export function NumBadge({ n }) {
  return (
    <div className="chili-gradient w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black text-white shrink-0 shadow-[0_8px_20px_rgba(255,90,31,0.35)]">
      {n}
    </div>
  );
}

export function SectionTag({ children }) {
  return (
    <span className="text-xs font-black tracking-[0.2em] uppercase text-[#FFB93C]">{children}</span>
  );
}
