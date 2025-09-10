// pages/ActionSteps.js
import React from 'react';
import Header from '../components/Header';

const ActionSteps = () => {
  const actionSteps = [
    {
      title: "Optimize Your Product Listings",
      description: "Enhance your product descriptions with detailed information about materials, techniques, and the story behind each piece. Use high-quality images to showcase your craftsmanship.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCknXcI29r4ouWklOye25J7oGeGx9lU2WJLNyBMmPF8AolWsvclGv3G53jXHq3WTOm-opdkcWNnSl6WTOvvSRRiTlzHpJtqpiLitYqyOqokUjLiVFz6O496IvNcSw-iWCzjv18Ha2d-ZwZ8RGJJfOSZuLKE0_8G0LdzpZbeJ5C8TtF7J6v6Nf5lFXXwWkOfopHAX_yPcvQXaWN7tJY0HgsaTVkKKeJA1KIiDoGC3E889ReJQu8ajqkvhi1IGc58bAUYlPRHe2xYLzk"
    },
    {
      title: "Engage with Your Audience",
      description: "Actively respond to customer inquiries and feedback. Share updates about your work and process on the platform's community forums to build a loyal following.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1QnabZfyDlT51jYxGmPOKfZKUV04SaXeOXGKDIWgRW1F9IpFF19g2y-tGw6AsgC_JKtfkJHLAl4qjLls1poQ56Q_2Q20lAFgDXkldmoh_2Q3ZKN4Z5PdOMgIxnSxbIay6Gj5msv6Id_QgjifbhZmCunzg9iDpSWU1Sk8A52-Hu68EIj4vAtIjpgPImAUL8YMETGRcLm_xtOrO2vgGH-BxS48P6dF62o4zPNwyDcSEThWthNeNW9CxaeXiAGpMzUPARycRleAFTm4"
    },
    {
      title: "Promote Your Craft",
      description: "Utilize the platform's promotional tools to highlight your products and reach new customers. Consider participating in virtual craft fairs and workshops to increase visibility.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFHSuharyNqSe0SSB2XxrbIzpSs336uWMw9-BZp_nVzm9hcI02XIUPKdUlP-o4K9gTWy1U2jnYOx87Ymzd-jWKttSZhQjSHeKO5E-62ZQBqLlxWofU7k1Q5SVkjsOlwBUK0EJHKJMjgocgXEQv5HG5ykAVcHx-hx3V04j0NfVqalP71-IN-EEoxzeShhqf7RInMAjv4CeqSeefJhDmoWQy-6jMw29vDlB2Lj96o_b21k0zNNRr62xtetWFvdNK49HlUqFH1NO0xEo"
    },
    {
      title: "Expand Your Network",
      description: "Connect with other artisans and industry professionals on the platform. Collaborate on projects or cross-promote each other's work to expand your reach.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOd6SxF6YFh6eeJmaKpN08PnDjxD1Tcx2VyWq6_Gp9NQEKUcNuTHHHhp4mUCELLLdb11_7icE4h3sjwMHVA53inXXCNgAw_3qcasP2---NN_MwWzgyZm7lIB8CcR8cTmzXy7_G_zTnKT7f-p1Vsp5ikwsbsgJ-DxsqHLMWUHk35yPQ3Opdd7q0nGsS-ubExUdN95WTOG407P45TJHT0Onw_-lK4AS4Qr2Ajn9H0QGjENUjt1Q-gM_zYrmkJ94VCtkh0uZmvLi6s0s"
    }
  ];

  return (
    <div className="relative flex size-full min-h-screen flex-col group/design-root overflow-x-hidden text-[var(--text-primary)]">
      <div className="layout-container flex h-full grow flex-col">
        <Header variant="steps" />
        
        <main className="flex-1 px-4 sm:px-10 lg:px-20 xl:px-40 py-12">
          <div className="layout-content-container mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <h1 className="relative inline-block text-3xl sm:text-4xl font-bold tracking-tight indian-accent mb-2">
                Actionable Steps for Improvement
              </h1>
              <p className="text-[var(--text-secondary)] text-base px-4">
                Follow these steps to enhance your marketplace presence and reach a wider audience.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
              {actionSteps.map((step, index) => (
                <div key={index} className="group flex flex-col gap-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold">{step.title}</h3>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        {step.description}
                      </p>
                    </div>
                    <span className="material-symbols-outlined ml-4 text-3xl text-[var(--brand-color)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      arrow_forward
                    </span>
                  </div>
                  
                  <div className="w-full overflow-hidden rounded-lg aspect-video">
                    <img 
                      alt={step.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      src={step.image}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ActionSteps;
