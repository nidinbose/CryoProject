import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { createProduct, deleteProduct, getProducts, updateProduct } from '../../Features/productSlice';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const GetProduct = () => {
    const dispatch = useDispatch();
    const { products, error, loading } = useSelector((state) => state.product);
    
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        price: '',
        stock: ''
    });

    useEffect(() => {
        dispatch(getProducts());
    }, [dispatch]);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const openAddModal = () => {
        setEditingProduct(null);
        setFormData({ name: '', sku: '', price: '', stock: '' });
        setShowModal(true);
    };

    const openEditModal = (product) => {
        setEditingProduct(product._id);
        setFormData({
            name: product.name,
            sku: product.sku || product.sdk,
            price: product.price,
            stock: product.stock
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const productData = {
            ...formData,
            price: parseFloat(formData.price),
            stock: parseInt(formData.stock)
        };
        
        if (editingProduct) {
            await dispatch(updateProduct({ id: editingProduct, productData }));
            toast.success('Product updated successfully!');
        } else {
            await dispatch(createProduct(productData));
            toast.success('Product added successfully!');
        }
        
        setShowModal(false);
        setFormData({ name: '', sku: '', price: '', stock: '' });
        setEditingProduct(null);
    };

    const handleDeleteProduct = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await dispatch(deleteProduct(id));
            toast.success('Product deleted successfully!');
        }
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingProduct(null);
        setFormData({ name: '', sku: '', price: '', stock: '' });
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                <strong>Error:</strong> {error}
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                                </h2>
                                <button
                                    onClick={handleCloseModal}
                                    className="text-gray-400 hover:text-gray-600 text-2xl"
                                >
                                    &times;
                                </button>
                            </div>
                            
                            <form onSubmit={handleSubmit}>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            Product Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Enter product name"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            SKU *
                                        </label>
                                        <input
                                            type="text"
                                            name="sku"
                                            value={formData.sku}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Enter SKU"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            Price *
                                        </label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={formData.price}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="0.00"
                                            step="0.01"
                                            min="0"
                                            required
                                        />
                                    </div>
                                    
                                    <div>
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            Stock Quantity *
                                        </label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={formData.stock}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="0"
                                            min="0"
                                            required
                                        />
                                    </div>
                                </div>
                                
                                <div className="flex space-x-3 mt-8 pt-6 border-t border-gray-200">
                                    <button
                                        type="submit"
                                        className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition duration-300"
                                    >
                                        {editingProduct ? 'Update Product' : 'Add Product'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-4 rounded-lg transition duration-300"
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
                <h1 className="text-3xl font-bold text-gray-800">Inventory Management</h1>
                <button
                    onClick={openAddModal}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition duration-300"
                >
                    <span>+ Add New Product</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-blue-100 mr-4">
                            <span className="text-blue-600 text-2xl">📦</span>
                        </div>
                        <div>
                            <p className="text-gray-600">Total Products</p>
                            <p className="text-3xl font-bold text-blue-600">{products.length}</p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-green-100 mr-4">
                            <span className="text-green-600 text-2xl">💰</span>
                        </div>
                        <div>
                            <p className="text-gray-600">Total Value</p>
                            <p className="text-3xl font-bold text-green-600">
                                ${products.reduce((acc, product) => acc + (product.price * product.stock), 0).toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-yellow-100 mr-4">
                            <span className="text-yellow-600 text-2xl">⚠️</span>
                        </div>
                        <div>
                            <p className="text-gray-600">Low Stock Items</p>
                            <p className="text-3xl font-bold text-yellow-600">
                                {products.filter(p => p.stock < 10).length}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 rounded-full bg-purple-100 mr-4">
                            <span className="text-purple-600 text-2xl">📊</span>
                        </div>
                        <div>
                            <p className="text-gray-600">Avg. Price</p>
                            <p className="text-3xl font-bold text-purple-600">
                                ${products.length > 0 ? (products.reduce((acc, p) => acc + p.price, 0) / products.length).toFixed(2) : '0.00'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800">All Products</h2>
                    <p className="text-gray-600 mt-1">Manage your inventory products</p>
                </div>
                
                {products.length === 0 ? (
                    <div className="text-center py-12">
                        <div className="text-gray-400 text-6xl mb-4">📦</div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">No Products Found</h3>
                        <p className="text-gray-500">Add your first product to get started</p>
                        <button
                            onClick={openAddModal}
                            className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition duration-300"
                        >
                            Add Product
                        </button>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Product
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        SKU
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Price
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Stock
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {products.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <Link to={`/productInfo/${item._id}`} className="group">
                                                <div className="flex items-center">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                                                        <span className="text-blue-600 text-lg">📦</span>
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                                                            {item.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            ID: {item._id?.substring(0, 8)}...
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                                {item.sku || item.sdk}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-semibold text-gray-900">
                                                ${parseFloat(item.price).toFixed(2)}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 font-medium">{item.stock}</div>
                                            <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                                                <div 
                                                    className={`h-2 rounded-full ${
                                                        item.stock > 50 ? 'bg-green-500' : 
                                                        item.stock > 20 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                    style={{ width: `${Math.min(100, (item.stock / 100) * 100)}%` }}
                                                ></div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                item.stock > 50 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : item.stock > 20 
                                                    ? 'bg-yellow-100 text-yellow-800' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {item.stock > 50 ? 'In Stock' : item.stock > 20 ? 'Low' : 'Critical'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-3">
                                                <button
                                                    onClick={() => openEditModal(item)}
                                                    className="text-blue-600 hover:text-blue-900 transition duration-150 flex items-center space-x-1"
                                                    title="Edit Product"
                                                >
                                                    <span>✏️</span>
                                                    <span>Edit</span>
                                                </button>
                                            
                                                <button
                                                    onClick={() => handleDeleteProduct(item._id)}
                                                    className="text-red-600 hover:text-red-900 transition duration-150 flex items-center space-x-1"
                                                    title="Delete Product"
                                                >
                                                    <span>🗑️</span>
                                                    <span>Delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                {products.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-200">
                        <div className="flex justify-between items-center">
                            <div className="text-sm text-gray-600">
                                Showing <span className="font-semibold">{products.length}</span> products
                            </div>
                            <div className="text-sm text-gray-600">
                                Total Inventory Value: <span className="font-bold text-green-600">
                                    ${products.reduce((acc, p) => acc + (p.price * p.stock), 0).toFixed(2)}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {products.filter(p => p.stock < 10).length > 0 && (
                <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-6">
                    <div className="flex items-center">
                        <div className="mr-4">
                            <span className="text-red-500 text-2xl">⚠️</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-red-700">Low Stock Alert!</h3>
                            <p className="text-red-600">
                                You have {products.filter(p => p.stock < 10).length} products with stock below 10 units.
                            </p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {products.filter(p => p.stock < 10).slice(0, 5).map((product, index) => (
                                    <span key={index} className="bg-red-100 text-red-800 text-xs px-3 py-1 rounded-full">
                                        {product.name}: {product.stock} left
                                    </span>
                                ))}
                                {products.filter(p => p.stock < 10).length > 5 && (
                                    <span className="text-red-600 text-sm">
                                        +{products.filter(p => p.stock < 10).length - 5} more
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GetProduct;