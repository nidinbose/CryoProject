import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../Features/productSlice";
import { createOrder } from "../../Features/orderSlice";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ProductList = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.product);
  const { createLoading, createError } = useSelector((state) => state.order);
  
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [showOrderModal, setShowOrderModal] = useState(false);

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  useEffect(() => {
    if (createError) {
      toast.error(createError);
    }
  }, [createError]);

  const handleBuyNow = (product) => {
    setSelectedProduct(product);
    setQuantity(1);
    setCustomerName("");
    setShowOrderModal(true);
  };

  const handleQuantityChange = (value) => {
    const newQuantity = parseInt(value) || 1;
    if (selectedProduct && newQuantity >= 1 && newQuantity <= selectedProduct.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    
    if (!customerName.trim()) {
      toast.error("Please enter customer name");
      return;
    }

    if (quantity < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    if (selectedProduct && quantity > selectedProduct.stock) {
      toast.error(`Only ${selectedProduct.stock} items available`);
      return;
    }

    try {
      const orderData = {
        customerName: customerName.trim(),
        products: [
          {
            product: selectedProduct._id,
            quantity: quantity
          }
        ]
      };

      const result = await dispatch(createOrder(orderData));
      console.log(orderData);
      
      
      if (createOrder.fulfilled.match(result)) {
        toast.success(`Order #${result.payload.orderNumber} placed successfully!`);

        setShowOrderModal(false);
        setSelectedProduct(null);
        setQuantity(1);
        setCustomerName("");
     
        dispatch(getProducts());
      }
      
    } catch (error) {
    }
  };

  const handleCloseModal = () => {
    setShowOrderModal(false);
    setSelectedProduct(null);
    setQuantity(1);
    setCustomerName("");
  };

  const handleIncrement = () => {
    if (selectedProduct && quantity < selectedProduct.stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {showOrderModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Place Order</h2>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                  disabled={createLoading}
                >
                  &times;
                </button>
              </div>

              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{selectedProduct.name}</h3>
                    <p className="text-gray-600 text-sm">SKU: {selectedProduct.sku}</p>
                    <p className="text-gray-800 font-bold">₹{selectedProduct.price}</p>
                    <p className={`text-sm ${selectedProduct.stock < 10 ? 'text-red-500' : 'text-gray-500'}`}>
                      Available: {selectedProduct.stock} units
                      {selectedProduct.stock < 10 && selectedProduct.stock > 0 && (
                        <span className="ml-2 text-xs font-semibold">(Low Stock)</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleOrderSubmit}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter customer name"
                      required
                      disabled={createLoading}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity *
                    </label>
                    <div className="flex items-center space-x-3">
                      <button
                        type="button"
                        onClick={handleDecrement}
                        disabled={quantity <= 1 || createLoading}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={quantity}
                        onChange={(e) => handleQuantityChange(e.target.value)}
                        min="1"
                        max={selectedProduct.stock}
                        className="w-20 text-center px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        disabled={createLoading}
                      />
                      <button
                        type="button"
                        onClick={handleIncrement}
                        disabled={quantity >= selectedProduct.stock || createLoading}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                      >
                        +
                      </button>
                      <span className="text-gray-600 text-sm">
                        Max: {selectedProduct.stock}
                      </span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Price per unit:</span>
                      <span className="font-medium">₹{selectedProduct.price}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Quantity:</span>
                      <span className="font-medium">{quantity}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total Amount:</span>
                      <span className="text-green-600">
                        ₹{(selectedProduct.price * quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-3 mt-8">
                  <button
                    type="submit"
                    disabled={createLoading}
                    className="flex-1 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {createLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Processing...
                      </>
                    ) : (
                      "Confirm Order"
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    disabled={createLoading}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition duration-300 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">🛍️ Shop Products</h1>
          <p className="text-gray-600 mt-2">Browse and purchase products from our inventory</p>
        </div>
        <div className="flex space-x-4">
          <Link
            to="/orders"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition duration-300 flex items-center space-x-2"
          >
            <span>📋</span>
            <span>View Orders</span>
          </Link>
          <Link
            to="/inventory"
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition duration-300 flex items-center space-x-2"
          >
            <span>📊</span>
            <span>Manage Inventory</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 mr-4">
              <span className="text-blue-600 text-xl">📦</span>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Products</p>
              <p className="text-2xl font-bold">{products.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 mr-4">
              <span className="text-green-600 text-xl">✅</span>
            </div>
            <div>
              <p className="text-gray-600 text-sm">In Stock</p>
              <p className="text-2xl font-bold">
                {products.filter(p => p.stock > 0).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 mr-4">
              <span className="text-red-600 text-xl">⛔</span>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Out of Stock</p>
              <p className="text-2xl font-bold">
                {products.filter(p => p.stock === 0).length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 mr-4">
              <span className="text-purple-600 text-xl">💰</span>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Value</p>
              <p className="text-2xl font-bold">
                ₹{products.reduce((acc, product) => acc + (product.price * product.stock), 0).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <div className={`h-48 flex items-center justify-center ${
              product.stock > 0 
                ? 'bg-gradient-to-r from-blue-50 to-indigo-50' 
                : 'bg-gradient-to-r from-gray-50 to-gray-100'
            }`}>
              <div className="text-6xl opacity-80">
                {product.stock > 0 ? "📦" : "⛔"}
              </div>
            </div>

            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">SKU: {product.sku}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  product.stock > 10 
                    ? 'bg-green-100 text-green-800' 
                    : product.stock > 0 
                    ? 'bg-yellow-100 text-yellow-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Price:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    ₹{product.price}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Available:</span>
                  <span className={`font-semibold ${
                    product.stock < 10 && product.stock > 0 ? 'text-yellow-600' : 
                    product.stock === 0 ? 'text-red-600' : 'text-gray-800'
                  }`}>
                    {product.stock} units
                  </span>
                </div>
              </div>
              {product.stock > 0 && (
                <div className="mb-6">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Stock Level</span>
                    <span>{product.stock} units</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        product.stock > 20 
                          ? 'bg-green-500' 
                          : product.stock > 10 
                          ? 'bg-yellow-500' 
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${Math.min(100, (product.stock / 30) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              )}
              <button
                onClick={() => handleBuyNow(product)}
                disabled={product.stock === 0 || createLoading}
                className={`w-full py-3 rounded-lg font-semibold transition duration-300 ${
                  product.stock === 0 || createLoading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {product.stock === 0 ? 'Out of Stock' : 'Buy Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && !loading && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📭</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Products Available</h3>
          <p className="text-gray-500">Check back later for new products</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;