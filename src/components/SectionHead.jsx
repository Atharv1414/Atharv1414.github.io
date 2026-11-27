/** Numbered section heading with a heavy rule, in the style of a technical datasheet. */
export default function SectionHead({ n, label, id, title, aside, children }) {
  return (
    <header className="shead">
      <p className="shead__label">
        <span className="shead__n">§ {n}</span>
        <span>{label}</span>
        {aside && <span className="shead__aside">{aside}</span>}
      </p>
      <h2 id={id} className="shead__title">{title}</h2>
      {children && <p className="shead__lead">{children}</p>}
    </header>
  )
}
