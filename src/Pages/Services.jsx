import React from 'react';
import { FiCode, FiSmartphone, FiDatabase, FiCloud, FiLayout, FiShield } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web applications built with React, Next.js, and Node.js.',
      icon: FiCode,
    },
    {
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile solutions for iOS and Android.',
      icon: FiSmartphone,
    },
    {
      title: 'UI/UX Design',
      description: 'Beautiful, user-centric designs that drive engagement and retention.',
      icon: FiLayout,
    },
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud architecture using AWS, Azure, or Google Cloud.',
      icon: FiCloud,
    },
      {
      title: 'Database Design',
      description: 'Optimized data structures for performance and reliability.',
      icon: FiDatabase,
    },
    {
      title: 'Cybersecurity',
      description: 'Protecting your digital assets with advanced security measures.',
      icon: FiShield,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-base font-semibold leading-7 text-blue-600 dark:text-blue-400">Services</h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          Everything you need to build your product
        </p>
        <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          We offer a comprehensive suite of digital services to help you navigate the modern technology landscape.
        </p>
      </div>
      <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="flex flex-col rounded-2xl bg-white p-8 ring-1 ring-zinc-200 transition-all hover:shadow-xl dark:bg-zinc-900 dark:ring-zinc-800">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-white">
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-blue-600 text-white">
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                {service.title}
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600 dark:text-zinc-400">
                <p className="flex-auto">{service.description}</p>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Services;
