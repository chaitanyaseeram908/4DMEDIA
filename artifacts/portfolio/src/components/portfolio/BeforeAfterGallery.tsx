import React from 'react';
import { motion } from 'framer-motion';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { useListComparisons, getListComparisonsQueryKey } from '@workspace/api-client-react';

const SAMPLE_COMPARISONS = [
  {
    id: -1,
    title: "Thumbnail Transformation",
    category: "YouTube Thumbnails",
    beforeImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    afterImageUrl: "https://images.unsplash.com/photo-1618005191251-404391694fcc?q=80&w=1200&auto=format&fit=crop",
    sortOrder: 0,
    createdAt: "",
  },
  {
    id: -2,
    title: "Brand Identity Upgrade",
    category: "Logos",
    beforeImageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1200&auto=format&fit=crop",
    afterImageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?q=80&w=1200&auto=format&fit=crop",
    sortOrder: 1,
    createdAt: "",
  },
  {
    id: -3,
    title: "Poster Design Reveal",
    category: "Posters",
    beforeImageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop",
    afterImageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1200&auto=format&fit=crop",
    sortOrder: 2,
    createdAt: "",
  },
];

export function BeforeAfterGallery() {
  const { data: comparisons, isLoading } = useListComparisons({
    query: { queryKey: getListComparisonsQueryKey() },
  });

  const items = comparisons && comparisons.length > 0 ? comparisons : SAMPLE_COMPARISONS;

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-2xl overflow-hidden bg-muted animate-pulse aspect-video" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {items.map((item, i) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.12 }}
          className="space-y-4"
        >
          <BeforeAfterSlider
            beforeImage={item.beforeImageUrl}
            afterImage={item.afterImageUrl}
          />
          <div className="text-center">
            <h3 className="font-semibold text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
