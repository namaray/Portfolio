// Everything the academic home page says, taken from the CV (CV/main.tex).
// Keep this in step with the CV: research statuses especially.

export const profile = {
  name: 'Namare Shakib Angkon',
  role: 'HCI and AI researcher · Dhaka',
  photo: '/profile/angkon-argus-thesis.jpg',
  email: 'namare.shakib@gmail.com',
  github: 'https://github.com/namaray',
  linkedin: 'https://www.linkedin.com/in/namare-shakib/',
  about:
    'I build assistive technology for blind and low-vision people, and research computer vision, multimodal learning and code transformers.',
  facts: [
    { label: 'Degree', value: 'B.Sc. CSE, UIU', detail: 'CGPA 3.93 / 4.00' },
    { label: 'Research', value: '7 papers in progress' }, // keep in step with research below
  ] as { label: string; value: string; detail?: string }[],
}

export const methods = [
  { area: 'Research methods', items: 'Focus groups, usability testing, thematic analysis, ablations, Wilcoxon and FDR, Qualtrics, Taguette' },
  { area: 'Machine learning', items: 'PyTorch, Transformers, scikit-learn, CLIP and SigLIP, vision-language models, CodeBERT and UniXcoder, quantized LLMs' },
  { area: 'Computer vision', items: 'Stereo depth estimation, semantic segmentation, object detection and tracking, OCR, OpenCV' },
  { area: 'Languages', items: 'Python, TypeScript, JavaScript, C/C++, Java, PHP, SQL, HTML/CSS' },
  { area: 'Hardware', items: 'NVIDIA Jetson Orin Nano Super, Raspberry Pi, Arduino, stepper motor control, 3D printing' },
]

export const news = [
  { when: 'Nov 2026', text: 'Graduated with a B.Sc. in Computer Science and Engineering from United International University, CGPA 3.93/4.00.' },
  { when: 'Oct 2026', text: 'Presented the linguistic uncanny valley study at Encountering the Human(ities): Anxiety, Storytelling, Futurity, North South University.' },
  { when: 'Oct 2026', text: 'Completed my undergraduate thesis, ARGUS: AI-powered smart glasses for the visually impaired.' },
  { when: 'Jul 2026', text: 'Our prescription reader, Oushudh Bondhu, won the "Offline – Best Teams" title at Build With Gemma @ Bangladesh (GenAI for Good track).' },
]

export type Paper = {
  title: string
  status: 'Under review' | 'Manuscript in preparation'
  venue?: string
  supervision?: string
  summary: string
  finding?: string
  role: string
  area: string
  links?: { label: string; href: string }[]
}

