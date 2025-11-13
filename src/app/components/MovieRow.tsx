import Image from 'next/image';
type MovieRowProps = {
    sectionTitle: string;
}
type MovieCardProps = {
    index: number;
}
const MovieCard = ({index}: MovieCardProps) => {
    return (
        <div className='md:h-40 md:min-w-[300px] group h-28 min-w-[200px] lg:h-52 lg:min-w-[400px] relative transition duration-200 ease-in-out transform bg-gradient-to-t from-transparent to-black  hover:scale-110 hover:z-50'>
            <Image src={`/the-witcher.jpeg`} alt='The Witcher' className='rounded' fill={true} />
        </div>
    );
}
const MovieRow = ({sectionTitle}: MovieRowProps) => {
    return (
      <div className='flex-col space-y-4'>
      <div className='flex'>
          <h2 className='-ml-2 inline-flex items-center text-2xl font-bold'>{sectionTitle}</h2>
      </div>
      <div className='-ml-8 flex space-x-4 overflow-x-scroll scrollbar-hide p-6'>
      
          {[1,2,3,4,5,6, 7].map((index) => (
              <MovieCard key={index} index={index} />
          ))}
      </div>
    </div>
    );
  }
export { MovieRow };