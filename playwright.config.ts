import {defineConfig} from '@playwright/test'
const baseURL='http://127.0.0.1:'+process.env.PORTFOLIO_TEST_PORT+(process.env.NEXT_PUBLIC_BASE_PATH||'')+'/'
export default defineConfig({
 use:{baseURL,channel:process.env.PW_CHANNEL||undefined},
 projects:[{name:'desktop',use:{viewport:{width:1440,height:960}}},{name:'mobile',use:{viewport:{width:390,height:844}}}],
 workers:1,
 timeout:90000
})
