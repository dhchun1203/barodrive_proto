/**
 * 히어로 장식만 뷰포트에 고정 → 아래 섹션 불투명 배경이 스크롤로 덮는 연출.
 * main/footer는 z-[2]로 이 레이어(z-[1]) 위에 쌓임.
 */
export function HeroFixedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] min-h-[100dvh] overflow-hidden"
      aria-hidden
    >
      <div className="absolute -right-20 -top-24 h-[420px] w-[420px] rounded-full bg-orange-500/15 opacity-80 blur-3xl md:opacity-100" />
      <div className="absolute -left-32 top-1/3 h-[380px] w-[380px] rounded-full bg-indigo-400/20 opacity-80 blur-3xl md:opacity-100" />
      <div className="absolute bottom-0 left-1/2 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-emerald-400/15 opacity-80 blur-3xl md:opacity-100" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.9),transparent_55%),radial-gradient(circle_at_80%_60%,rgba(255,255,255,0.75),transparent_45%)] opacity-90 md:opacity-100" />
    </div>
  )
}
