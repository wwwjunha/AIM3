export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-goldsoft/80">Premium Learning Lab</p>
          <h1 className="text-lg font-semibold text-white sm:text-xl">AI Virtual Science Lab</h1>
        </div>
        <a
          href="#grade-labs"
          className="rounded-full border border-slategold/40 px-4 py-2 text-sm font-semibold text-goldsoft transition hover:border-slategold hover:bg-white/5"
        >
          실험실 입장
        </a>
      </div>
    </header>
  );
}
