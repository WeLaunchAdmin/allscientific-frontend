export function PageHeader({
  kicker,
  title,
  right,
}: {
  kicker: string
  title: string
  right?: React.ReactNode
}) {
  return (
    <div className="flex items-end justify-between px-8 pt-7 pb-5">
      <div>
        <p className="font-mono text-[0.65rem] tracking-[0.18em] text-muted">{kicker}</p>
        <h2 className="mt-1 text-[1.75rem] font-bold tracking-tight">{title}</h2>
      </div>
      {right}
    </div>
  )
}
