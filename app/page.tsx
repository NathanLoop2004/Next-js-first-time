import Link from 'next/link'

export default function Home() {
  return (
   <div className='flex flex-col items-center p-24'>
    <span className='text-2xl font-bold'>Hola mundo 2
     {new Date().getTime()}
    </span>
    <Link href="/about">About Page</Link>
    </div>
  );
}
