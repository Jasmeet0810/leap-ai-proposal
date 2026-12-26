const money = (value) => `$${value.toLocaleString('en-US')}`;

export default function Proposal({ clientName, inquiry, solutions, total }) {
  return (
    <article aria-live="polite">
      <h2>Proposal for {clientName}</h2>
      <p className="request">{inquiry}</p>
      {solutions.map((item) => (
        <section key={item.solution}>
          <h3>
            <span>{item.solution}</span>
            <span>{money(item.basePrice)}</span>
          </h3>
          <dl>
            <dt>Hardware</dt>
            <dd>{item.hardware.join(', ')}</dd>
            <dt>Software</dt>
            <dd>{item.software.join(', ')}</dd>
            <dt>Services</dt>
            <dd>{item.services.join(', ')}</dd>
          </dl>
        </section>
      ))}
      <p className="total">
        <span>Estimated total</span>
        <span>{money(total)}</span>
      </p>
      <button type="button" onClick={() => window.print()}>Print or save as PDF</button>
    </article>
  );
}
