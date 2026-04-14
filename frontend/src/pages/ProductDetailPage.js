import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Star, ArrowLeft, ShoppingCart, BookOpen, Check, ChevronLeft, ChevronRight, Users, Package, Award, ArrowRight } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    setLoading(true);
    Promise.all([axios.get(`${API}/products/${id}`), axios.get(`${API}/products`)])
      .then(([r1, r2]) => { setProduct(r1.data); setAllProducts(r2.data.filter(p => p.id !== id).slice(0, 3)); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [id]);

  if (loading) return (
    <div className="min-h-screen bg-slate-50 pt-24 flex items-center justify-center">
      <div className="text-center"><div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" /><p className="text-slate-500">Loading product...</p></div>
    </div>
  );

  if (!product) return (
    <div className="min-h-screen bg-slate-50 pt-24 flex items-center justify-center">
      <div className="text-center"><h2 className="text-2xl font-bold text-slate-700 mb-4">Product not found</h2><Link to="/store" className="text-teal-600 hover:underline">Back to Store</Link></div>
    </div>
  );

  const tabs = ["overview", "features", "reviews"];

  return (
    <div className="page-enter min-h-screen bg-slate-50 pt-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link to="/" className="hover:text-teal-600 transition-colors">Home</Link>
            <span>/</span>
            <Link to="/store" className="hover:text-teal-600 transition-colors">Store</Link>
            <span>/</span>
            <span className="text-slate-800 font-medium">{product.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-slate-500 hover:text-teal-600 mb-8 transition-colors" data-testid="back-btn">
          <ArrowLeft size={16} /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-14 mb-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-square bg-slate-100">
              <img src={product.gallery[imgIdx]} alt={product.title} className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full">{product.badge}</div>
              {product.gallery.length > 1 && (
                <>
                  <button onClick={() => setImgIdx((imgIdx - 1 + product.gallery.length) % product.gallery.length)} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center hover:bg-white/80 transition-all" data-testid="img-prev"><ChevronLeft size={18} /></button>
                  <button onClick={() => setImgIdx((imgIdx + 1) % product.gallery.length)} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass rounded-full flex items-center justify-center hover:bg-white/80 transition-all" data-testid="img-next"><ChevronRight size={18} /></button>
                </>
              )}
            </div>
            <div className="flex gap-3">
              {product.gallery.map((img, i) => (
                <button key={i} onClick={() => setImgIdx(i)} data-testid={`thumbnail-${i}`}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${imgIdx === i ? "border-teal-500 shadow-md" : "border-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-2">{product.category}</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>{product.title}</h1>

            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={15} className={i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-slate-300 fill-slate-300"} />)}
                <span className="text-sm font-semibold text-slate-700 ml-1">{product.rating}</span>
              </div>
              <span className="text-sm text-slate-400">({product.reviews_count} reviews)</span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${product.stock > 0 ? "bg-green-50 text-green-600 border border-green-200" : "bg-red-50 text-red-600 border border-red-200"}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
              </span>
            </div>

            <div className="text-4xl font-bold text-slate-900 mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>₹{product.price.toLocaleString()}</div>

            {/* Meta info */}
            <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 rounded-2xl">
              <div className="text-center"><Users size={18} className="text-teal-500 mx-auto mb-1" /><div className="text-xs font-semibold text-slate-700">{product.age_group}</div><div className="text-xs text-slate-400">Age Group</div></div>
              <div className="text-center"><Package size={18} className="text-blue-500 mx-auto mb-1" /><div className="text-xs font-semibold text-slate-700">{product.kit_contents.length} Items</div><div className="text-xs text-slate-400">Kit Contents</div></div>
              <div className="text-center"><Award size={18} className="text-purple-500 mx-auto mb-1" /><div className="text-xs font-semibold text-slate-700">Certificate</div><div className="text-xs text-slate-400">On Completion</div></div>
            </div>

            <p className="text-slate-600 leading-relaxed mb-8">{product.description}</p>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-slate-200">
              {tabs.map(t => (
                <button key={t} onClick={() => setActiveTab(t)} data-testid={`tab-${t}`}
                  className={`px-4 py-2.5 text-sm font-medium capitalize transition-all border-b-2 -mb-px ${activeTab === t ? "border-teal-500 text-teal-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}>
                  {t}
                </button>
              ))}
            </div>

            {activeTab === "overview" && (
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-800 mb-2">Learning Outcomes</h4>
                {product.learning_outcomes.map((o, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-slate-600">
                    <Check size={15} className="text-teal-500 flex-shrink-0" />{o}
                  </div>
                ))}
              </div>
            )}
            {activeTab === "features" && (
              <div className="space-y-3">
                <h4 className="font-semibold text-slate-800 mb-2">Features & Contents</h4>
                {product.features.map((f, i) => <div key={i} className="flex items-center gap-2 text-sm text-slate-600"><Check size={15} className="text-blue-500 flex-shrink-0" />{f}</div>)}
                <h4 className="font-semibold text-slate-800 mt-5 mb-2">Kit Contents</h4>
                <div className="grid grid-cols-2 gap-2">
                  {product.kit_contents.map((c, i) => <div key={i} className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200 px-3 py-2 rounded-xl"><Package size={12} className="text-teal-500" />{c}</div>)}
                </div>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="space-y-4">
                {product.reviews.map((r, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">{r.name[0]}</div>
                      <div><div className="font-semibold text-slate-800 text-sm">{r.name}</div>
                        <div className="flex gap-0.5">{[...Array(r.rating)].map((_, j) => <Star key={j} size={11} className="text-amber-400 fill-amber-400" />)}</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              <Link to={`/checkout?product=${product.id}`} className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all" data-testid="product-buy-now-btn">
                <ShoppingCart size={18} /> Buy Now
              </Link>
              <button className="flex items-center gap-2 border border-slate-200 text-slate-700 font-medium px-6 py-3.5 rounded-full hover:border-slate-300 hover:bg-slate-50 transition-all" data-testid="add-to-lms-btn">
                <BookOpen size={16} /> Add to LMS
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {allProducts.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-900" style={{ fontFamily: "'Outfit', sans-serif" }}>Related Products</h2>
              <Link to="/store" className="flex items-center gap-1 text-sm text-teal-600 font-medium hover:text-teal-700">View All <ArrowRight size={14} /></Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {allProducts.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all group" data-testid={`related-${p.id}`}>
                  <div className="h-36 overflow-hidden"><img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" /></div>
                  <div className="p-4">
                    <div className="font-semibold text-slate-800 text-sm">{p.title}</div>
                    <div className="text-teal-600 font-bold mt-1">₹{p.price.toLocaleString()}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
