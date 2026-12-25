import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye } from 'lucide-react';
import { products } from '../data/products';

const categories = ['All', 'Syrups', 'Tablets & Capsules', 'Baby Care'];

export default function Products() {
  const [activeCat, setActiveCat] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCat === 'All' ? products : products.filter((p) => p.category === activeCat);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Animated Lab Video Hero Banner */}
      <motion.section
        initial={{ opacity: 0, filter: 'blur(12px)', scale: 1.02 }}
        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="relative w-full h-64 sm:h-80 md:h-[360px] rounded-3xl overflow-hidden shadow-lg border border-white/80 mb-10 sm:mb-12"
      >
        <video
          src="/videos/lab-banner.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Soft gradient overlay so text stays crisp and readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/80 via-[#0f172a]/50 to-transparent" />

        <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-10 md:px-14 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-block w-fit px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-emerald-200 text-xs font-semibold mb-3"
          >
            Product Catalog
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight"
          >
            Our <span className="text-emerald-300">Formulations</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-3 text-slate-100 text-sm sm:text-[15px] max-w-lg leading-relaxed"
          >
            Click any product picture to view both the front packaging and full composition label together.
          </motion.p>
        </div>
      </motion.section>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition cursor-pointer ${
              activeCat === cat
                ? 'bg-[#059669] text-white shadow-sm'
                : 'bg-white/85 text-slate-700 border border-emerald-900/10 hover:border-[#059669]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((product) => (
          <motion.div
            key={product.id}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/90 backdrop-blur-md rounded-2xl overflow-hidden shadow-sm border border-white flex flex-col hover:shadow-lg transition"
          >
            <button
              type="button"
              onClick={() => setSelected(product)}
              className="h-52 bg-slate-50/80 p-4 flex items-center justify-center cursor-pointer w-full group"
              aria-label={`View ${product.name} front and composition images`}
            >
              <img
                src={product.frontImg}
                alt={product.name}
                className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-300"
              />
            </button>

            <div className="p-4 flex flex-col flex-grow">
              <span className="text-[11px] font-bold text-[#059669] uppercase tracking-wider">
                {product.category}
              </span>
              <h3 className="text-base font-bold text-[#0f172a] mt-1">{product.name}</h3>
              <p className="text-xs sm:text-[13px] text-slate-600 mt-1.5 mb-4 flex-grow leading-relaxed">
                {product.shortDesc}
              </p>
              <button
                type="button"
                onClick={() => setSelected(product)}
                className="inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-full border border-emerald-700/20 text-[#059669] font-semibold text-xs sm:text-sm hover:bg-[#059669] hover:text-white transition cursor-pointer"
              >
                <Eye size={15} /> View Both Images
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Showing BOTH .2.png and .2.1.png Together */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full p-5 sm:p-7 relative shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 cursor-pointer"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="pr-10">
                <span className="text-[11px] font-bold text-[#059669] uppercase tracking-wider">
                  {selected.category}
                </span>
                <h2 className="text-2xl font-extrabold text-[#0f172a] mt-0.5">{selected.name}</h2>
                <p className="text-slate-600 text-sm mt-1">{selected.shortDesc}</p>
              </div>

              {/* Both .2 and .2.1 Images Side-by-Side (Stacked on Mobile) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
                <div className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Front Packaging
                  </span>
                  <img
                    src={selected.frontImg}
                    alt={`${selected.name} Front`}
                    className="max-h-64 sm:max-h-72 w-full object-contain"
                  />
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 flex flex-col items-center justify-center border border-slate-100">
                  <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
                    Composition Label
                  </span>
                  <img
                    src={selected.backImg}
                    alt={`${selected.name} Composition`}
                    className="max-h-64 sm:max-h-72 w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <h4 className="text-xs font-bold text-[#059669] uppercase mb-1">Composition</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{selected.composition}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}