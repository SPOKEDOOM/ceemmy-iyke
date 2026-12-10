'use client';
import {useEffect,useState} from 'react';
import {Sun,Moon} from 'lucide-react';
const key='ceemmy-theme';
export default function ThemeToggle(){
 const [theme,setTheme]=useState('dark');
 useEffect(()=>{setTheme(document.documentElement.dataset.theme||'dark');const sync=(e:StorageEvent)=>{if(e.key===key){const next=e.newValue==='light'?'light':'dark';document.documentElement.dataset.theme=next;setTheme(next)}};window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync)},[]);
 function toggle(){const next=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;setTheme(next);try{localStorage.setItem(key,next)}catch{}}
 return <button className="theme-toggle" type="button" aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Switch to light mode':'Switch to dark mode'} onClick={toggle}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}<span>{theme==='dark'?'Light':'Dark'}</span></button>
}
