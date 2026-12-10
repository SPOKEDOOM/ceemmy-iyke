import {requireChatGPTUser} from '../chatgpt-auth';import Editor from './editor';
export const dynamic='force-dynamic';
export default async function Admin(){const user=await requireChatGPTUser('/admin');if(user.email.toLowerCase()!=='ayovink@gmail.com')return <main className="error"><h1>Owner access only</h1><a href="/">Return to website</a></main>;return <Editor/>}
