export function SectionHeading({ id, children }) {
  return <h2 className="section-heading" id={id + '-heading'}>{children}</h2>;
}
