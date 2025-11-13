'use client'
import Image from 'next/image';
import Header from './components/Header';
export default function Home() {

   const handleShare = async () => {
    try {
      // await sharePdf(examId, examName)
      const data = {
        url: "https://int-vuemotion.bp.org.br/Portal/viewer.aspx?hide_sides=all&hide_top=all&embedded=true&details_bar=false&usertoken=0iRzDObfhZ5%2fQ%2bnhu0%2foyPYH6obBY%2bZbRgMZmtxeLNP%2bIf%2fjwmwTAiguR55d3H7Lnqt8fWzG%2fXqWyJfD44kDKMoRDX0Of%2fYGNxlri3MRUYWBIIwdfK2SOvGDU%2bSNd8jtCqKdqXgCfivrXmRlfVLtSaxJaqIWUFQlwf9WxIlPzRFhFdTHRy4m8QcuECAkGn41",
        title: "Teste de compartilhamento",
        text: "Estou apenas testando o compartilhamento",
      }
      if (navigator.share && navigator.canShare(data)) {
        await navigator
          .share({
            url: "https://int-vuemotion.bp.org.br/Portal/viewer.aspx?hide_sides=all&hide_top=all&embedded=true&details_bar=false&usertoken=0iRzDObfhZ5%2fQ%2bnhu0%2foyPYH6obBY%2bZbRgMZmtxeLNP%2bIf%2fjwmwTAiguR55d3H7Lnqt8fWzG%2fXqWyJfD44kDKMoRDX0Of%2fYGNxlri3MRUYWBIIwdfK2SOvGDU%2bSNd8jtCqKdqXgCfivrXmRlfVLtSaxJaqIWUFQlwf9WxIlPzRFhFdTHRy4m8QcuECAkGn41",
            title: "Teste de compartilhamento",
            text: "Estou apenas testando o compartilhamento",
          })
          .then((data) => {
            console.log("Sucesso ao compartilhar!", data)
          })
          .catch((error) => console.error(`Erro ao compartilhar!`, error))
        return
      } else {
        alert(`NAO TEM`)
      }
    } catch (error) {
      console.error("Erro ao compartilhar PDF:", error)
      // Fallback: copiar link para a área de transferência
    }
  }

  return (
   <div className='relative h-screen lg:h-[140vh]  overflow-hidden'>
    <Header />
     <main className='relative pb-24 pl-4 lg:pl-16  '>
      <div className='flex flex-col space-y-2 py-16 md:space-y-4 lg:h-[65vh] lg:justify-end lg:pb-12'>
          <div className='absolute flex flex-col left-0 top-0 -z-10 h-[95vh] w-screen bg-black'></div>

    <div className='absolute left-0 top-0 -z-10 flex h-[40vh] w-screen flex-col lg:h-[95vh]'>
      <Image src='/the-witcher.jpeg' alt='The Witcher' fill={true} className='h-[65vh] object-cover object-top opacity-60 lg:h-[95vh]'  />
    </div>

          <h1 className='text-2xl font-bold md:text-4xl lg:text-7xl'>The Witcher.</h1>
          <p className='text-shadow-md max-w-xs text-xs md:max-w-lg md:text-lg lg:max-w-2xl'>Geralt of Rivia, a monster hunter tasked with finding a child of prophecy in a war-torn world.</p>
      </div>

    <div className='flex space-x-3'>
      <button onClick={handleShare}  className='md:text-xl flex cursor-pointer items-center gap-x-2 rounded bg-white text-black px-5 py-1.5 text-sm font-semibold transition hover:opacity-75 md:px-8 md:py-2.5'>Play</button>
      <button className='md:text-xl flex cursor-pointer items-center gap-x-2 rounded bg-gray-600 text-white px-5 py-1.5 text-sm font-semibold transition hover:opacity-75 md:px-8 md:py-2.5'>More Info</button>
    </div>
     </main>
   </div>
  );
}
