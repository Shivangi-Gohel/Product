import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Product = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("https://dummyjson.com/products");
        const json = await response.json();
        setData(json.products.find((item) => item.id === parseInt(id)));
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <p className="text-center text-lg mt-20">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-20">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Product Details</h1>

      {data && (
        <div className="bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <img
              src={data.thumbnail}
              alt={data.title}
              className="w-full h-72 object-cover rounded-lg"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold mb-4">{data.title}</h2>

              <p className="text-gray-700 mb-4">{data.description}</p>

              <p className="text-2xl font-bold text-green-600 mb-6">
                ₹{data.price}
              </p>

              <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm">
                Category: {data.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;
