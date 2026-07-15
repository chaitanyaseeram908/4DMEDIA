import React from 'react';
import { motion } from 'framer-motion';
import { BeforeAfterSlider } from './BeforeAfterSlider';
import { useListComparisons, getListComparisonsQueryKey } from '@workspace/api-client-react';

const STATIC_COMPARISONS = [
  {
    id: -1,
    title: "Wedding Vlog Thumbnail",
    beforeImageUrl: "/portfolio/comp1_before.jpg",
    afterImageUrl: "/portfolio/comp1_after.jpg",
  },
  {
    id: -2,
    title: "Health Topic Thumbnail",
    beforeImageUrl: "/portfolio/comp2_before.jpg",
    afterImageUrl: "/portfolio/comp2_after.jpg",
  },
  {
    id: -3,
    title: "Agriculture Channel Thumbnail",
    beforeImageUrl: "/portfolio/comp3_before.jpg",
    afterImageUrl: "/portfolio/comp3_after.png",
  },
];

export function BeforeAfterGallery() {
  const { data: comparisons, isLoading } = useListComparisons({
    query: { queryKey: getListComparisonsQueryKey() },
  });

  const dbItems = comparisons?.filter(c => c.category === 'Thumbnails') ?? [];
  const items = dbItems.length > 0 ? dbItems : STATIC_COMPARISONS;

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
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
        >
          <BeforeAfterSlider
            beforeImage={item.beforeImageUrl}
            afterImage={item.afterImageUrl}
            title={item.title}
          />
        </motion.div>
      ))}
    </div>
  );
}
