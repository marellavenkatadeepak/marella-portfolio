'use client'
import {useState,useEffect,useRef} from 'react'
import {motion,MotionConfig} from 'motion/react'
import {ArrowUpRight,Mail,Sun,Moon,Download,X,ArrowRight,GitMerge,MapPin,FileText,BookOpen,Layers,CodeXml,ShieldCheck,Activity,HeartPulse,Terminal,Check,ChevronRight} from 'lucide-react'
import {projects,github,Study} from './projects'

const base=process.env.NEXT_PUBLIC_BASE_PATH || ''
const email='1788226.marellavenkatadeepak@gmail.com'
const resume=base+'/resume.pdf'

const conference='https://ieeecsbangalorechapter.github.io/icdds/accepted-papers.html'
const paper=base+'/medichain-ai.pdf'
const symbols=[Layers,CodeXml,ShieldCheck,Activity,HeartPulse,Terminal]

function Research(){
 return <section id="research">
  <div className="research-copy">
   <div className="label"><BookOpen/> Research <span className="status"><Check/> Accepted · ICDDS 2026</span></div>
   <h2>MediChain AI</h2>
   <h3>Post-Quantum Security in Decentralized Health Records</h3>
   <p>How can a clinician open a patient’s records in an emergency without keeping access afterward? Our paper proposes a time limit enforced by a smart contract.</p>
   <p className="byline">Second author of four · <b>Marella Venkata Deepak</b></p>
   <div className="actions"><a className="cta" href={paper} target="_blank" rel="noopener"><FileText/> Read full paper <ArrowUpRight/></a>
   <a className="link" href={conference} target="_blank" rel="noopener">Verify acceptance <ArrowUpRight/></a></div>
   <p className="hint">On the conference website, search for <b>MediChain AI</b> or see entry 30 on page 2. I’m listed as Marella Deepak.</p>
  </div>
  <a className="paper" href={paper} target="_blank" rel="noopener" aria-label="Open MediChain AI manuscript in a new tab">
   <img src={base+'/medichain-preview.png'} alt="First page of the MediChain AI manuscript with its four authors and abstract" width="918" height="1188"/>
   <span><FileText/> Manuscript · 6 pages <ArrowUpRight/></span>
  </a>
 </section>
}

// Each cover uses the project's subject as a geometric motif.
function Cover({index}:{index:number}){
 const layers=Array.from({length:14},(_,i)=>i)
 return <span className="cover" aria-hidden="true">
 <span className="mono">FIG. 0{index+1}</span>
 <svg viewBox="0 0 420 144" fill="none" stroke="currentColor" strokeWidth="2">
 {layers.map(i=>{
   switch(index){
     case 0:return <path key={i} transform={`translate(0 ${i*6})`} d="M110 33 210 -9 310 33 210 75Z"/>
     case 1:return <path key={i} transform={`translate(${i*5} 0)`} d="M134 12 72 72 134 132 M201 3 153 141 M222 12 284 72 222 132"/>
     case 2:return <ellipse key={i} cx="210" cy="72" rx="105" ry="38" transform={`rotate(${i*13} 210 72)`}/>
     case 3:return <path key={i} transform={`translate(0 ${i*4})`} d="M-10 48H96Q112 48 132 25T160 47L189 116 228 -32 251 68Q260 90 285 48T330 48H430"/>
     case 4:return <rect key={i} width="122" height="80" rx="36" transform={`translate(${78+i*7} ${45-i*2}) rotate(-29 61 40)`}/>
     default:return <path key={i} transform={`translate(${i*12} 0)`} d="M95 12 155 72 95 132"/>
   }
 })}
 </svg></span>
}

