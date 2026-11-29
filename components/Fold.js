// Collapsible block: shorter pages for visitors, full text stays in the HTML for Google, AEO and GEO.
// The heading (H2) sits inside <summary>, so the heading structure is unchanged.
export default function Fold({ title, children, open = false, id }) {
  return (
    <details className="fold" open={open} id={id}>
      <summary><h2>{title}</h2></summary>
      <div className="foldbody">{children}</div>
    </details>
  );
}
