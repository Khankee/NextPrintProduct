'use client';

import { useState } from 'react';

export default function Home() {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div id="app-content" className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Принтер этикеток
            </h1>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-2">
                  Названия
                </label>
                <input
                  type="text"
                  id="productName"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Введите название товара"
                />
              </div>

              <div>
                <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                  Цена (KZT)
                </label>
                <input
                  type="number"
                  id="price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Введите цену"
                />
              </div>

              <button
                onClick={handlePrint}
                disabled={!productName || !price}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Печать этикетки
              </button>
            </div>

            <div className="mt-8 p-6 border-2 border-dashed border-gray-300 rounded-lg">
              <div className="text-center">
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Названия:</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {productName || '---'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Цена:</p>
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

      <div id="print-root" className="hidden">
        <div className="text-center">
          <p className="label">Названия:</p>
          <p className="value">{productName}</p>
          <p className="label">Цена:</p>
          <p className="price">{price} KZT</p>
        </div>
      </div>
    </>
  );
}
