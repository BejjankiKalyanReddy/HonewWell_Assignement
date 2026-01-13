import { useEffect, useState } from "react";
import { getPackages } from "../services/api";
import PackageCard from "../components/PackageCard";
import QuoteForm from "../components/QuoteForm";

export default function Home() {
  const [packages, setPackages] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getPackages().then(setPackages);
  }, []);

  return (
    <div className="container">
      <div className="header">
        <h1>Internet Plans</h1>
      </div>

      {!selected && (
        <div className="grid">
          {packages.map((p) => (
            <PackageCard key={p.id} pkg={p} onSelect={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <QuoteForm pkg={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
