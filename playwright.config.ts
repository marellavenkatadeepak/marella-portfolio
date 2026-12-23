import {defineConfig} from '@playwright/test'
export default defineConfig({
 webServer: {command:'python -m http.server 4167 --bind 127.0.0.1 --directory out',url:'http://127.0.0.1:4167'},
 use:{baseURL:'http://127.0.0.1:4167',channel:process.env.PW_CHANNEL||undefined},
 projects:[{name:'desktop',use:{viewport:{width:1440,height:960}}},{name:'mobile',use:{viewport:{width:390,height:844}}}],
 workers:1,
 timeout:90000
})
