export function PanelGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-30 rounded-[inherit]">
      <span className="absolute inset-x-0 bottom-0 h-72 rounded-b-[inherit] bg-gradient-to-t from-secondary via-secondary/80 to-transparent" />
      <span className="panel-glow absolute inset-0 overflow-hidden rounded-[inherit]">
        <span className="panel-core absolute inset-x-[12%] bottom-0 h-7" />
      </span>
    </div>
  );
}
