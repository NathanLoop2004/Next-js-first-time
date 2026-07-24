import React from 'react'
import Link from 'next/link'
import { HomeIcon } from '@primer/octicons-react'
import { ActiveLink } from '@/app/(general)/active-link/ActiveLink'

export const Navbar = () => {
  const navItems: Array<{ path: string; label: string }> = [
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
    { path: '/pricing', label: 'Pricing' },
  ]



  return (
    <nav className="flex bg-[#012bb696] bg-opacity-30 p-2 m-2 rounded">
       <Link href="/" className="flex items-center text-white">
       <HomeIcon size={16}/>
         <span className="mt-1 ml-2">Home</span>
       </Link>
       

     <div className="flex flex-1"></div>
       {
        navItems.map(navItem => (
       <ActiveLink key={navItem.path} path={navItem.path} text={navItem.label} />
        ))
       }
    </nav>
  )
}
