'use client';
import Header from './components/Header';
import { MovieRow } from './components/MovieRow';
import { Banner } from './components/Banner';


export default function Home() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'The Witcher',
        text: 'The Witcher is a great show',
        url: 'https://www.thewitcher.com',
      });
    }else{
      alert('Your browser does not support sharing');
    }
  }
  return (
   <div className='relative h-screen lg:h-[140vh]  overflow-hidden'>
    <Header />
    <Banner />
     <main className='relative pb-24 pl-4 lg:pl-16  '>
       <MovieRow sectionTitle='Featured' />
       <MovieRow sectionTitle='Featured' />
       <MovieRow sectionTitle='Featured' />
     </main>
   </div>
  );
}

