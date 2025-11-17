'use client';
import { UserProfile } from './UserProfile';
import { NavLinks } from './NavLinks';
import { Logo } from './Logo';
import { useScroll } from '../hooks/useScroll';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useRouter, useSearchParams }  from 'next/navigation';
import { useState } from 'react';

export default function Header() {

  const isScrolled = useScroll();
  const params = useSearchParams();
  const initialSearch = params.get('title') || '';
  const [search, setSearch] = useState(initialSearch);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newParams = new URLSearchParams(params.toString());
    newParams.set('title', search);
    router.push(`/search?${newParams.toString()}`);
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  }
  return (
    <header className={`${isScrolled ? 'bg-black/90' : ''} fixed top-0 z-50 flex w-full items-center justify-between transition-all px-4 py-4 lg:px-10 lg:py-6`}>
        <div className="flex items-center space-x-2 md:space-x-8 ">
            <Logo />
            <NavLinks />
       </div>
       <div className="flex items-center space-x-2 md:space-x-8 ">
        <form className="flex items-center space-x-2 " onSubmit={handleSearch}>
          <button type="submit"><MagnifyingGlassIcon className="w-6 h-6" /></button>
          <input value={search} onChange={handleChange} type="search" placeholder="Search" className="bg-transparent outline-none text-white placeholder-white"  />
        </form>
       <UserProfile />
       </div>
    </header>
  );
}