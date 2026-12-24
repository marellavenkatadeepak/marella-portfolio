import './style.css'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/400.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
 title:'Marella Venkata Deepak | Software engineering & applied ML',
 description:'Bengaluru-based computer science student building developer tools, distributed systems and explainable ML. Explore my IEEE Computer Society Bangalore Chapter internship, accepted ICDDS 2026 paper and merged open-source contributions.',
 icons:{icon:(process.env.NEXT_PUBLIC_BASE_PATH || '')+'/mark.svg'}
}
export default function Layout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
