'use client';

import { useState } from 'react';

export default function Home() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Product Printer
          </h1>
          
          <div className="space-y-6">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-2">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Enter product name"
              />
            </div>

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Price (KZT)
              </label>
              <input
                type="number"
                id="price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Enter price"
              />
            </div>

            <button
              onClick={handlePrint}
              disabled={!productName || !price}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              Print Product Label
            </button>
          </div>

          <div id="printable-content" className="mt-8 p-6 border-2 border-dashed border-gray-300 rounded-lg print:border-solid print:border-black">
            <div className="text-center">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Product Information</h2>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Product Name:</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {productName || '---'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Price:</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {price ? `${price} KZT` : '---'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
