import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Search, Star, ShoppingCart, Eye, X, Package } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const CATEGORIES = ["All", "Robotics", "Coding", "AI & ML", "Digital"];

const StorePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "All") params.append("category", category);
    if (search) params.append("search", search);
    setLoading(true);
    axios.get(`${API}/products?${params}`)
      .then(r => { setProducts(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category, search]);

  const badgeBg = { "Best Seller": "bg-[#F5B731]", "Popular": "bg-blue-500", "New": "bg-green-500", "Premium": "bg-purple-500", "Starter": "bg-orange-400", "Value": "bg-pink-500" };

  return (
    <div className="page-enter min-h-screen bg-[#FDF9F1] pt-16">
      {/* Header */}
      <div className="bg-[#F5B731] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#1A1A2E]/5 translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[#1A1A2E]/5 -translate-x-1/2 translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <p className="text-[#1A1A2E]/60 text-xs font-bold uppercase tracking-widest mb-1">Our Products</p>
              <h1 className="text-4xl sm:text-5xl font-black text-[#1A1A2E] leading-tight">
                STEM <span className="badge-dark">Kits</span> & Plans
              </h1>
              <p className="text-[#1A1A2E]/60 mt-2 font-medium">{products.length} products available</p>
            </div>
            {/* Search */}
            <div className="relative max-w-sm w-full">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40" />
              <input type="text" placeholder="Search products..." value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-10 py-3.5 text-sm bg-white border-2 border-[#1A1A2E]/20 rounded-full focus:outline-none focus:border-[#1A1A2E] transition-all font-medium"
                data-testid="store-search-input" />
              {search && <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#1A1A2E]/40 hover:text-[#1A1A2E]"><X size={14} /></button>}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-7">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} data-testid={`filter-${cat.toLowerCase().replace(/ /g, "-")}`}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${category === cat ? "bg-[#1A1A2E] text-white shadow-md" : "bg-white/70 border-2 border-[#1A1A2E]/15 text-[#1A1A2E]/70 hover:border-[#1A1A2E]/40 hover:text-[#1A1A2E]"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {Array(6).fill(0).map((_, i) => <div key={i} className="bg-white rounded-3xl border border-[#EDE5D0] h-96 animate-pulse" />)}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <Package size={48} className="text-[#1A1A2E]/20 mx-auto mb-4" />
            <h3 className="text-xl font-black text-[#1A1A2E]/40 mb-2">No products found</h3>
            <p className="text-[#1A1A2E]/30 text-sm">Try adjusting your search or filter</p>
            <button onClick={() => { setSearch(""); setCategory("All"); }} className="mt-4 text-[#F5B731] font-bold hover:underline">Clear filters</button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {products.map(p => (
              <div key={p.id} className="bg-white rounded-3xl border border-[#EDE5D0] overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 group flex flex-col" data-testid={`product-card-${p.id}`}>
                <div className="relative h-52 overflow-hidden flex-shrink-0 bg-[#FDF9F1]">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute top-3 left-3 ${badgeBg[p.badge] || "bg-[#F5B731]"} text-white text-xs font-black px-3 py-1 rounded-full`}>{p.badge}</div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full">
                    <Star size={11} className="text-[#F5B731] fill-[#F5B731]" />
                    <span className="text-xs font-bold text-[#1A1A2E]">{p.rating}</span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs text-[#F5B731] font-black uppercase tracking-wider mb-1.5 bg-[#F5B731]/10 w-fit px-2.5 py-0.5 rounded-full">{p.category}</div>
                  <h3 className="font-black text-[#1A1A2E] text-lg mb-1.5 leading-snug">{p.title}</h3>
                  <p className="text-sm text-[#1A1A2E]/55 line-clamp-2 flex-1 mb-4">{p.short_description}</p>

                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-2 h-2 rounded-full ${p.stock > 0 ? "bg-green-400" : "bg-red-400"}`} />
                    <span className="text-xs font-semibold text-[#1A1A2E]/50">{p.stock > 50 ? "In Stock" : p.stock > 0 ? `Only ${p.stock} left` : "Out of Stock"}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F5EDD8] pt-4">
                    <div>
                      <div className="text-2xl font-black text-[#1A1A2E]">₹{p.price.toLocaleString()}</div>
                      <div className="text-xs text-[#1A1A2E]/35 font-medium">incl. taxes</div>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/product/${p.id}`} className="flex items-center gap-1.5 border-2 border-[#1A1A2E]/20 text-[#1A1A2E]/70 text-xs font-bold px-3.5 py-2.5 rounded-full hover:border-[#1A1A2E] hover:text-[#1A1A2E] transition-all" data-testid={`view-details-${p.id}`}>
                        <Eye size={13} /> Details
                      </Link>
                      <Link to={`/checkout?product=${p.id}`} className="flex items-center gap-1.5 bg-[#1A1A2E] text-white text-xs font-bold px-3.5 py-2.5 rounded-full hover:bg-[#F5B731] hover:text-[#1A1A2E] transition-all" data-testid={`buy-now-${p.id}`}>
                        <ShoppingCart size={13} /> Buy Now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StorePage;
