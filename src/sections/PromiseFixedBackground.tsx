/**
 * 약속 섹션 장식을 뷰포트에 고정 → Feature(밝은 배경) 등이 스크롤로 덮음.
 * HeroFixedBackground와 동일 z-[1], DOM 순서상 이 레이어가 그 위에 겹쳐 집니다.
 */
export function PromiseFixedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] min-h-[100dvh] overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(249,115,22,0.10),transparent_45%),radial-gradient(circle_at_90%_30%,rgba(99,102,241,0.10),transparent_40%)] opacity-85 md:opacity-100" />
    </div>
  )
}
