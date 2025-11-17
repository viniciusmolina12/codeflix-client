import Image from 'next/image';
import PlayIcon from '@heroicons/react/24/solid/PlayIcon';
import InformationCircleIcon from '@heroicons/react/24/outline/InformationCircleIcon';
import { Movie } from '../types/Movie';
import Link from 'next/link';


type BannerProps = {
    movie: Movie;
}

const Banner = ({ movie }: BannerProps) => {
    return (
        <div className='mb-10 ml-15'>
            <div className='flex flex-col space-y-2 py-16 md:space-y-4 lg:h-[65vh] lg:justify-end lg:pb-12'>
              <div className='absolute flex flex-col left-0 top-0 -z-10 h-[95vh] w-screen'></div>
    

              <div className='absolute left-0 top-0 -z-10 flex h-[40vh] w-screen flex-col lg:h-[95vh]'>
                <video src={movie.videoFileURL} poster={movie.bannerFileURL} autoPlay muted loop className='z-20 hidden h-full w-full object-cover opacity-50 transition duration-1000 ease-in-out lg:block '  />
                <Image src={movie.bannerFileURL} alt={movie.title} fill={true} className='h-[65vh] object-cover object-top opacity-60 lg:hidden'  />
                <div className='absolute inset-0 bg-gradient-to-t from-[#141414] via-black/5 to-transparent'></div>
              </div>
    
              <h1 className='text-2xl font-bold md:text-4xl lg:text-7xl'>{movie.title}</h1>
              <p className='text-shadow-md max-w-xs text-xs md:max-w-lg md:text-lg lg:max-w-2xl'>{movie.description}</p>
             </div>
    
            <div className='flex space-x-3'>
            <button className='md:text-xl flex cursor-pointer items-center gap-x-2 rounded bg-white text-black px-5 py-1.5 text-sm font-semibold transition hover:opacity-75 md:px-8 md:py-2.5'> 
              <PlayIcon className='h-6' /> 
              <Link href={`/watch/${movie.id}`}>Play</Link>
              </button>
            <button className='md:text-xl flex cursor-pointer items-center gap-x-2 rounded bg-gray-600 text-white px-5 py-1.5 text-sm font-semibold transition hover:opacity-75 md:px-8 md:py-2.5'> <InformationCircleIcon className='h-6' /> More Info</button>
            </div>
        </div>
      );
}
export { Banner };