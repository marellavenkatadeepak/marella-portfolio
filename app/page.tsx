'use client'
import {useState,useEffect,useRef} from 'react'
import {motion,MotionConfig} from 'motion/react'
import {ArrowUpRight,ArrowDown,Sun,Moon,Download,X,ArrowRight,GitMerge,MapPin} from 'lucide-react'
import {projects,github,Study} from './projects'

const base=process.env.NEXT_PUBLIC_BASE_PATH || ''
const linkedIn=process.env.NEXT_PUBLIC_LINKEDIN
const hasResume=process.env.NEXT_PUBLIC_HAS_RESUME==='true'
const hasImages=process.env.NEXT_PUBLIC_HAS_IMAGES==='true'
const resume=base+'/resume.pdf'

function Diagram({project}:{project:Study}){
 const [active,select]=useState(0)
 return <div className="diagram">
 <div className="flex justify-between mono"><span>System explorer</span><span>{project.name}</span></div>
 <svg viewBox="0 0 460 338" aria-label="Select a numbered layer to explore its role">
 <defs><pattern id="dot" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="currentColor" opacity=".28"/></pattern></defs>
 <rect width="460" height="338" fill="url(#dot)"/>
 {[0,1,2,3].map(j=><path key={j} d={'M'+[24,170,318,170][j]+' '+[79,14,79,144][j]+'v153'} stroke="currentColor" opacity=".55" strokeDasharray="3 5"/>)}
 {[3,2,1,0].map(i=><g key={i} transform={'translate(0 '+i*51+')'} tabIndex={0} role="button" aria-label={project.flow[i][0]} aria-pressed={active===i} onClick={()=>select(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}}}>
 <motion.g animate={{y:active===i?-7:0}} stroke="var(--accent)" strokeLinejoin="round">
 <path fill={active===i?'var(--accent)':'var(--shade)'} d="M24 79l146 65 148-65v11l-148 65L24 90z"/>
 <path d="M24 79l146 65 148-65-148-65z" fill={active===i?'var(--lime)':'var(--bg)'} fillOpacity=".94"/>
 <path fill="none" opacity=".72" d="M52 79l118 52 119-52-119-52zM170 155v-11"/>
 {Array.from({length:7},(_,k)=><path key={k} d={'M'+(110+k*10)+' '+(79+k*4.5)+'l58-26 9 4-58 26z'} fill="var(--accent)" opacity={active===i?1:.34}/>)}
 <path d="M318 79h21l8-8h109" fill="none"/><circle cx="318" cy="79" r="3" fill="var(--accent)"/>
 <text x="348" y="63" fill="var(--ink)" fontSize="13" stroke="none">{'0'+(i+1)+' '+project.flow[i][0]}</text>
 </motion.g></g>)}
 </svg>
 <div className="flex items-start gap-4"><span className="mono">0{active+1}/04</span><p aria-live="polite">{project.flow[active][1]}</p></div>
 </div>
}
export default function Home(){
 const [night,toggle]=useState(false)
 const ref=useRef<HTMLDialogElement>(null)
 const [study,open]=useState<Study>(projects[0])
 useEffect(()=>toggle(localStorage.theme==='dark'),[])
 function show(p:Study){open(p);ref.current?.showModal();ref.current?.scrollTo(0,0)}
 return <MotionConfig reducedMotion="user"><div className={night?'night':''} id="home">
 <header className="flex items-center justify-between">
 <a href="#home" className="brand flex items-center gap-3"><img src={base+'/mark.svg'} alt="" width="34"/>MVD</a>
 <nav className="flex items-center gap-6"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a><button aria-label="Toggle theme" onClick={()=>{localStorage.theme=night?'light':'dark';toggle(!night)}}>{night?<Sun/>:<Moon/>}</button></nav>
 </header>
 <main>
 <section className="hero">
 <motion.div initial={{y:10}} animate={{y:0}} transition={{duration:.45}}>
 <div className="mono flex items-center gap-3"><i/> Available for internships</div>
 <h1>Marella<br/>Venkata <br/><em>Deepak.</em></h1>
 <p>I build developer tools and backend systems that show engineers how a decision was made.</p>
 <div className="flex gap-5 items-center mt-8 flex-wrap"><a href="#work" className="cta">Explore work <ArrowDown/></a>{hasResume&&<a href={resume} download className="link">Résumé <Download/></a>}</div>
 </motion.div>
 <Diagram project={projects[0]}/>
 </section>
 <section id="work"><div className="label">01 / Selected work</div>
 {projects.map((p,i)=><button className="project" key={p.name} onClick={()=>show(p)}>
 <span className="mono">0{i+1}</span><strong>{p.name}</strong><span>{p.summary}</span><ArrowUpRight/></button>)}</section>
 <section className="split" id="about"><div><div className="label">02 / About me</div>
 <h2>From the API to the edge case.</h2><p>I’m a third-year BE student in Computer Science and Engineering at BMS Institute of Technology and Management in Bengaluru. I like tracing a problem down to a small, repeatable test, whether it’s a parser skipping a line or a latency detector with too little history.</p>
 <div className="experience"><div className="label">Internship · April – September 2026</div><h3>IEEE Computer Society Bangalore Chapter</h3><p>I completed the six-month Internship and Mentorship Program (IAMPro’26) from 1 April to 30 September 2026.</p></div></div>
 <div className="stack">{[['Languages','Python, C++, TypeScript, Java and SQL'],['Web & APIs','FastAPI, React, Next.js and SQLAlchemy'],['Applied ML','scikit-learn, feature engineering and model inference'],['Delivery','Docker Compose, GitHub Actions, pytest and JUnit']].map(([k,v])=><div key={k}><span className="mono">{k}</span><p>{v}</p></div>)}</div></section>
 <section className="split"><div><div className="label">03 / Open source</div>
 {[['mlpack','Fixed ARFF parsing for blank lines and comments. Added a regression test for matrix dimensions and values.','mlpack/mlpack/pull/4294'],['DataLoom','Resolved conflicts in the environment template and documented local settings.','c2siorg/dataloom/pull/867']].map(([k,v,url])=><a className="pr block" key={k} href={'https://github.com/'+url}><span className="link"><GitMerge/> {k} · Merged #{url.split('/').pop()} <ArrowUpRight/></span><p>{v}</p></a>)}</div>
 <div><div className="label">04 / Research</div><h3>MediChain AI: Post-Quantum Security in Decentralized Health Records</h3><p>Second author of four · Accepted at ICDDS 2026.</p><p>Our paper explores how to give clinicians temporary access to health records in an emergency and have that access expire automatically.</p><a className="link" style={{display:'flex',width:'fit-content',marginBottom:16}} href="https://github.com/ieeecsbangalorechapter/icdds/blob/63554f1547be34b39e7989a938b38ea5022c9c9b/data/accepted-papers-data.js#L116-L117">Official acceptance entry <ArrowUpRight/></a><button className="link" onClick={()=>show(projects.find(p=>p.repo==='medic')!)}>View prototype study <ArrowUpRight/></button></div></section>
 <footer id="contact"><div className="label flex gap-2 items-center"><MapPin/> Bengaluru, India</div><h2>Let’s work together.</h2><p>I’m available up to eight hours a day for paid internships in Bengaluru or remote within India.</p>
 <div className="flex flex-wrap gap-6 items-center mt-7"><a className="cta" href={github}>GitHub profile <ArrowUpRight/></a>{linkedIn&&<a className="link" href={linkedIn}>LinkedIn <ArrowUpRight/></a>}{hasResume&&<a className="link" href={resume} download>Download résumé <Download/></a>}</div></footer>
 </main>
 <dialog ref={ref} aria-labelledby="study-title" onClick={e=>{if(e.target===ref.current)ref.current.close()}}><article>
 <div className="flex items-center justify-between"><span className="mono">{study.category}</span><button onClick={()=>ref.current?.close()} aria-label="Close case study"><X/></button></div>
 <h2 id="study-title">{study.name}</h2><p>{study.tech}</p>
 <div className="flex gap-5 my-6 flex-wrap"><a className="link" href={github+'/'+study.repo}>Repository <ArrowUpRight/></a>{study.demo&&<a className="link" href={study.demo}>Live demo <ArrowUpRight/></a>}</div>
 {hasImages&&<a href={base+'/'+study.photo}><img width="100%" src={base+'/'+study.photo} alt={study.name+(study.repo==='quantwarden'?' documentation':' interface')}/></a>}
 <h3>Problem</h3><p>{study.problem}</p><h3>My contribution</h3><p>{study.contribution}</p>
 <h3>Engineering decisions</h3><p>{study.decision}</p><Diagram key={study.repo} project={study}/>
 <h3>Evidence</h3><p>{study.result}</p><a className="link" href={github+'/'+study.repo+'/'+study.evidence}>Review evidence <ArrowRight/></a>
 </article></dialog>
 </div></MotionConfig>
}
