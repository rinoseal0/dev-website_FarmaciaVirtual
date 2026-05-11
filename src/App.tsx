import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, ShoppingCart, User, Menu, X, Heart, Star,
  ArrowRight, Phone, Mail, MapPin,
  Truck, Shield, CreditCard, RefreshCw, Sun, Moon,
  Check, Minus, Plus, Trash2, Filter as FilterIcon
} from 'lucide-react';

// Product Data
const products = [
  { id: 1, name: 'Caudalie Gotas Solares Autobronzeadoras 15mL', category: 'Sol', originalPrice: 18.35, price: 16.52, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/03/7491928-324x324.png', rating: 4.5, reviews: 128 },
  { id: 2, name: 'Heliocare 360 Body Glow Fluido SPF50+ 100mL', category: 'Sol', originalPrice: 21.75, price: 17.40, image: 'https://farmaciavirtual.pt/wp-content/uploads/2024/07/7266148-324x324.jpg', rating: 4.8, reviews: 256 },
  { id: 3, name: 'Bioderma Photoderm Bruma Invisível SPF30+ 150ml', category: 'Sol', originalPrice: 22.30, price: 16.73, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/04/7119875-324x324.jpg', rating: 4.7, reviews: 189 },
  { id: 4, name: 'Nuxe Sun Óleo Bronzeador SPF 30 150mL', category: 'Sol', originalPrice: 19.50, price: 19.50, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/04/6959536-324x324.jpg', rating: 4.6, reviews: 142 },
  { id: 5, name: 'La Roche Posay Anthelios Leite Solar SPF 50+ 75mL', category: 'Sol', originalPrice: 9.95, price: 8.96, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/05/7259945-324x324.jpg', rating: 4.9, reviews: 312 },
  { id: 6, name: 'Iraltone Champô Fortificante 400mL', category: 'Cabelo', originalPrice: 20.20, price: 18.18, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/12/1668092141_73a9adad449723e741e566a3e10dcef5-324x324.jpg', rating: 4.4, reviews: 98 },
  { id: 7, name: 'Tangle Teezer Escova Scalp Rosa', category: 'Cabelo', originalPrice: 13.15, price: 11.84, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/07/7093930-324x324.png', rating: 4.8, reviews: 445 },
  { id: 8, name: 'Invisibobble Power Preto 3 elásticos', category: 'Cabelo', originalPrice: 6.85, price: 6.17, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/04/7754390-1-324x324.png', rating: 4.7, reviews: 567 },
  { id: 9, name: 'Vichy Dercos Champô Estimulante 400mL', category: 'Cabelo', originalPrice: 18.55, price: 16.70, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/04/6865063-324x324.jpg', rating: 4.5, reviews: 234 },
  { id: 10, name: 'Nuxe Zinc Power Fluido Matificante 40mL', category: 'Skincare', originalPrice: 21.05, price: 18.95, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/11/7580019-324x324.png', rating: 4.6, reviews: 178 },
  { id: 11, name: 'Nuxe Zinc Power Sérum Anti-Imperfeições 30mL', category: 'Skincare', originalPrice: 30.75, price: 27.68, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/11/7579995-324x324.png', rating: 4.7, reviews: 156 },
  { id: 12, name: 'Bow Betty Coffret Deo Roll-On + Eau Parfum', category: 'Perfumes', originalPrice: 15.75, price: 14.18, image: 'https://farmaciavirtual.pt/wp-content/uploads/2024/10/7244087-324x324.jpg', rating: 4.5, reviews: 89 },
  { id: 13, name: 'Caudalie Soleil de Vignes Água Perfumada 50ml', category: 'Perfumes', originalPrice: 25.07, price: 22.56, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/05/7119008-1-324x324.jpg', rating: 4.8, reviews: 201 },
  { id: 14, name: 'Roger & Gallet Rose Água Perfumada 100mL', category: 'Perfumes', originalPrice: 38.20, price: 34.38, image: 'https://farmaciavirtual.pt/wp-content/uploads/2021/10/6861831-324x324.jpg', rating: 4.9, reviews: 312 },
  { id: 15, name: 'Nuxe Huile Prodigieuse Or Óleo Corporal 100ml', category: 'Skincare', originalPrice: 33.60, price: 30.24, image: 'https://farmaciavirtual.pt/wp-content/uploads/2021/09/69088630-324x324.jpg', rating: 4.8, reviews: 445 },
  { id: 16, name: 'MyPro DiaCare Pó Saquetas Duplas 12 Unidades', category: 'Saúde', originalPrice: 11.10, price: 9.99, image: 'https://farmaciavirtual.pt/wp-content/uploads/2024/09/6740803-324x324.jpg', rating: 4.4, reviews: 67 },
  { id: 17, name: 'Tilman Calmiderm Creme 40gr', category: 'Saúde', originalPrice: 8.05, price: 7.25, image: 'https://farmaciavirtual.pt/wp-content/uploads/2023/10/6589150-324x324.png', rating: 4.3, reviews: 45 },
  { id: 18, name: 'Breathe Right Tiras Nasais Clássicas G 10 tiras', category: 'Saúde', originalPrice: 9.80, price: 8.82, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/05/6774190-324x324.png', rating: 4.6, reviews: 234 },
  { id: 19, name: 'Marimer Baby Hipertónico 100mL', category: 'Bebés', originalPrice: 12.50, price: 11.25, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/04/marimerbabyspraynasal-324x324.jpg', rating: 4.7, reviews: 178 },
  { id: 20, name: 'Rhinomer Aloe Vera Spray Nasal 100mL', category: 'Saúde', originalPrice: 8.80, price: 7.92, image: 'https://farmaciavirtual.pt/wp-content/uploads/2020/04/6237271-324x324.jpg', rating: 4.5, reviews: 156 },
  { id: 21, name: 'Papillon Anti-Age Plus Creme 50mL', category: 'Skincare', originalPrice: 37.10, price: 33.39, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/03/7532887-324x324.png', rating: 4.6, reviews: 123 },
  { id: 22, name: 'Skinceuticals Cell Cycle Catalyst Sérum 30mL', category: 'Skincare', originalPrice: 95.00, price: 85.50, image: 'https://farmaciavirtual.pt/wp-content/uploads/2025/02/7304493-324x324.png', rating: 4.9, reviews: 89 },
  { id: 23, name: 'Filorga Global Repair Bálsamo 50ml', category: 'Skincare', originalPrice: 96.90, price: 87.21, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/11/7257956-324x324.jpg', rating: 4.8, reviews: 167 },
  { id: 24, name: 'Filorga Sleep & Peel 4.5 Creme 40mL', category: 'Skincare', originalPrice: 46.30, price: 32.41, image: 'https://farmaciavirtual.pt/wp-content/uploads/2022/09/7253047-324x324.jpg', rating: 4.7, reviews: 134 },
];

const categories = ['Todos', 'Sol', 'Skincare', 'Cabelo', 'Perfumes', 'Saúde', 'Bebés'];

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState<{ product: typeof products[0]; quantity: number }[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [showCart, setShowCart] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showQuickView, setShowQuickView] = useState<typeof products[0] | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 150]);
  const [sortBy, setSortBy] = useState('popular');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProducts = products
    .filter(p => selectedCategory === 'Todos' || p.category === selectedCategory)
    .filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const addToCart = (product: typeof products[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const toggleWishlist = (productId: number) => {
    setWishlist(prev =>
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white dark:bg-gray-800 shadow-lg' : 'bg-white/90 dark:bg-gray-800/90 backdrop-blur-md'}`}>
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><Truck size={14} /> Envio grátis acima de €100</span>
              <span className="hidden sm:flex items-center gap-1"><Phone size={14} /> +351 21 123 4567</span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => setDarkMode(!darkMode)} className="hover:opacity-80 transition-opacity">
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <span>PT | EN</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800 dark:text-white">Farmácia Virtual</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">A sua farmácia em casa</p>
              </div>
            </motion.div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Pesquisar medicamentos, skincare, perfumes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <User size={18} />
                <span className="text-sm">Conta</span>
              </button>
              <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <Heart size={20} className="text-gray-700 dark:text-gray-300" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setShowCart(true)}
                className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ShoppingCart size={20} className="text-gray-700 dark:text-gray-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-teal-500 text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setShowMobileMenu(true)}
                className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Menu size={20} className="text-gray-700 dark:text-gray-300" />
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Pesquisar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 mt-4 border-t border-gray-200 dark:border-gray-700 pt-3">
            {['Início', 'Medicamentos', 'Skincare', 'Cabelo', 'Perfumes', 'Saúde', 'Bebés', 'Ofertas'].map((item) => (
              <motion.a
                key={item}
                href="#"
                className="text-gray-700 dark:text-gray-300 hover:text-teal-600 dark:hover:text-teal-400 font-medium transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-500 transition-all group-hover:w-full" />
              </motion.a>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 md:pt-40 pb-16 bg-gradient-to-br from-teal-50 via-emerald-50 to-teal-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1 bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 rounded-full text-sm font-medium mb-4">
                🎉 Ofertas Especiais de Janeiro
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-white mb-6 leading-tight">
                O local de excelência para
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600"> cuidar da sua saúde</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
                Encontre os melhores produtos de saúde, beleza e bem-estar com entrega rápida em toda Portugal. 
                Envio grátis para compras acima de €100!
              </p>
              <div className="flex flex-wrap gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
                >
                  Ver Ofertas <ArrowRight size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
                >
                  Fale Connosco
                </motion.button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-6 mt-10">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                    <Truck size={20} className="text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Entrega Rápida</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">24-48h úteis</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                    <Shield size={20} className="text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Compra Segura</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">100% protegida</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-teal-100 dark:bg-teal-900 rounded-full flex items-center justify-center">
                    <CreditCard size={20} className="text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Vários Pagamentos</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">MBWay, Cartão</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=600&fit=crop"
                  alt="Farmácia Virtual"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />

              {/* Floating Cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Check size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">Stock Confirmado</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">+5000 produtos</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                className="absolute -left-4 bottom-20 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                    <Star size={20} className="text-teal-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">4.9/5 Avaliação</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">+10k clientes</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Produtos em Destaque</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Os melhores produtos com os melhores preços</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-full"
              >
                <FilterIcon size={18} /> Filtros
              </button>
              <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-full shadow">
                <FilterIcon size={18} className="text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-gray-700 dark:text-gray-300 focus:outline-none"
                >
                  <option value="popular">Mais Populares</option>
                  <option value="price-low">Preço: Menor para Maior</option>
                  <option value="price-high">Preço: Maior para Menor</option>
                  <option value="rating">Melhor Avaliados</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            {/* Sidebar Filters */}
            <aside className={`hidden md:block w-64 flex-shrink-0`}>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg sticky top-40">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-800 dark:text-white">Filtros</h3>
                  <button className="text-teal-600 text-sm hover:underline">Limpar</button>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Faixa de Preço</h4>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                      placeholder="Min"
                    />
                    <span className="text-gray-500">-</span>
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white"
                      placeholder="Max"
                    />
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Categorias</h4>
                  <div className="space-y-2">
                    {categories.filter(c => c !== 'Todos').map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          checked={selectedCategory === category}
                          onChange={() => setSelectedCategory(category)}
                          className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                        />
                        <span className="text-gray-600 dark:text-gray-400">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ y: -8 }}
                      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden group"
                    >
                      {/* Product Image */}
                      <div className="relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        {product.originalPrice > product.price && (
                          <span className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                          </span>
                        )}
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-3 right-3 w-10 h-10 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                        >
                          <Heart
                            size={18}
                            className={wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                          />
                        </button>
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <button
                            onClick={() => setShowQuickView(product)}
                            className="px-4 py-2 bg-white text-gray-800 rounded-full font-medium hover:bg-gray-100 transition-colors"
                          >
                            Ver Rápido
                          </button>
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        <span className="text-xs text-teal-600 dark:text-teal-400 font-medium">{product.category}</span>
                        <h3 className="font-semibold text-gray-800 dark:text-white mt-1 line-clamp-2 min-h-[2.5rem]">
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-1 mt-2">
                  <Star size={14} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{product.rating}</span>
                  <span className="text-xs text-gray-500">({product.reviews})</span>
                </div>
                        <div className="flex items-center gap-2 mt-3">
                          <span className="text-xl font-bold text-teal-600 dark:text-teal-400">€{product.price.toFixed(2)}</span>
                          {product.originalPrice > product.price && (
                            <span className="text-sm text-gray-400 line-through">€{product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => addToCart(product)}
                          className="w-full mt-3 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-medium hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                        >
                          <ShoppingCart size={18} /> Adicionar
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Search size={40} className="text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">Nenhum produto encontrado</h3>
                  <p className="text-gray-500 dark:text-gray-400">Tente ajustar os filtros ou pesquisar por outro termo</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Porquê escolher a Farmácia Virtual?</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">Compromisso com a sua saúde e bem-estar</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Entrega Rápida', desc: '24-48h em todo Portugal', color: 'bg-blue-500' },
              { icon: Shield, title: 'Compra Segura', desc: 'Pagamento 100% protegido', color: 'bg-green-500' },
              { icon: RefreshCw, title: 'Devoluções Fáceis', desc: '14 dias para devolver', color: 'bg-purple-500' },
              { icon: Phone, title: 'Suporte 24/7', desc: 'Equipa sempre disponível', color: 'bg-orange-500' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="text-center p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon size={28} className="text-white" />
                </div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-emerald-600">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Inscreva-se na nossa Newsletter</h2>
            <p className="text-teal-100 mb-8">Receba ofertas exclusivas, novidades e dicas de saúde diretamente no seu email</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="O seu email"
                className="flex-1 px-6 py-4 rounded-full bg-white/20 backdrop-blur border border-white/30 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-teal-600 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                Subscrever
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">F</span>
                </div>
                <span className="text-xl font-bold text-white">Farmácia Virtual</span>
              </div>
              <p className="text-sm mb-4">O local de excelência para cuidar da sua saúde. Produtos de qualidade com entrega rápida.</p>
              <div className="flex gap-4">
                {['Facebook', 'Instagram', 'Twitter'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-teal-600 transition-colors">
                    <span className="text-xs">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-white font-semibold mb-4">Produtos</h4>
              <ul className="space-y-2 text-sm">
                {['Medicamentos', 'Skincare', 'Cabelo', 'Perfumes', 'Saúde', 'Bebés'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-teal-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Informação</h4>
              <ul className="space-y-2 text-sm">
                {['Sobre Nós', 'Como Encomendar', 'Envios', 'Devoluções', 'Contactos', 'FAQ'].map((item) => (
                  <li key={item}><a href="#" className="hover:text-teal-400 transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Contacto</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin size={16} className="mt-0.5" />
                  <span>Av. da Liberdade 100, 1250-143 Lisboa</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={16} />
                  <span>+351 21 123 4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={16} />
                  <span>geral@farmaciavirtual.pt</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2026 Farmácia Virtual. Todos os direitos reservados.</p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-teal-400 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-teal-400 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-teal-400 transition-colors">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-800 z-50 shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  <ShoppingCart size={20} /> Carrinho ({cartCount})
                </h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingCart size={64} className="text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">O seu carrinho está vazio</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        className="flex gap-4 bg-gray-50 dark:bg-gray-700 rounded-xl p-4"
                      >
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800 dark:text-white text-sm line-clamp-2">
                            {item.product.name}
                          </h4>
                          <p className="text-teal-600 dark:text-teal-400 font-semibold mt-1">
                            €{item.product.price.toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, -1)}
                              className="w-7 h-7 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center text-gray-800 dark:text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, 1)}
                              className="w-7 h-7 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="ml-auto p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 dark:text-gray-400">Total</span>
                    <span className="text-2xl font-bold text-teal-600 dark:text-teal-400">€{cartTotal.toFixed(2)}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
                  >
                    Finalizar Compra
                  </motion.button>
                  <p className="text-xs text-center text-gray-500 mt-3">
                    Envio grátis para compras acima de €100
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Quick View Modal */}
      <AnimatePresence>
        {showQuickView && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickView(null)}
              className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="grid md:grid-cols-2 gap-8 p-6">
                  <div>
                    <img
                      src={showQuickView.image}
                      alt={showQuickView.name}
                      className="w-full h-96 object-cover rounded-2xl"
                    />
                  </div>
                  <div>
                    <button
                      onClick={() => setShowQuickView(null)}
                      className="absolute top-6 right-6 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                    >
                      <X size={20} className="text-gray-500" />
                    </button>
                    <span className="text-sm text-teal-600 dark:text-teal-400 font-medium">{showQuickView.category}</span>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white mt-2 mb-4">
                      {showQuickView.name}
                    </h2>
                    <div className="flex items-center gap-2 mb-4">
                      <Star size={18} className="fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-gray-700 dark:text-gray-300">{showQuickView.rating}</span>
                      <span className="text-gray-500">({showQuickView.reviews} avaliações)</span>
                    </div>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                        €{showQuickView.price.toFixed(2)}
                      </span>
                      {showQuickView.originalPrice > showQuickView.price && (
                        <>
                          <span className="text-xl text-gray-400 line-through">
                            €{showQuickView.originalPrice.toFixed(2)}
                          </span>
                          <span className="px-3 py-1 bg-red-500 text-white rounded-full text-sm font-medium">
                            -{Math.round(((showQuickView.originalPrice - showQuickView.price) / showQuickView.originalPrice) * 100)}%
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      Produto de alta qualidade com entrega rápida. Garanta já o seu com os melhores preços do mercado.
                    </p>
                    <div className="flex gap-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { addToCart(showQuickView); setShowQuickView(null); }}
                        className="flex-1 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
                      >
                        <ShoppingCart size={18} /> Adicionar ao Carrinho
                      </motion.button>
                      <button
                        onClick={() => toggleWishlist(showQuickView.id)}
                        className="w-12 h-12 border-2 border-gray-300 dark:border-gray-600 rounded-full flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <Heart
                          size={20}
                          className={wishlist.includes(showQuickView.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {showMobileMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMobileMenu(false)}
              className="fixed inset-0 bg-black/50 z-50 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 h-full w-80 bg-white dark:bg-gray-800 z-50 shadow-2xl overflow-y-auto"
            >
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">Menu</h2>
                <button
                  onClick={() => setShowMobileMenu(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-500" />
                </button>
              </div>
              <nav className="p-4">
                {['Início', 'Medicamentos', 'Skincare', 'Cabelo', 'Perfumes', 'Saúde', 'Bebés', 'Ofertas'].map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="block py-3 px-4 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Sticky CTA Bar */}
      {scrolled && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg z-40"
        >
          <div className="container mx-auto px-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
                <p className="text-xl font-bold text-teal-600 dark:text-teal-400">€{cartTotal.toFixed(2)}</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCart(true)}
              className="px-6 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
            >
              <ShoppingCart size={18} /> Ver Carrinho
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default App;
