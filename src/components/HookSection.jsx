function HookSection({ id, name, signature, description, usage, children }) {
  return (
    <section className="hook-section" id={id}>
      <div className="hook-section__heading">
        <h2>{name}</h2>
        <code className="hook-section__signature">{signature}</code>
      </div>

      <p className="hook-section__description">{description}</p>

      <p className="hook-section__usage">
        <strong>Used in frontend for:</strong> {usage}
      </p>

      {children && <div className="hook-section__demo">{children}</div>}
    </section>
  );
}

export default HookSection;
