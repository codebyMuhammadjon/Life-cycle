import React, { useEffect, useState } from "react";
import api from "./config/axios";
import Card from "./components/Card";
import Pagination from "./components/Pagination";

const LIMIT = 6;

const App = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/products", {
          params: {
            limit: LIMIT,
            skip: (page - 1) * LIMIT,
          },
        });

        setProducts(res.data.products);
        setTotal(res.data.total);
      } catch (err) {
        console.log("err---", err);
      }
    })();
  }, [page]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <section>
      <div className="grid grid-cols-3 gap-3 w-[1000px] mx-auto">
        {products.map((product) => (
          <Card product={product} key={product.id} />
        ))}
      </div>

      <div className="flex justify-center p-6">
        <Pagination page={page} setPage={setPage} totalPages={totalPages} />
      </div>
    </section>
  );
};

export default App;
