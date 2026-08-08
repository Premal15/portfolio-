export default function RouteLabel({ method = 'GET', path }: { method?: string; path: string }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-accent/10 text-accent border border-accent/20">
        {method}
      </span>
      <span className="font-mono text-[13px] text-muted">{path}</span>
    </div>
  )
}
