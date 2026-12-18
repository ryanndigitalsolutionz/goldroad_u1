export default function Pipeline({ stages }) {
  const cur = stages.findIndex((s) => s[2] === 'cur')
  return (
    <div className="pipe" role="img" aria-label={`Stage ${cur + 1} of ${stages.length}: ${stages[cur]?.[0]}`}>
      {stages.map((s, i) => (
        <div key={s[0]} className={`pn ${s[2]}`}>
          <span className="pd">{s[2] === 'done' ? '✓' : i + 1}</span>
          <span className="pl">{s[0]}</span>
        </div>
      ))}
    </div>
  )
}