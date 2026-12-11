/** A bordered panel with a green slanted title tab. */
export default function Box({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  const headingId = `${id ?? title.toLowerCase().replace(/\W+/g, "-")}-title`;
  return (
    <section id={id} className="box" aria-labelledby={headingId}>
      <h2 className="box-title" id={headingId}>
        <span>{title.toUpperCase()}</span>
      </h2>
      <div className="box-body">{children}</div>
    </section>
  );
}
