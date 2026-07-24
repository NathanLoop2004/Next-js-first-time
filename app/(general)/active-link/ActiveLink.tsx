'use client';

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import style from './ActiveLink.module.css'

interface Props {
    path: string;
    text: string;
}

export const ActiveLink = ({ path, text }: Props) => {

   const pathname = usePathname();
   console.log('pathname', pathname)
   

  return (
          <Link 
          className={`${style.Link} ${pathname === path ? style['active-link'] : ''}` }
          href={path}>
            {text}
          </Link>
  )
}
