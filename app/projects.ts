export type Study={
 name:string; repo:string; category:string; tech:string; demo?:string; photo:string; caption:string;
 summary:string; problem:string; contribution:string; decision:string; result:string; evidence:string;
 flow:[string,string][]
}
export const github='https://github.com/marellavenkatadeepak'
export const projects:Study[]=[
{
 name:'TaskForge',repo:'taskforge',caption:'Browser sandbox running a word count with Web Workers. The Docker measurements below use a separate backend.',demo:'https://marellavenkatadeepak.github.io/taskforge/',category:'Distributed systems',tech:'FastAPI · PostgreSQL · Celery · Redis',photo:'taskforge.jpg',
 summary:'A second worker finished an interrupted job in 29 seconds in a local recovery drill.',
 problem:'A database write can succeed while a queue publish fails. Without a recovery path, a job accepted by the API can disappear from the execution pipeline.',
 contribution:'I built the job submission API, a transactional outbox for dispatch, and a pool of Celery workers that persist results for retrieval.',
 decision:'PostgreSQL owns job state. Redis carries messages to the workers. The outbox lets dispatch retry after a broker outage, so the worker must tolerate duplicate deliveries.',
 result:'All 9,000 jobs finished in nine local Docker trials with the current scheduler. Five containers led at 66.48 jobs/s. Three were slower than one on throughput despite lower p95 latency. The one- and five-worker ranges overlap, so these runs cannot predict hosted capacity.',evidence:'blob/main/BENCHMARKS.md',
 flow:[['FastAPI','Accept a validated job and return its identifier.'],['Postgres','Commit the job and its dispatch record together.'],['Redis','Deliver queued work to the Celery pool.'],['Workers','Run a registered handler and save the result in PostgreSQL.']]
},
{
 name:'CodeLens',repo:'codelens',caption:'Example static review with AI turned off. A personal account is required for the hosted workspace.',category:'Developer tools',tech:'FastAPI · Next.js · Gemini',photo:'codelens.jpg',demo:'https://codelens-rosy.vercel.app',
 summary:'Code review that keeps working when the AI provider goes offline.',
 problem:'Developers need useful feedback on a pull request even when a model is unavailable. Running submitted code would introduce another source of risk.',
 contribution:'I built the static review flow, connected GitHub pull requests and integrated optional Gemini feedback.',
 decision:'Language-specific Python rules give predictable findings. FastAPI exposes the checks independently so I can test them without a provider key.',
 result:'Twelve tests check the missing-key fallback and simulated provider responses, including timeouts and malformed data. They verify that static findings survive. Model accuracy requires a separate evaluation.',evidence:'blob/main/backend/tests/test_ai_review.py',
 flow:[['Source','Paste a snippet or load a GitHub pull request.'],['Rules','Inspect source text without executing it.'],['AI review','Request additional feedback when Gemini is configured.'],['Report','Read the severity and suggested fix for each finding.']]
},
{
 name:'Sentinel',repo:'sentinel',caption:'Local dashboard with eight synthetic scans. Sign in to use the hosted workspace.',category:'Applied ML',tech:'scikit-learn · FastAPI · React',photo:'sentinel.jpg',demo:'https://sentinel-green-tau.vercel.app',
 summary:'URL-only phishing triage with 83.47% recall on 2,211 held-out examples.',
 problem:'A single phishing score leaves users guessing which parts of a URL look suspicious.',
 contribution:'I combined a random forest with explicit URL rules, documented training limitations in a model card and added feature encoding tests.',
 decision:'Ten structured features keep inference small. I kept the rule explanations separate because they cannot explain every model decision.',
 result:'The random forest reached 83.47% recall and 67.10% precision on a stratified UCI holdout. It missed 162 phishing examples and flagged 401 legitimate ones, so I present its score as a signal for human review.',evidence:'blob/main/backend/docs/thresholds.md',
 flow:[['URL','Accept a URL for assessment.'],['Features','Encode ten attributes into a fixed input vector.'],['Classifier','Score the vector with a random forest.'],['Signals','Present the risk assessment alongside rule matches.']]
},
{
 name:'CloudPulse',repo:'cloudpulse',caption:'Local dashboard with synthetic monitoring data. Sign in and choose Replay sample outage in the incident workbench.',category:'Observability',tech:'FastAPI · SQLAlchemy · Prometheus',photo:'cloudpulse.jpg',demo:'https://cloudpulse-inky.vercel.app',
 summary:'HTTP monitoring that turns repeated failures into tracked incidents.',
 problem:'One slow request can be noise. A persistent outage needs a timeline with an explicit recovery.',
 contribution:'I built the incident lifecycle, added latency anomaly detection and exposed service metrics for Prometheus.',
 decision:'A z-score compares latency to recent history. Short histories and identical samples need explicit handling because a standard deviation can be missing or zero.',
 result:'The incident workbench links dependency maps, recent checks and Git changes. The sample outage combines synthetic checks with a CodeLens review so visitors can inspect the evidence without writing to a monitor.',evidence:'blob/main/INCIDENT_WORKBENCH.md',
 flow:[['Target','Choose an HTTP service to monitor.'],['Check','Record response time and status.'],['History','Compare the observation against earlier measurements.'],['Incident','Open an incident on repeated failures and close it on recovery.']]
},
{
 name:'MediChain AI',repo:'medic',caption:'Landing page of the team prototype. The paper and its acceptance record are available below.',category:'Team research',tech:'Solidity · FastAPI · TypeScript',photo:'medic.png',
 summary:'A team prototype for access to health records and appointment booking.',
 problem:'Clinical appointments and record access require different permissions. The prototype explores how to separate these responsibilities.',
 contribution:'I worked on the MediChainRecords Solidity contract, appointment booking and backend setup documentation.',
 decision:'A local development chain lets the team inspect permission changes. Synthetic records keep prototype testing separate from patient care.',
 result:'I am the second of four authors on the paper accepted at ICDDS 2026. It describes emergency access that expires automatically. The prototype has no verified clinical or regulatory certification.',evidence:'blob/main/RESEARCH.md',
 flow:[['Patient','Start a session with synthetic records.'],['Permissions','Use the Solidity contract to manage record access.'],['Care team','Explore the authorized record workflow.'],['Booking','Arrange an appointment in a separate application flow.']]
},
{
 name:'QuantWarden',repo:'quantwarden',caption:'Project documentation on the review branch. My contribution covered setup and verification instructions.',category:'Technical writing',tech:'Node.js · CLI · GitHub Actions',photo:'',
 summary:'Developer documentation for a team software inventory project.',
 problem:'A project with a CLI, API, editor extension and CI integration can leave contributors unsure which entry point to use.',
 contribution:'I documented the configuration and each integration, including a local verification path for the CLI.',
 decision:'I separated the sample workspace exercise from the root build because the build script only prints a message.',
 result:'The documentation PR passed the scan step but failed the quality gate on the reviewed run. The same gate had also failed on an earlier scheduled run.',evidence:'actions/runs/50836053471/job/156895508537',
 flow:[['Workspace','Start with the included mock project.'],['CLI','Follow the documented local smoke test.'],['Inventory','Read the software inventory report.'],['Review','Check the quality gate separately before adoption.']]
}
]
