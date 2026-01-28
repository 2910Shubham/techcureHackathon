import React from 'react';
import { FiUsers, FiTarget, FiZap } from 'react-icons/fi';

const About = () => {
  const stats = [
    { label: 'Founded', value: '2023' },
    { label: 'Employees', value: '50+' },
    { label: 'Users', value: '100k' },
    { label: 'Countries', value: '12' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-24 lg:px-8">
      <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2 lg:items-start">
        <div className="lg:pr-4">
          <div className="lg:max-w-lg">
            <h2 className="text-base font-semibold leading-7 text-blue-600 dark:text-blue-400">About Us</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              We’re a passionate group of people working from around the world.
            </p>
            <p className="mt-6 text-xl leading-8 text-zinc-600 dark:text-zinc-400">
              Our mission is to simplify the web for everyone. We believe in clean code, accessible design, and lightning-fast experiences.
            </p>
            <div className="mt-8 space-y-8 text-zinc-600 dark:text-zinc-300">
              <div className="flex gap-x-3">
                <FiTarget className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-white">Mission-Driven.</strong> We build software that solves real problems.
                </span>
              </div>
              <div className="flex gap-x-3">
                 <FiUsers className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-white">People First.</strong> We value our team and our users above all else.
                </span>
              </div>
              <div className="flex gap-x-3">
                 <FiZap className="mt-1 h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-white">Performance.</strong> Speed is a feature we never compromise on.
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8 sm:gap-10">
           <div className="aspect-[4/3] w-full rounded-2xl bg-zinc-100 object-cover shadow-xl dark:bg-zinc-800"></div>
        </div>
      </div>
          
        <div className="mt-16 grid grid-cols-2 gap-8 text-center sm:grid-cols-4">
            {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-y-1">
                    <dt className="text-sm font-medium leading-6 text-zinc-600 dark:text-zinc-400">{stat.label}</dt>
                    <dd className="order-first text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">{stat.value}</dd>
                </div>
            ))}
        </div>
    </div>
  );
};

export default About;
