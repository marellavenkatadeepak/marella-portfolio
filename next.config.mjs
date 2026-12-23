import {existsSync} from 'node:fs'
const files=['taskforge.jpg','sentinel.jpg','medic.png','codelens.jpg','quantwarden.jpg','cloudpulse.jpg']
export default {
 output:'export', trailingSlash:true,
 basePath:process.env.NEXT_PUBLIC_BASE_PATH || '',
 devIndicators:false,
 env:{
  NEXT_PUBLIC_HAS_RESUME: String(existsSync('public/resume.pdf')),
  NEXT_PUBLIC_HAS_IMAGES: String(files.every(file=>existsSync('public/'+file)))
 }
}
