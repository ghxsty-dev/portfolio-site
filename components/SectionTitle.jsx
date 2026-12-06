export default function SectionTitle({ index, title, note }) {
  return (
    <h2 className="section-title">
      <span className="idx">[ {index} ]</span>
      <span className="label">{title}</span>
      <span className="rule" aria-hidden="true">
        {"-".repeat(160)}
      </span>
      {note ? <span className="note">// {note}</span> : null}
    </h2>
  )
}
