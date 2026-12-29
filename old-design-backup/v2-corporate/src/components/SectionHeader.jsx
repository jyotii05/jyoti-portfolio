export default function SectionHeader({ label, title, children }) {
  return (
    <div className="section-header" data-reveal>
      <div>
        <p className="eyebrow">{label}</p>
        <h2 className="section-title">{title}</h2>
      </div>
      {children}
    </div>
  )
}
