// Edit your details here.
export const content = {
  name: 'James Nguyen',
  headline: 'One pitch at a time',
  intro: 'I’m James Nguyen. Here’s what I’ve built and where I’ve worked.',
  heroImage: '/hero.jpg',
  email: 'jamesn6708@gmail.com',
  github: 'https://github.com/jae-n/',
  linkedin: 'https://www.linkedin.com/in/james-nguyen-b915a5233',
  about: [
    'I’m James Nguyen, a software engineer at Raytheon who likes working close to the hardware.',
    'I’ve built C++ data routing for microcomputer nodes and LVGL interfaces at Sybor Tech, and researched software vulnerabilities at the UTD Systems & Security Lab.',
    'Outside work, I build things like a 3D physics engine and a computer vision pipeline for fight footage, and I run a Proxmox homelab.',
  ],
  experience: [
    { role: 'Software Engineer I', company: 'Raytheon', dates: 'Aug 2026 – Present', points: [
      'Write, debug and maintain performance-critical C and C++ software on Linux.',
'Integrate software with hardware and verify it through lab testing.',
'Write Python and shell scripts to automate testing and analyze log data.',
'Run builds and tests through CI/CD pipelines.',
'Collaborate in an Agile team through sprint planning, code reviews, defect triage and documentation.',
    ] },
    { role: 'Systems Engineer Intern', company: 'Sybor Tech Inc · Fort Worth, TX', dates: 'Jan 2026 – Present', points: [
      'Engineered specialized C++ data-routing scripts to ingest raw sensor inputs from microcomputer nodes and stream formatted data packets across stable TCP/IP socket connections.',
      'Programmed and verified responsive user-input navigation flows utilizing the LVGL graphics library, executing targeted functional and regression tests to ensure flawless database state synchronization.',
      'Isolated and resolved serial data parsing bugs, communication timeouts, and connectivity drops within an active Agile framework using Jira, maintaining a 99.9% system deployment uptime.',
      'Authored comprehensive technical configuration manuals, board pinout blueprints, and sprint summaries to translate complex systems layouts into clear team narratives.',
    ] },
    { role: 'Undergraduate Researcher', company: 'UTD Systems & Security Lab', dates: 'Jan 2026 – May 2026', points: [
      'Collaborated with a PhD researcher to analyze compiled software binaries and low-level machine code, systematically identifying system architecture execution vulnerabilities.',
      'Programmed automated Python validation scripts within a native Linux environment to scan compiled binaries for out-of-bounds write errors (buffer overflows) to defend data execution integrity.',
    ] },
  ],
  projects: [
    { title: '3D Physics Engine',
      details: [
        'A rigid body simulation built from scratch, with gravity, AABB collision detection and impulse-based collision response.',
        'Cubes bounce inside a bounded world with a reference grid.',
        'Controls: WASD and mouse for the camera, scroll to zoom, and space to spawn 20 cubes.',
      ], tools: 'C++, OpenGL', url: 'https://github.com/jae-n/PhysicEngine',
      image: 'https://images.unsplash.com/photo-1676030789554-b68b7c682e76?q=80&w=800&auto=format&fit=crop',
      summary: 'A rigid body physics simulation built from scratch, featuring AABB collision detection and impulse-based resolution for real-time object interactions.' },
    { title: 'Combat Analytics Platform',
      details: [
        'Tracks fighters’ poses in video and uses rules to detect strikes, takedowns and knockdowns.',
        'Tells fighters apart by wrist tape color and shows live scores.',
        'Built to give a more objective look at close or controversial decisions.',
      ], tools: 'Python, NumPy, OpenCV, MediaPipe', url: 'https://github.com/jae-n/fightAnalysis',
      image: 'https://images.unsplash.com/photo-1486215397028-cb4f31efea3e?q=80&w=800&auto=format&fit=crop',
      summary: 'A computer vision pipeline that extracts real-time pose and trajectory data from video, using vectorized NumPy operations.' },
    { title: 'Homelab',
      details: [
        'Runs on an HP EliteDesk Mini with Proxmox VE, with a Raspberry Pi for independent services.',
        'TrueNAS for storage, Pi-hole for DNS filtering, Nginx Proxy Manager for routing and Uptime Kuma for monitoring.',
        'Remote access through Tailscale and WireGuard.',
        'Next: separate backups, a UPS, a compact rack and isolated security labs.',
      ], tools: 'Proxmox VE, Linux, networking', url: 'https://github.com/jae-n/HomeLabv2',
      summary: 'A self-hosted platform with TrueNAS, Pi-hole, Nginx Proxy Manager, monitoring and private remote access.' },
  ],
};
