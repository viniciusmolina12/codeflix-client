'use client';
import { useState, useEffect } from 'react';

export default function Header() {

    const [isScrolled, setIsScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  return (
    <header className={`${isScrolled ? 'bg-black/90' : ''} fixed top-0 z-50 flex w-full items-center justify-between transition-all px-4 py-4 lg:px-10 lg:py-6`}>
        <div className="flex items-center space-x-2 md:space-x-8 ">
            <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1200px-Netflix_2015_logo.svg.png"
            alt="Logo"
            className='h-6 w-auto' />
            <ul className="hidden md:space-x-4 md:flex">
                <li>Home</li>
                <li>TV Shows</li>
                <li>Movies</li>
                <li>New & Popular</li>
                <li>My List</li>
            </ul>
       </div>

       <div className="flex items-center space-x-4  ">
        <p className="hidden cursor-not-allowed lg:inline">Kids</p>
        <img className='cursor-pointer rounded' src='https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png' alt='avatar' width={30} height={30} />
       </div>
    </header>
  );
}