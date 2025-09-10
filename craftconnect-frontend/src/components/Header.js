// components/Header.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ variant = 'default' }) => {
  const location = useLocation();

  const getHeaderClass = () => {
    switch (variant) {
      case 'insights':
        return 'border-b border-solid border-b-[#f4f2f0] bg-white/80 backdrop-blur-sm sticky top-0 z-50';
      case 'steps':
        return 'border-b border-solid border-[var(--border-color)] shadow-sm';
      default:
        return 'border-b border-solid border-[var(--border-color)]';
    }
  };

  return (
    <header className={`flex items-center justify-between whitespace-nowrap px-4 sm:px-10 py-3 ${getHeaderClass()}`}>
      <div className="flex items-center gap-4 text-[var(--text-primary)]">
        <div className="size-6 sm:size-8 text-[var(--primary-color)]">
          <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z" fill="currentColor"></path>
          </svg>
        </div>
        <h1 className="text-[var(--text-primary)] text-lg sm:text-xl font-bold leading-tight tracking-[-0.015em]">
          CraftConnect
        </h1>
      </div>

      {/* Navigation - Hidden on mobile, shown on desktop */}
      <nav className="hidden md:flex items-center gap-6 lg:gap-8">
        <Link 
          to="/" 
          className={`text-sm font-medium leading-normal transition-colors ${
            location.pathname === '/' 
              ? 'text-[var(--primary-color)]' 
              : 'text-[var(--text-secondary)] hover:text-[var(--primary-color)]'
          }`}
        >
          Home
        </Link>
        <Link 
          to="/insights" 
          className={`text-sm font-medium leading-normal transition-colors ${
            location.pathname === '/insights' 
              ? 'text-[var(--primary-color)]' 
              : 'text-[var(--text-secondary)] hover:text-[var(--primary-color)]'
          }`}
        >
          Marketplace
        </Link>
        <a className="text-sm font-medium leading-normal text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors" href="#">
          Resources
        </a>
        <a className="text-sm font-medium leading-normal text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-colors" href="#">
          Community
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--secondary-color)]/50 text-[var(--text-primary)] hover:bg-[var(--secondary-color)] transition-colors">
          <span className="material-symbols-outlined text-xl">notifications</span>
        </button>
        <div 
          className="h-10 w-10 rounded-full bg-cover bg-center" 
          style={{
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBQdwZl13USOU3mQbsUqx0CnUHPW0DT6OYFpvSUF7r7jYBa9G29-eC5YJOMPRnfN2akB8bXZOKDUuUGI2MyMXg88PDfAwPFZ515KuBwA26MMfil-vgorn8O4w4ujeBRsJF85w5EeMFX1JfAywESSkI3UbGwAztO0EJYKWe7tTd3Dt6PlHeIJKhZoESNs79xBgeOZ6E-qIKkVoCsmO9EauGNhBqvupmI3vub9kNL8fQ3h_lS-R7cn8l8Sr9Td7YSKogNslT2x5glrZk")'
          }}
        />
      </div>
    </header>
  );
};

export default Header;
