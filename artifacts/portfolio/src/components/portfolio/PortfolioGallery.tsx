import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { useListPortfolioItems, useListPortfolioCategories, getListPortfolioItemsQueryKey, getListPortfolioCategoriesQueryKey } from '@workspace/api-client-react';

export function PortfolioGallery() {
  const { data: categories = [] } = useListPortfolioCategories({ query: { queryKey: getListPortfolioCategoriesQueryKey() }});
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  const { data: items = [], isLoading } = useListPortfolioItems(
    activeCategory !== 'All' ? { category: activeCategory } : undefined,
    { query: { queryKey: getListPortfolioItemsQueryKey(activeCategory !== 'All' ? { category: activeCategory } : undefined) }}
  );

  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const allCategories = ['All', ...categories];

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {allCategories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-colors interactive ${
              activeCategory === cat ? 'bg-foreground text-background' : 'bg-muted/50 hover:bg-muted text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid — thumbnails use 16:9, logos use 1:1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-[16/9] rounded-xl bg-gradient-to-br from-muted to-muted/50 animate-pulse" />
          ))
        ) : items.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No portfolio items found.
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {items.map((item, i) => {
              const isLogo = item.category === 'Logos';
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className={`group relative rounded-xl overflow-hidden bg-muted interactive cursor-pointer ${isLogo ? 'aspect-square' : 'aspect-[16/9]'}`}
                  onClick={() => setLightboxImage(item.imageUrl)}
                >
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${isLogo ? 'object-contain p-4' : 'object-cover'}`}
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6 text-center">
                    <ZoomIn className="w-8 h-8 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100" />
                    <h3 className="text-xl font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h3>
                    <p className="text-white/80 text-sm mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">{item.category}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[10000] bg-black/95 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white interactive"
              onClick={() => setLightboxImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightboxImage} 
              alt="Preview"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
