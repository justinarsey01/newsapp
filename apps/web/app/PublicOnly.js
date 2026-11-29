'use client';
import {usePathname} from 'next/navigation';
export default function PublicOnly({children}){const p=usePathname()||'';return p.startsWith('/admin')?null:children}