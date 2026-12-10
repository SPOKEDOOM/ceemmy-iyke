import Site from './site';import {readContent} from '../lib/content';
export const dynamic='force-dynamic';
export default async function Page(){try{return <Site initial={await readContent()}/>}catch{return <main className="error"><h1>We’ll be right back.</h1><p>The portfolio is temporarily unavailable. Please refresh in a moment.</p></main>}}