export const research: Paper[] = [
  {
    title: 'Does Structure Matter? An Empirical Study of Data Flow Graphs in Transformers for Decompiled Android Bytecode',
    status: 'Under review',
    venue: 'IEEE Access',
    supervision: 'Supervisor: Dr. Md. Shohrab Hossain, Professor, CSE, UIU',
    summary: 'Whether data flow graphs help code transformers find vulnerabilities in decompiled Android apps, where decompilation replaces names with machine-generated tokens. Introduces a graph extraction pipeline and a corpus of 199,960 functions.',
    finding: 'Text-only encoding matched or beat graph-aware attention for CodeBERT, GraphCodeBERT and UniXcoder, and the remaining errors trace to identifiers lost in decompilation.',
    role: 'Ran the multi-seed ablation and calibration experiments, built the scanner, and revised the manuscript.',
    area: 'Code transformers · Security',
  },
  {
    title: 'ARGUS: AI-Powered Smart Glasses for the Visually Impaired',
    status: 'Manuscript in preparation',
    venue: 'Undergraduate thesis',
    supervision: 'Supervisor: Dr. Novia Nurain, Associate Professor, CSE, BUET',
    summary: 'Wearable glasses that help visually impaired people navigate, with all processing on the device: stereo depth, object detection and segmentation find obstacles and the walkable path, while Whisper and a quantized LLM handle spoken commands.',
    role: 'Led the initial planning, and built the perception pipeline and voice interface.',
    area: 'Accessibility · Computer vision',
  },
  {
    title: 'The Portable Smart Braille Printer: An Affordable, Multi-Modal, Open-Hardware Approach to On-Demand Tactile Information Access',
    status: 'Manuscript in preparation',
    venue: 'Target venue: ACM Designing Interactive Systems (DIS) 2027',
    supervision: 'Supervisor: Dr. Novia Nurain, Associate Professor, CSE, BUET · Co-supervisor: Sidratul Tanzila Tasmi, Lecturer, CSE, UIU',
    summary: 'A low-cost, portable, battery-powered printer that reads printed text through OCR and embosses it as Braille onto A4 paper, using a Raspberry Pi and stepper-driven embossing hardware.',
    role: 'Built the hardware and software, moderated two focus group discussions with visually impaired participants, and did the usability study and thematic analysis.',
    area: 'HCI · Accessibility',
    links: [
      { label: 'GitHub', href: 'https://github.com/namaray/Portable-Braille-Printer' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=iy1dZGjbnOs' },
    ],
  },
  {
    title: 'TIGeR: Text-Image Generative Repair for Multimodal Catalogue Data',
    status: 'Manuscript in preparation',
    supervision: 'Supervisor: Dr. Swakkhar Shatabda, Professor, CSE, BRAC University · Co-supervisor: Md. Mushfiqul Haque Omi, Lecturer, CSE, UIU',
    summary: 'A data-cleaning system that finds and repairs mismatches between product photos and text in e-commerce catalogues. Five stages diagnose which modality is faulty, repair it, verify each repair and send uncertain cases to human review.',
    finding: 'On the Amazon Berkeley Objects corpus, the first stage filters out 65–73% of records at a detection F1 of 0.69–0.80, and the system transfers to 15 product categories without retraining.',
    role: 'Started the project, built the first prototype and the five-stage pipeline, and moved evaluation to real-world data.',
    area: 'Multimodal learning',
    links: [{ label: 'GitHub', href: 'https://github.com/namaray/TIGeR-Text-Image-Generative-Repair' }],
  },
  {
    title: 'Robust Industrial Anomaly Detection Under Adverse Imaging Conditions',
    status: 'Manuscript in preparation',
    supervision: 'Supervisor: Dr. Md. Suzauddola, Assistant Professor, CSE, UIU',
    summary: 'A benchmark of two ways to keep defect detectors (PatchCore, PaDiM) reliable under low light, blur, noise or haze: restoring images at test time, or training on corrupted images.',
    finding: 'Across 9,384 controlled runs on MVTec-AD and VisA, training on corrupted images raised AUROC by 10–12 points, while test-time restoration made detection worse in every condition.',
    role: 'Drafted the paper and ran part of the benchmark experiments.',
    area: 'Computer vision',
  },
  {
    title: 'Where Slum Detectors Fail: An Open-Data Benchmark for Informal-Settlement Mapping in Dhaka',
    status: 'Manuscript in preparation',
    venue: 'Abstract submitted to ISRC · working title',
    summary: 'Dhaka is missing from recent slum-mapping benchmarks, and a state-of-the-art detector fails there. BanglaSlumNet builds a year-matched, open-data benchmark for Dhaka from ESA EO4SD-Urban slum outlines, Sentinel-2 imagery and Google Open Buildings, and analyses where existing models and cheap weak labels break.',
    finding: 'Preliminary results with spatial cross-validation: Sentinel-2 alone reaches an AUC of 0.85 and adding Open Buildings 0.95, while region-box weak labels drop to 0.61 on the same test. Dense, low-rise formal areas are the hardest cases.',
    role: 'Built the benchmark, the data pipeline and the experiments.',
    area: 'Remote sensing · Computer vision',
    links: [{ label: 'GitHub', href: 'https://github.com/namaray/BanglaSlumNet' }],
  },
  {
    title: 'The Linguistic Uncanny Valley: AI Editing and the Erasure of Voice in Bangladeshi L2 Writers',
    status: 'Under review',
    venue: 'Submitted to Panini: NSU Studies in Language and Literature · presented at North South University, Oct 2026',
    summary: 'Do second-language writers feel uncanny-valley unease when they read AI-edited versions of their own writing, and does it peak at edits that stay close to their wording?',
    finding: 'Twenty-four Bangladeshi university students rated three AI-edited versions of their own essay and email. Unease rose steadily with lost self-recognition rather than forming a valley, and about half preferred a more polished version.',
    role: 'Co-wrote the paper and built the web platform that ran the study.',
    area: 'Human-AI interaction',
  },
]

export type Project = {
  title: string
  kind: string
  text: string
  image?: string
  imagePosition?: string
  links?: { label: string; href: string }[]
}

export const featuredProjects: Project[] = [
  {
    title: 'ARGUS smart glasses',
    kind: 'Thesis · hardware',
    text: 'The v5 frame carries 1x wide camera and 2x stereo cameras, with all processing on a Jetson Orin Nano.',
    image: '/argus/v5-goggles.webp',
    imagePosition: 'center 40%',
  },
  {
    title: 'Portable Braille Printer',
    kind: 'Accessibility · hardware',
    text: 'Scans text and embosses Braille onto A4 paper for about USD 250 in parts.',
    image: '/braille/printer-full.webp',
    links: [{ label: 'Watch the demo', href: 'https://www.youtube.com/watch?v=iy1dZGjbnOs' }],
  },
  {
    title: 'Last Light',
    kind: 'Android game · solo',
    text: 'A one-thumb neon arcade game: turn a shield around a glowing core across 8 levels and 4 difficulties.',
    image: '/lastlight/showcase-wide.webp',
    links: [{ label: 'Gameplay video', href: 'https://www.youtube.com/watch?v=nh6KabXO1hI' }],
  },
  {
    title: 'ShareStrength',
    kind: 'Web platform · team',
    text: 'Community support for people with disabilities, with helper matching, messaging, donations and voice and eye-tracking controls. Won BDT 20,000 pre-seed funding.',
    image: '/Sharestrength.png',
    links: [{ label: 'GitHub', href: 'https://github.com/meteorboyF/ShareStrength-SL' }],
  },
]

export const moreProjects: Project[] = [
  { title: 'Oushudh Bondhu', kind: 'Hackathon · team of 4', text: 'Reads handwritten prescriptions with Gemma and explains each medicine in plain Bangla. "Offline – Best Teams" at Build With Gemma @ Bangladesh. I wrote the submission and designed the architecture and user flows.', links: [{ label: 'GitHub', href: 'https://github.com/meteorboyF/GemmaTeamProteinPowder' }] },
  { title: 'Eta Ki Scam?', kind: 'Buildathon · solo', text: 'Checks screenshots of suspicious messages in Bangla and English. Flagged 29 of 33 scams in a test on 99 unseen messages.', links: [{ label: 'Live app', href: 'https://eta-ki-scam.vercel.app' }] },
  { title: 'Pocketlink', kind: 'Desktop app', text: 'A COSMIC desktop app that links a phone and computer, with its own Rust service speaking the KDE Connect protocol over Wi-Fi and Bluetooth.', links: [{ label: 'GitHub', href: 'https://github.com/namaray/pocketlink' }] },
  { title: 'ReplayCS', kind: 'EdTech · team of 2', text: 'Students predict what a program does next before the answer is revealed. I led the UX redesign and front-end.', links: [{ label: 'Live site', href: 'https://replaycs.vercel.app' }] },
  { title: 'Maternify', kind: 'Health tech · team', text: 'Symptom tracking with risk flags for expecting and new mothers. I was the main front-end designer.' },
]

export const timeline = [
  { when: '2022 – 2026', kind: 'Education', title: 'B.Sc. in Computer Science and Engineering', place: 'United International University, Dhaka', detail: 'CGPA 3.93 / 4.00. Tuition waivers: 100% once, 50% four times and 25% twice.' },
  { when: '2021 – 2024', kind: 'Work', title: 'Freelance Annotator', place: 'TransPerfect DataForce · Remote', detail: 'Annotated audio and video data and interpreted audio files to support the development of AI solutions.' },
  { when: '2021', kind: 'Education', title: 'International Advanced Level (IAL)', place: 'Singapore International School', detail: 'Results: 1A 2B' },
  { when: '2019', kind: 'Education', title: 'IGCSE', place: 'Academia', detail: 'Results: 1A* 1A 3B' },
]

export const awards = [
  { title: 'Champion, Poster Competition', where: 'Robolution 2025, MIST Robotics Club' },
  { title: 'Champion, Poster Competition', where: 'R&I Week 2025, UIU' },
  { title: '1st Runner-Up, Poster Competition', where: '1st S.N. Bose National Science Festival, BRAC' },
  { title: '1st Runner-Up, FYDP 1 (thesis)', where: 'UIU CSE Project Show, Fall 2025' },
  { title: '1st Runner-Up, Microprocessor and Electronics Labs', where: 'UIU CSE Project Shows, 2025' },
  { title: '2nd Runner-Up, System Analysis and Design Lab', where: 'UIU CSE Project Show, Spring 2025' },
  { title: 'Offline – Best Teams', where: 'Build With Gemma @ Bangladesh (Oushudh Bondhu)' },
  { title: 'Finalist', where: 'National Blockchain Olympiad (BCOL) 2025' },
  { title: 'BDT 20,000 pre-seed funding', where: 'Launchpad by UIHP@UIU, DEIED project (ICT Division and World Bank)' },
  { title: 'Bronze medal', where: "The Queen's Commonwealth Essay Competition" },
]
