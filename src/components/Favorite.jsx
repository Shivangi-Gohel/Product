import React, { useEffect, useState } from "react";

const Favorite = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    setData(favorites);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Favorite Products</h1>

      {data.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <p className="text-xl">No favorite products found</p>
          <p className="mt-2">Start adding products</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((item) => (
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
                <h2 className="text-lg font-semibold truncate">{item.title}</h2>

                <p className="text-gray-600 mt-1">₹{item.price}</p>

                <span className="inline-block mt-3 text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Favorite
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorite;
