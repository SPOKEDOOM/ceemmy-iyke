import {env} from 'cloudflare:workers';
import {defaults,normalizeContent} from './site-content';
function database(){if(!env.DB)throw Error('Storage unavailable');return env.DB;}
export async function readContent(){const row=await database().prepare('SELECT value FROM content WHERE id = ?').bind('site').first<{value:string}>();return row?normalizeContent(JSON.parse(row.value)):defaults;}
export async function saveContent(value:unknown){await database().prepare('INSERT INTO content (id,value) VALUES (?,?) ON CONFLICT(id) DO UPDATE SET value=excluded.value').bind('site',JSON.stringify(value)).run();}
export function owner(req:Request){return req.headers.get('oai-authenticated-user-email')?.toLowerCase()==='ayovink@gmail.com' && !!req.headers.get('oai-authenticated-user-id');}
export function sameOrigin(req:Request){return req.headers.get('origin')===new URL(req.url).origin;}
