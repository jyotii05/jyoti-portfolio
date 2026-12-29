export default function SectionHeader({ label, title, children }) {
  return (
    <div className="section-header" data-reveal="mask">
      <div>
        <p className="eyebrow">{label}</p>
        <h2 className="section-title">
          <span className="mask">
            <span className="glitch" data-text={title}>{title}</span>
          </span>
        </h2>
      </div>
      {children}
    </div>
  )
}
