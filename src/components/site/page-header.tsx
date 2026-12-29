export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="px-gutter border-b py-14 lg:py-24">
      <h1 className="max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] leading-[1.02] tracking-[-0.015em]">
        {title}
      </h1>
      <p className="mt-5 max-w-[52ch] text-lg">{intro}</p>
    </header>
  );
}
