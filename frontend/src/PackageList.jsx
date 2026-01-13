export default function PackageList({ packages, onSelect }) {
  return packages.map((p) => (
    <div key={p.id} onClick={() => onSelect(p)}>
      <h3>{p.speed}</h3>
      <p>{p.dataCap}</p>
      <strong>${p.price}</strong>
    </div>
  ));
}
