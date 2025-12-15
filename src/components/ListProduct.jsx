import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListProduct = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://dummyjson.com/products");
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFavorite = (id) => {
    const existing = JSON.parse(localStorage.getItem("favorites")) || [];
    const item = data.products.find((p) => p.id === id);

    if (!existing.some((p) => p.id === id)) {
      localStorage.setItem("favorites", JSON.stringify([...existing, item]));
      alert("Added to favorites");
    } else {
      alert("Already in favorites");
    }
  };

  const handleSearch = async () => {
    setLoading(true);
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${searchTerm}`
    );
    const json = await res.json();
    setData(json);
    setLoading(false);
  };

  const filterByCategory = async (e) => {
    const res = await fetch("https://dummyjson.com/products");
    const json = await res.json();
    const products = e.target.value
      ? json.products.filter((p) => p.category === e.target.value)
      : json.products;
    setData({ products });
  };

  const filterByPrice = async (e) => {
    const res = await fetch("https://dummyjson.com/products");
    const json = await res.json();

    let products = json.products;
    if (e.target.value === "0-500") {
      products = products.filter((p) => p.price <= 500);
    } else if (e.target.value === "101-1000") {
      products = products.filter((p) => p.price >= 101 && p.price <= 1000);
    } else if (e.target.value === "1001-2000") {
      products = products.filter((p) => p.price >= 1001 && p.price <= 2000);
    }

    setData({ products });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-3xl font-bold mb-4 md:mb-0 ml-8">Products</h1>
        <button
          onClick={() => navigate("/favorites")}
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
        >
          View Favorites
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg p-4 mb-6 grid gap-4 md:grid-cols-3">
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded-md md:col-span-2"
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="ml-4 bg-gray-700 text-white rounded-md hover:bg-gray-800"
        >
          Search
        </button>

        <select onChange={filterByPrice} className="border p-2 rounded-md">
          <option value="">All Prices</option>
          <option value="0-500">₹0 - ₹500</option>
          <option value="101-1000">₹101 - ₹1000</option>
          <option value="1001-2000">₹1001 - ₹2000</option>
        </select>

        <select
          onChange={filterByCategory}
          className="border p-2 rounded-md md:col-span-2"
        >
          <option value="">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="fragrances">Fragrances</option>
          <option value="furniture">Furniture</option>
          <option value="groceries">Groceries</option>
        </select>
      </div>

      {loading && <p className="text-center text-lg">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}

      {data && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="h-48 w-full object-cover rounded-t-xl"
              />

              <div className="p-4">
                <h2 className="font-semibold text-lg truncate">{item.title}</h2>
                <p className="text-gray-600 mt-1">₹{item.price}</p>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="flex-1 bg-gray-700 text-white py-2 rounded hover:bg-gray-800"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleFavorite(item.id)}
                    className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                  >
                    add to Favorite
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListProduct;