function Diagram({project}:{project:Study}){
 const [active,select]=useState(0)
 return <div className="diagram">
 <div className="flex justify-between mono"><span className="explore"><Layers/> System explorer</span><span>{project.name}</span></div>
 <svg viewBox="0 0 460 338" aria-label="Select a numbered layer to explore its role">
 <defs><pattern id="dot" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="currentColor" opacity=".28"/></pattern></defs>
 <rect width="460" height="338" fill="url(#dot)"/>
 {[0,1,2,3].map(j=><path key={j} d={'M'+[24,170,318,170][j]+' '+[79,14,79,144][j]+'v153'} stroke="currentColor" opacity=".55" strokeDasharray="3 5"/>)}
 {[3,2,1,0].map(i=><g key={i} transform={'translate(0 '+i*51+')'} tabIndex={0} role="button" aria-label={project.flow[i][0]} aria-pressed={active===i} onClick={()=>select(i)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(i)}}}>
 <motion.g animate={{y:active===i?-7:0}} stroke={active===i?'#171d58':'#99b9ff'} strokeLinejoin="round">
 <path fill={active===i?'var(--accent)':'var(--shade)'} d="M24 79l146 65 148-65v11l-148 65L24 90z"/>
 <path d="M24 79l146 65 148-65-148-65z" fill={active===i?'var(--lime)':['#445ecb','#394fb3','#304292','#243477'][i]} fillOpacity="1"/>
 <path fill="none" opacity=".72" d="M52 79l118 52 119-52-119-52zM170 155v-11"/>
 {Array.from({length:7},(_,k)=><path key={k} d={'M'+(110+k*10)+' '+(79+k*4.5)+'l58-26 9 4-58 26z'} fill={active===i?'#25388e':'#bfd5ff'} opacity={active===i?1:.7}/>)}
 <path d="M318 79h21l8-8h109" fill="none"/><circle cx="318" cy="79" r="3" fill="var(--accent)"/>
 <text x="348" y="63" fill={active===i?'#92ffe1':'#f0f4ff'} fontSize="13"  stroke="none">{'0'+(i+1)+' '+project.flow[i][0]}</text>
 </motion.g></g>)}
 </svg>
 <div className="flex items-start gap-4 legend"><button aria-label="Next layer" onClick={()=>select((active+1)%4)}><ChevronRight/></button><span className="mono">0{active+1}/04</span><p aria-live="polite">{project.flow[active][1]}</p></div>
 </div>
}
export default function Home(){
 const [featured,setFeatured]=useState(projects[0])
 const [night,toggle]=useState(false)
 const ref=useRef<HTMLDialogElement>(null)
 const [study,open]=useState<Study>(projects[0])
 useEffect(()=>toggle(localStorage.theme==='dark'),[])
 const [copied,setCopied]=useState(false)
 useEffect(()=>{
  const sync=()=>{
   const target=projects.find(p=>location.hash==='#project-'+p.repo)
   setCopied(false)
   if(!target){ref.current?.close();return}
   open(target)
   if(!ref.current?.open)ref.current?.showModal()
   ref.current?.scrollTo(0,0)
  }
  sync()
  window.addEventListener('hashchange',sync)
  return ()=>window.removeEventListener('hashchange',sync)
 },[])
 function show(p:Study){location.hash='project-'+p.repo}
 function dismissed(){
  ref.current?.querySelector('video')?.pause()
  if(location.hash.startsWith('#project-')){
   history.replaceState(null,'','#work')
   document.getElementById('work')?.scrollIntoView()
  }
 }
 async function share(){
  try{await navigator.clipboard.writeText(location.href);setCopied(true)}
  catch{window.prompt('Copy this project link',location.href)}
 }
 return <MotionConfig reducedMotion="user"><div className={night?'night':''} id="home">
 <header className="flex items-center justify-between">
 <a href="#home" className="brand flex items-center gap-3"><img src={base+'/mark.svg'} alt="" width="34"/>VDM</a>
 <nav className="flex items-center gap-6"><a href="#work">Work</a><a href="#research">Research</a><a href="#about">About</a><a href="#contact">Contact</a><button aria-label="Toggle theme" onClick={()=>{localStorage.theme=night?'light':'dark';toggle(!night)}}>{night?<Sun/>:<Moon/>}</button></nav>
 </header>
 <main>
 <section className="hero">
 <motion.div initial={{y:10}} animate={{y:0}} transition={{duration:.45}}>
 <div className="mono flex items-center gap-3"><i/> Remote internships · Available now</div>
 <h1>Venkata<br/>Deepak<br/><em>Marella.</em></h1>
 <p>I build backend services and AI tools that keep working when a worker stops or a model goes offline.</p>
 <div className="flex gap-5 items-center mt-8 flex-wrap"><a className="cta" href={projects[0].demo}>Try TaskForge <ArrowUpRight/></a><a className="link" href={resume} download>Résumé <Download/></a><a className="link" href={'mailto:'+email}>Email me <Mail/></a></div>
 </motion.div>
 <div className="showcase">
 <Diagram key={featured.repo} project={featured}/>
 <div className="systems" role="group" aria-label="Explore a system">
 {projects.slice(0,4).map((project,i)=>{
   const Icon=symbols[i]
   return <button key={project.repo} aria-pressed={featured===project} onClick={()=>setFeatured(project)}><Icon size={17}/>{project.name}</button>
 })}
 </div>
 </div>
 </section>

 <section id="work"><div className="section-head"><h2>Selected work</h2><span className="mono">{String(projects.length).padStart(2,'0')} case studies</span></div><div className="work-grid">
 {projects.map((p,i)=>{const Icon=symbols[i];return <button className="project" data-kind={p.repo} key={p.name} onClick={()=>show(p)}>
 <Cover index={i}/><span className="project-top"><Icon/><small className="mono">{p.category}</small><ArrowUpRight/></span><strong>{p.name}</strong><span className="summary">{p.summary}</span><span className="tech">{p.tech}</span></button>})}</div></section>
 <section className="split" id="about"><div><div className="label">About me</div>
 <h2>Backend and applied AI.</h2><p>I’m a third-year BE student in Computer Science and Engineering at BMS Institute of Technology and Management in Bengaluru, with a CGPA of 8.98. I like tracing a problem down to a small, repeatable test, whether it’s a parser skipping a line or a latency detector with too little history.</p>
 <div className="experience"><div className="label">Internship · April – September 2026</div><h3>IEEE Computer Society Bangalore Chapter</h3><p>I completed the six-month Internship and Mentorship Program (IAMPro’26) from 1 April to 30 September 2026.</p></div></div>
 <div className="stack">{[['Languages','Python, C++, TypeScript, Java and SQL'],['Web & APIs','FastAPI, React, Next.js and SQLAlchemy'],['Applied ML','scikit-learn, feature engineering and model inference'],['Delivery','Docker Compose, GitHub Actions, pytest and JUnit']].map(([k,v])=><div key={k}><span className="mono">{k}</span><p>{v}</p></div>)}</div></section>
 <section className="split" id="opensource"><div><div className="label">Open source</div><h2>Merged contributions</h2></div><div>
 {[['mlpack','Fixed ARFF parsing for blank lines and comments. Added a regression test for matrix dimensions and values.','mlpack/mlpack/pull/4294'],['TensorMap','Prevented infinite values from distorting mean and median imputation. Checked six invalid inputs and three controls.','c2siorg/tensormap/pull/961'],['ImageLab','Preserved transparency across four OpenCV filters and matched that behavior in Python exports.','c2siorg/imagelab/pull/722'],['DataLoom','Resolved conflicts in the environment template and documented local settings.','c2siorg/dataloom/pull/867']].map(([k,v,url])=><a className="pr block" key={k} href={'https://github.com/'+url}><span className="link"><GitMerge/> {k} · Merged #{url.split('/').pop()} <ArrowUpRight/></span><p>{v}</p></a>)}</div>
 </section>
 <Research/>
 <footer id="contact"><div className="label flex gap-2 items-center"><MapPin/> Bengaluru, India</div><h2>Let’s work together.</h2><p>I can start immediately and work six or more hours a day. I’m looking for a paid, fully remote internship from India with flexible hours around classes.</p>
 <div className="flex flex-wrap gap-6 items-center mt-7"><a className="cta email" href={'mailto:'+email}>{email} <Mail/></a><a className="link" href={github}>GitHub <ArrowUpRight/></a><a className="link" href={resume} download>Download résumé <Download/></a></div><a className="signature" href="#home" aria-label="Back to top"><span>Venkata Deepak Marella</span><ArrowUpRight/></a></footer>
 </main>
 <dialog ref={ref} onClose={dismissed} aria-labelledby="study-title" onClick={e=>{if(e.target===ref.current)ref.current.close()}}><article>
 <div className="flex items-center justify-between"><span className="mono">{study.category}</span><button onClick={()=>ref.current?.close()} aria-label="Close case study"><X/></button></div>
 <h2 id="study-title">{study.name}</h2><p>{study.tech}</p>
 <div className="flex gap-5 my-6 flex-wrap">{study.repo==='medic'?<a className="link" href={paper} target="_blank" rel="noopener"><FileText/> Read manuscript <ArrowUpRight/></a>:<a className="link" href={github+'/'+study.repo}>Repository <ArrowUpRight/></a>}{study.repo==='taskforge'&&<a className="link" href="https://taskforge-mvd.onrender.com/docs">Live API <ArrowUpRight/></a>}{study.demo&&<a className="link" href={study.demo}>Live demo <ArrowUpRight/></a>}<button className="link" onClick={share} aria-live="polite">{copied?'Link copied':'Copy link'}</button></div>
 {study.repo==='cloudpulse'&&<figure>
 <video controls playsInline preload="metadata" aria-label="CloudPulse checkout outage walkthrough" width="1280" height="720" style={{width:'100%',height:'auto',borderRadius:12}} poster={base+'/cloudpulse.jpg'} src={base+'/cloudpulse.mp4'}/>
 <figcaption>One minute · Silent walkthrough with on-screen text. Synthetic checks, public Git history and a recorded CodeLens response.</figcaption>
 <a className="link" href={github+'/cloudpulse/blob/main/INCIDENT_WORKBENCH.md'}>Read transcript <ArrowUpRight/></a>
 </figure>}
 {study.photo && study.repo!=='cloudpulse' && <figure><a href={base+'/'+study.photo}><img width="100%" src={base+'/'+study.photo} alt={study.name+' interface'}/></a><figcaption>{study.caption}</figcaption></figure>}
 <h3>Problem</h3><p>{study.problem}</p><h3>My contribution</h3><p>{study.contribution}</p>
 <h3>Engineering decisions</h3><p>{study.decision}</p><Diagram key={study.repo} project={study}/>
 <h3>Evidence</h3><p>{study.result}</p>
 {study.repo==='taskforge'&&<figure className="bench"><figcaption>Median jobs per second · three local runs of 1,000 jobs per configuration</figcaption>{[52.46,41.05,66.48].map((v,i)=><div key={v}><span>{[1,3,5][i]} {i?'workers':'worker'}</span><span className="bar" style={{width:v/80*100+'%'}}/><b>{v}</b></div>)}</figure>}
 {study.repo==='taskforge'&&<p>Median p95 latency fell from 597 ms with one worker to 527 ms with three and 464 ms with five. These figures measure job creation to completion.</p>}
 {study.repo==='sentinel'&&<p>Raising the cutoff from 0.50 to 0.55 prevented 16 false alarms but missed 16 more phishing cases. When identical feature patterns were kept together in five validation folds, recall ranged from 30.55% to 96.75%.</p>}
 {study.repo==='sentinel'&&<table className="matrix"><caption>URL classifier · cutoff 0.50 · 2,211 held-out examples</caption><thead><tr><th>Actual</th><th>Flagged</th><th>Cleared</th></tr></thead><tbody><tr><th>Phishing</th><td>818</td><td>162</td></tr><tr><th>Legitimate</th><td>401</td><td>830</td></tr></tbody></table>}{study.repo==='medic'?<div className="actions"><a className="cta" href={paper} target="_blank" rel="noopener">Read full paper <ArrowUpRight/></a><a className="link" href={conference} target="_blank" rel="noopener">Verify acceptance <ArrowUpRight/></a></div>:<a className="link" href={github+'/'+study.repo+'/'+study.evidence}>Review evidence <ArrowRight/></a>}
 </article></dialog>
 </div></MotionConfig>
}
