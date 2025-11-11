import Image from 'next/image';
const Logo = () => {
    return (
            <Image 
            src="/logo.png" 
            alt="Logo" 
            className='cursor-pointer' 
            width={100} 
            height={100} 
            />
    );
}
export { Logo };