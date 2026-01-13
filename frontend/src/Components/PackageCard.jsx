export default function PackageCard({ pkg, onSelect }) {
  return (
    <div className="card">
      <h3>{pkg.speed}</h3>
      <p>{pkg.dataCap}</p>
      <p>
        <strong>₹{pkg.price}</strong> / month
      </p>
      <p>{pkg.contractMonths} months contract</p>
      <button className="primary" onClick={() => onSelect(pkg)}>
        Request Quote
      </button>
    </div>
  );
}
