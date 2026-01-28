import React from 'react';
import { FiArrowRight, FiCheck } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center md:py-24 lg:py-32">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600 ring-1 ring-inset ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-400 dark:ring-blue-500/30">
          <span>🚀 Version 2.0 is live</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
          Building the future, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">one pixel at a time</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          We help startups and enterprises build high-performance web applications with modern technologies and stunning design.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="/contact"
            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 hover:shadow-blue-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Get started
          </a>
          <a href="/about" className="group text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100">
            Learn more <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </div>
      
      {/* Feature Section/Image Placeholder */}
      <div className="mt-16 w-full max-w-5xl rounded-2xl bg-zinc-900/5 p-4 ring-1 ring-zinc-900/10 dark:bg-zinc-100/5 dark:ring-zinc-100/10 md:p-8">
         <div className="aspect-video w-full rounded-xl bg-gradient-to-tr from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 shadow-inner flex items-center justify-center text-zinc-400">
             <span className="animate-pulse">Dashboard Preview UI</span>
         </div>
      </div>
    </div>
  );
};

export default Home;
