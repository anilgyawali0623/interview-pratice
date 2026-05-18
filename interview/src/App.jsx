import { useState, useMemo, useRef } from "react";

function App() {
  const [search, setSearch] = useState("");
  const [count, setCount] = useState(0);

  const products = useMemo(() => {
    return Array.from({ length: 10000 }, (_, i) => ({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 1000) + 1,
    }));
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, products]);
  const inputref = useRef(null);
 useEffect(() => {
    inputref.current.focus();
  }, []);
  return (
    <div>
      <input
        placeholder="Search products"
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => setCount(count + 1)}>Click Count: {count}</button>

      <ul>
        {filteredProducts.slice(0, 20).map((p) => (
          <li key={p.id}>
            {p.name} - Rs {p.price}
          </li>
        ))}
      </ul>

      {/* <input type="text" ref={inputref} /> */}
    </div>
  );
}

export default App;
