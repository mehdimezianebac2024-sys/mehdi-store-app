import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Routes, Route } from 'react-router-dom';

// Components (تأكد أن هاد الملفات كاينين في دوسي components)
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import AdminForm from './components/AdminForm';
import Footer from './components/Footer';

// Pages (تأكد أن هاد الملفات كاينين في دوسي pages)
import Cart from './pages/cart';
import ProductDetails from './pages/ProductDetails';

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  
  // States ديال الإضافة
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newImage, setNewImage] = useState('');

  const API_URL = 'http://localhost:5000/api/products';

  // دالة جلب البيانات
  const fetchProducts = async () => {
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      console.error("الباكاند طافي! تأكد من تشغيل السيرفر على بورت 5000");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // دالة الإضافة
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, { 
        name: newName, 
        price: Number(newPrice), 
        image: newImage 
      });
      fetchProducts();
      setNewName(''); setNewPrice(''); setNewImage('');
    } catch (err) {
      console.error("خطأ في الإضافة:", err);
    }
  };

  // دالة المسح
  const deleteProduct = async (id) => {
    if (window.confirm("Bghiti tmsah had l-produit?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchProducts();
      } catch (err) {
        console.error("خطأ في المسح:", err);
      }
    }
  };

  const totalCart = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        cartCount={cart.length} 
        totalCart={totalCart} 
      />
      
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={
            <main className="container mx-auto px-4 py-8">
              <AdminForm 
                handleAddProduct={handleAddProduct} 
                newName={newName} setNewName={setNewName} 
                newPrice={newPrice} setNewPrice={setNewPrice} 
                newImage={newImage} setNewImage={setNewImage} 
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
                {products
                  .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map(p => (
                    <ProductCard 
                      key={p._id} 
                      product={p} 
                      addToCart={(item) => setCart([...cart, item])} 
                      deleteProduct={() => deleteProduct(p._id)} 
                    />
                  ))}
              </div>
            </main>
          } />
          
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;