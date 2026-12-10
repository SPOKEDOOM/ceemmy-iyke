import {z} from 'zod';
export const serviceDefaults=[
{id:'design',title:'Brand & design',label:'Identity',desc:'Identities, campaign artwork and graphics that make your business recognisable.',detail:'Logo design · Brand stationery · Campaign artwork'},
{id:'print',title:'Commercial print',label:'Print',desc:'Business cards, flyers, brochures, stationery and publications.',detail:'Business cards · Flyers · Brochures · Publications'},
{id:'large-format',title:'Large format',label:'Scale',desc:'Banners, signage and displays with room to make an impression.',detail:'Banners · Signage · Exhibition displays'},
{id:'finishing',title:'Finishing',label:'Detail',desc:'Binding, lamination and the details that bring every piece together.',detail:'Binding · Lamination · Print finishing'}];
export const mediaSchema=z.object({url:z.string().regex(/^\/media\/[a-zA-Z0-9.-]+$/),type:z.enum(['image','video']),title:z.string().max(200)});
const id=z.string().min(1).max(80).regex(/^[a-zA-Z0-9_-]+$/);
export const aboutDefaults={years:19,awardCount:3,heading:'A shared vision.\nA lasting impression.',story:'Founded by Mr. and Mrs. Emmy Iyke, CEEMMY IYKE VENTURES brings 19 years of experience to design, printing and branding. Built by a Nigerian couple, our business brings a personal sense of care to the work we put into the world.',promise:'We believe every business deserves to be seen clearly. From a first idea to a finished piece, our focus is on thoughtful design, careful production and an impression that feels like you.',founderIntro:'Partners in life. Partners in the craft. Meet the couple behind CEEMMY IYKE VENTURES.',founders:[{name:'Mr. Emmy Iyke',role:'Co-founder',image:'',bio:''},{name:'Mrs. Emmy Iyke',role:'Co-founder',image:'',bio:''}],awards:[{title:'',year:'',organization:''},{title:'',year:'',organization:''},{title:'',year:'',organization:''}]};
const aboutSchema=z.object({years:z.number().int().min(1).max(200),awardCount:z.number().int().min(0).max(999),heading:z.string().min(1).max(150),story:z.string().max(1500),promise:z.string().max(1000),founderIntro:z.string().max(500),founders:z.array(z.object({name:z.string().min(1).max(120),role:z.string().max(120),image:z.union([z.literal(''),z.string().regex(/^\/media\/[a-zA-Z0-9.-]+$/)]),bio:z.string().max(600)})).length(2),awards:z.array(z.object({title:z.string().max(150),year:z.string().max(20),organization:z.string().max(150)})).max(30)});
export const contentSchema=z.object({
 about:aboutSchema.default(aboutDefaults),
 headline:z.string().min(1).max(100),intro:z.string().max(400),whatsapp:z.string().max(16),instagram:z.string().max(500),tiktok:z.string().max(500),brands:z.array(z.string().min(1).max(80)).max(30),media:z.array(mediaSchema).max(100),
 brandColors:z.object({red:z.string().regex(/^#[0-9a-fA-F]{6}$/),blue:z.string().regex(/^#[0-9a-fA-F]{6}$/)}).default({red:'#ed323b',blue:'#1233b8'}),
 services:z.array(z.object({id,title:z.string().min(1).max(80),label:z.string().min(1).max(40),desc:z.string().max(500),detail:z.string().max(500)})).length(4).default(serviceDefaults),
 customers:z.array(z.object({id,name:z.string().min(1).max(120),serviceIds:z.array(id).min(1).max(4),media:z.array(mediaSchema).max(60)})).max(100).default([]),
 gallerySettings:z.object({showSwipeHint:z.boolean(),swipeText:z.string().min(1).max(100),ctaLabel:z.string().min(1).max(80)}).default({showSwipeHint:true,swipeText:'Swipe to explore customer projects',ctaLabel:'Discuss your project'}),
 location:z.object({enabled:z.boolean(),title:z.string().min(1).max(100),address:z.string().max(500),mapQuery:z.string().max(500),hours:z.string().max(300)}).default({enabled:true,title:'Visit our print room.',address:'',mapQuery:'',hours:''})
}).superRefine((c,ctx)=>{
 const ids=new Set(c.services.map(s=>s.id));
 if(ids.size!==c.services.length||new Set(c.customers.map(x=>x.id)).size!==c.customers.length)ctx.addIssue({code:'custom',message:'Duplicate service or customer IDs'});
 for(const customer of c.customers)if(customer.serviceIds.some(s=>!ids.has(s)))ctx.addIssue({code:'custom',message:'Choose a valid service for every customer'});
});
export type Media=z.infer<typeof mediaSchema>;
export type Content=z.infer<typeof contentSchema>;
export type Customer=Content['customers'][number];
export const defaults:Content={about:aboutDefaults,headline:'PRINT THAT\nMAKES AN\nIMPRESSION.',intro:'From your first idea to the final finish. Design, print and branding with presence.',whatsapp:'+2347010189638',instagram:'',tiktok:'',brands:[],media:[],brandColors:{red:'#ed323b',blue:'#1233b8'},services:serviceDefaults,customers:[],gallerySettings:{showSwipeHint:true,swipeText:'Swipe to explore customer projects',ctaLabel:'Discuss your project'},location:{enabled:true,title:'Visit our print room.',address:'by Mariere St, Lagos-Asaba Rd, Boji Boji, Agbor 321001, Delta',mapQuery:'by Mariere St, Lagos-Asaba Rd, Boji Boji, Agbor 321001, Delta',hours:'Monday - Friday: 9:00am - 6:00pm'}};
export function normalizeContent(saved:Partial<Content>):Content{return {...defaults,...saved,about:{...aboutDefaults,...saved.about},brandColors:{...defaults.brandColors,...saved.brandColors},location:{...defaults.location,...saved.location},gallerySettings:{...defaults.gallerySettings,...saved.gallerySettings}}}

// Camera/WhatsApp filenames (e.g. IMG-20261001-WA0080) make poor captions and alt text: fall back to a description.
export function altText(title:string|undefined,fallback:string){const t=(title||'').trim();return !t||/^(IMG|VID|PXL|DSC|WA|Screenshot)[-_ ]?\d|\.(jpe?g|png|webp|gif|heic|mp4|mov)$/i.test(t)?fallback:t}
