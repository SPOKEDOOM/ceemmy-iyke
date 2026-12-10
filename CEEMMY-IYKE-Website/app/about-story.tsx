import {Award,Plus} from 'lucide-react';
import type {Content} from '../lib/site-content';
export default function AboutStory({about:a}:{about:Content['about']}){
 const awards=a.awards.filter(x=>x.title);
 return <section id="about" className="about-story about-compact section">
  <div className="compact-story reveal"><span className="eyebrow">ABOUT US / ROOTED IN NIGERIA</span><h2>{a.heading.split('\n').map((line,i)=><span key={i}>{i===1?<em>{line}</em>:line}</span>)}</h2><p className="compact-intro">{a.story}</p>
   <div className="compact-milestones"><div><strong>{a.years}</strong><span>Years in business</span></div><div><Award aria-hidden="true" size={24}/><strong>{a.awardCount}</strong><span>Awards won</span></div></div>
   <details className="story-more"><summary>More about our story <Plus aria-hidden="true" size={18}/></summary><div><p>{a.promise}</p>{awards.length>0&&<ul>{awards.map((x,i)=><li key={i}>{x.title}<span>{[x.organization,x.year].filter(Boolean).join(' · ')}</span></li>)}</ul>}</div></details>
  </div>
  <div className="compact-founders reveal"><div className="founder-grid">{a.founders.map((f,i)=><article className={'founder-card founder-'+i} key={i}>{f.image?<div className="founder-portrait"><img src={f.image} alt={f.name+', '+f.role} loading="lazy"/></div>:<div className="founder-type"><span aria-hidden="true">{f.name.split(' ').map((word,j)=><span className="founder-name-line" key={j}>{word}</span>)}<span className="founder-dot">.</span></span><span className="eyebrow">CEEMMY IYKE VENTURES / {String(i+1).padStart(2,'0')}</span></div>}<div className="founder-caption"><span className="eyebrow">{f.role}</span><h3>{f.name}</h3>{f.bio&&<details className="founder-bio"><summary>Read bio</summary><p>{f.bio}</p></details>}</div></article>)}</div><p className="compact-founders-intro">{a.founderIntro}</p></div>
 </section>
}
