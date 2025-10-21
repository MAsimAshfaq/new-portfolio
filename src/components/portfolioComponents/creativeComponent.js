/* eslint-disable react-hooks/exhaustive-deps */
import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const CreativePortfolioHero = () => {
  const [currentText, setCurrentText] = useState('Developer');
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(9); // Start with full "Developer"

  const words = ['Developer', 'Freelancer'];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(
      () => {
        if (!isDeleting && charIndex === words[wordIndex].length) {
          // Wait 3 seconds before starting to delete
          setTimeout(() => setIsDeleting(true), 3000);
        } else if (isDeleting && charIndex === 0) {
          // Move to next word
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        } else if (isDeleting) {
          // Delete character
          setCharIndex((prev) => prev - 1);
          setCurrentText(words[wordIndex].substring(0, charIndex - 1));
        } else {
          // Add character
          setCharIndex((prev) => prev + 1);
          setCurrentText(words[wordIndex].substring(0, charIndex + 1));
        }
      },
      isDeleting ? 100 : 150
    );

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, wordIndex, words]);

  return (
    <div className='min-h-screen bg-[#ffffff] from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden mr-auto ml-auto'>
      {/* Animated background elements */}
      <div className='absolute inset-0 overflow-hidden'>
        <div
          className='absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-pulse'
          style={{
            animation: 'float1 20s ease-in-out infinite',
          }}
        />
        <div
          className='absolute bottom-20 right-10 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl animate-pulse'
          style={{
            animation: 'float2 25s ease-in-out infinite',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes float1 {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(100px, -50px);
          }
        }
        @keyframes float2 {
          0%,
          100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(-80px, 80px);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }
        @keyframes floatTag1 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes floatTag2 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes floatTag3 {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-fade-in-left {
          animation: fadeInLeft 0.8s ease-out;
        }
        .animate-fade-in-right {
          animation: fadeInRight 0.8s ease-out 0.2s both;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        .animate-blink {
          animation: blink 0.8s infinite;
        }
        .animate-float-tag-1 {
          animation: floatTag1 2s ease-in-out infinite;
        }
        .animate-float-tag-2 {
          animation: floatTag2 2.5s ease-in-out infinite 0.5s;
        }
        .animate-float-tag-3 {
          animation: floatTag3 3s ease-in-out infinite 1s;
        }
        .delay-300 {
          animation-delay: 0.3s;
        }
        .delay-500 {
          animation-delay: 0.5s;
        }
        .delay-700 {
          animation-delay: 0.7s;
        }
        .delay-900 {
          animation-delay: 0.9s;
        }
      `}</style>

      <div className='relative z-10 container mx-auto px-6 py-20'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          {/* Left Content */}
          <div className='space-y-8 animate-fade-in-left'>
            <div>
              <h1 className='text-5xl lg:text-6xl font-bold text-gray-900 leading-tight'>
                Creative{' '}
                <span className='text-blue-600 relative'>
                  {currentText}
                  <span className='inline-block w-1 h-12 bg-blue-600 ml-1 animate-blink' />
                </span>
              </h1>

              <p className='text-lg text-gray-600 mt-6 leading-relaxed max-w-lg animate-fade-in delay-300'>
                I create digital experiences that inspire and engage. With a
                passion for clean design and innovative solutions, I transform
                ideas into beautiful, functional realities.
              </p>
            </div>

            {/* Stats */}
            <div className='grid grid-cols-3 gap-8 animate-fade-in-up delay-500'>
              <div className='text-center'>
                <div className='text-3xl font-bold text-blue-600 mb-2'>150</div>
                <div className='text-sm text-gray-500'>Projects Completed</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-blue-600 mb-2'>5</div>
                <div className='text-sm text-gray-500'>Years Experience</div>
              </div>
              <div className='text-center'>
                <div className='text-3xl font-bold text-blue-600 mb-2'>98</div>
                <div className='text-sm text-gray-500'>Happy Clients</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className='flex flex-wrap gap-4 animate-fade-in-up delay-700'>
              <button className='bg-blue-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 hover:-translate-y-0.5'>
                View My Work
              </button>
              <button className='border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold hover:border-blue-600 hover:text-blue-600 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5'>
                Get In Touch
              </button>
            </div>

            {/* Social Links */}
            <div className='flex gap-6 animate-fade-in delay-900'>
              {[
                { icon: '🐦', href: '#', label: 'Twitter' },
                { icon: '💼', href: '#', label: 'LinkedIn' },
                { icon: '🐙', href: '#', label: 'GitHub' },
                { icon: '📷', href: '#', label: 'Instagram' },
              ].map(({ icon, href, label }, index) => (
                <a
                  key={index}
                  href={href}
                  title={label}
                  className='w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:text-blue-600 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 text-lg'
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Card */}
          <div className='relative animate-fade-in-right'>
            <div className='relative max-w-md mx-auto'>
              {/* Blue gradient background */}
              <div
                className='absolute rounded-[20px] z-[1]'
                style={{
                  top: '20px',
                  left: '20px',
                  right: '-20px',
                  bottom: '-20px',
                  background:
                    'linear-gradient(45deg, #3b82f6, rgba(59, 130, 246, 0.7))',
                }}
              />

              {/* Main Profile Image */}
              <div
                className='relative z-[2] rounded-[20px] overflow-hidden hover:-translate-y-2.5 transition-transform duration-300'
                style={{
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
                }}
              >
                <div className='aspect-[4/5] bg-gray-200'>
                  <img
                    src='profile.jpeg'
                    alt='Profile'
                    className='w-full h-full object-cover'
                  />
                  {/* <Image
                    src='/profile.jpeg' // Path to your image (local or remote)
                    alt='Description of the image' // Required for accessibility
                    width={500} // Required for local images and remote images without 'fill'
                    height={700} // Required for local images and remote images without 'fill'
                  /> */}
                </div>
              </div>

              {/* Floating Tags with continuous animation */}
              <div className='absolute top-10 -translate-y-1/2 -translate-x-6 bg-white rounded-2xl px-4 py-3 shadow-lg border border-blue-100 z-20 animate-float-tag-1'>
                <div className='flex items-center gap-1 text-blue-600'>
                  <span className='text-lg'>🎨</span>
                  <span className='text-sm font-semibold'>UI/UX Design</span>
                </div>
              </div>

              <div className='absolute top-80 right-[-74px] bg-white rounded-2xl px-4 py-3 shadow-lg border border-indigo-100 z-20 animate-float-tag-2'>
                <div className='flex items-center gap-1 text-indigo-600'>
                  <span className='text-lg'>💻</span>
                  <span className='text-sm font-semibold'>Development</span>
                </div>
              </div>

              <div className='absolute top-120 left-0 transform -translate-y-1/2 -translate-x-6 bg-white rounded-2xl px-4 py-3 shadow-lg border border-green-100 z-20 animate-float-tag-3'>
                <div className='flex items-center gap-1 text-green-600'>
                  <span className='text-lg'>⚡</span>
                  <span className='text-sm font-semibold'>Creative Ideas</span>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className='absolute -top-8 -left-8 w-16 h-16 bg-blue-200 rounded-full blur-xl animate-pulse' />
              <div className='absolute -bottom-8 -right-8 w-20 h-20 bg-indigo-200 rounded-full blur-xl animate-pulse' />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreativePortfolioHero;
