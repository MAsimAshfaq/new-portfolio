'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import CreativePortfolioHero from '@/components/portfolioComponents/creativeComponent';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('ALL Projects');
  const [selectedImage, setSelectedImage] = useState(null);

  const portfolioItems = [
    {
      id: 1,
      image: '/portfolio-1.webp',
      alt: 'Skincare Product',
      category: 'UI/UX',
      title: 'Mobile Banking App',
      color: 'pink',
    },
    {
      id: 2,
      image: '/portfolio-2.webp',
      alt: 'Vases with Flowers',
      category: 'Development',
      title: 'E-Learning Platform',
      color: 'green',
    },
    {
      id: 3,
      image: '/portfolio-3.webp',
      alt: 'Crafting Supplies',
      category: 'Photography',
      title: 'Urban Architecture',
      color: 'purple',
    },
    {
      id: 4,
      image: '/portfolio-4.webp',
      alt: 'Office Supplies',
      category: 'Marketing',
      title: 'Social Media Campaign',
      color: 'blue',
    },
    {
      id: 5,
      image: '/portfolio-5.webp',
      alt: 'Smart Home Interface',
      category: 'UI/UX',
      title: 'Smart Home Interface',
      color: 'green',
    },
    {
      id: 6,
      image: '/portfolio-6.webp',
      alt: 'Kitchen Items',
      category: 'Development',
      title: 'Cloud Management System',
      color: 'orange',
    },
    {
      id: 7,
      image: '/portfolio-7.webp',
      alt: 'Art Supplies',
      category: 'Photography',
      title: 'Nature Collection',
      color: 'red',
    },
    {
      id: 8,
      image: '/portfolio-8.webp',
      alt: 'Yellow Mug',
      category: 'Marketing',
      title: 'Brand Strategy',
      color: 'yellow',
    },
  ];

  const categories = [
    'ALL Projects',
    'UI/UX',
    'Development',
    'Photography',
    'Marketing',
  ];

  const filteredItems =
    activeFilter === 'ALL Projects'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const getColorClasses = (color) => {
    const colors = {
      pink: 'text-pink-400',
      green: 'text-green-400',
      purple: 'text-purple-400',
      blue: 'text-blue-400',
      orange: 'text-orange-400',
      red: 'text-red-400',
      yellow: 'text-yellow-400',
    };
    return colors[color] || 'text-gray-400';
  };

  const handlePreviewClick = (item, e) => {
    e.stopPropagation();
    setSelectedImage(item);
  };

  const closePreview = () => {
    setSelectedImage(null);
  };

  return (
    <div className='mr-auto ml-auto'>
      <div className='bg-white text-[#314862] pt-[60px] pb-[60px] pl-0 pr-0 ml-[60px] overflow-clip'>
        <div className='pb-[60px] relative'>
          <h2 className='text-[#13447f] text-[36px] font-bold p-0 leading-none m-0 tracking-[0.5px] relative'>
            Portfolio
          </h2>
          <p className='color-mixed mt-[5px] text-base font-medium'>
            Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
            consectetur velit
          </p>
        </div>
        <div className='px-6 pb-8'>
          {/* Portfolio Filter Buttons */}
          <div className='flex justify-center gap-4 mb-12 flex-wrap'>
            {categories.map((category) => (
              <Button
                key={category}
                variant='outline'
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2 rounded-full border-2 transition-all duration-300 transform hover:scale-105 ${
                  activeFilter === category
                    ? 'border-gray-900 bg-gray-900 text-white shadow-lg scale-105'
                    : 'border-gray-200 hover:border-gray-900 hover:bg-gray-900 hover:text-white'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className='grid grid-cols-4 gap-6 max-w-7xl mx-auto'>
            <AnimatePresence mode='wait'>
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className='group rounded-3xl relative overflow-hidden hover:shadow-xl transition-all duration-500 hover:scale-[1.02] cursor-pointer'
                >
                  <Image
                    width={300}
                    height={200}
                    src={item.image}
                    alt={item.alt}
                    className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110'
                  />
                  <div className='absolute inset-0 bg-gradient-to-br from-gray-700/0 to-gray-900/0 group-hover:from-gray-700/80 group-hover:to-gray-900/80 transition-all duration-500 opacity-0 group-hover:opacity-100'>
                    <button
                      onClick={(e) => handlePreviewClick(item, e)}
                      className='absolute bottom-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 cursor-pointer'
                      style={{ transitionDelay: '200ms' }}
                    >
                      <Eye size={20} />
                    </button>

                    {/* Text Content - Bottom Right */}
                    <div className='absolute bottom-6 right-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100 text-right'>
                      <div
                        className={`text-xs mb-1 ${getColorClasses(
                          item.color
                        )} font-medium`}
                      >
                        {item.category}
                      </div>
                      <div className='text-lg font-medium mb-4'>
                        {item.title}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty state when no items match filter */}
          {filteredItems.length === 0 && (
            <div className='text-center py-16 animate-in fade-in duration-500'>
              <div className='text-gray-400 text-lg'>
                No projects found for this category
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4'
            onClick={closePreview}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='relative max-w-4xl max-h-[90vh] w-full'
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={closePreview}
                className='absolute -top-12 right-0 w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 hover:scale-110 transition-all duration-300 z-10'
              >
                <X size={20} />
              </button>

              {/* Image Container */}
              <div className='relative rounded-2xl overflow-hidden bg-white shadow-2xl'>
                <Image
                  width={800}
                  height={600}
                  src={selectedImage.image}
                  alt={selectedImage.alt}
                  className='w-full h-auto object-contain max-h-[80vh]'
                />

                {/* Image Info Overlay */}
                <div className='absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6'>
                  <div className='text-white'>
                    <div
                      className={`text-sm mb-2 ${getColorClasses(
                        selectedImage.color
                      )} font-medium`}
                    >
                      {selectedImage.category}
                    </div>
                    <div className='text-2xl font-bold mb-2'>
                      {selectedImage.title}
                    </div>
                    <div className='text-gray-300 text-sm'>
                      Click outside or press the X button to close
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
