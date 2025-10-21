'use client';

import { Button } from '@/components/ui/button';
import './globals.css';
import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import CreativePortfolioHero from '@/components/portfolioComponents/creativeComponent';
import Portfolio from '@/components/portfolioComponents/portfolio';

export default function Home() {
  return (
    <div className='mr-auto ml-auto'>
      <CreativePortfolioHero />
      <Portfolio />
    </div>
  );
}
