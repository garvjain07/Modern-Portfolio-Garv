export const featuredProjects = [
  {
    name: 'UniConnect',
    slug: 'uniconnect',
    tagline: 'Campus marketplace with real-time auctions, chat and bill splitting.',
    bullets: [
      'Listings, real-time auctions, offers, 1:1 chat (typing indicators, read receipts), bill splitting with owner-approval flow',
      'Secured with JWT token rotation, bcrypt, OTP verification, rate limiting, input sanitization; Cloudinary image uploads',
      'FastAPI + scikit-learn microservice for recommendations and automated moderation; tests with Jest, Vitest, pytest; GitHub Actions CI; Lighthouse 88 Performance / 100 Accessibility / 96 Best Practices',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.IO', 'FastAPI'],
    live: 'https://uniconnect-campus-market-place.vercel.app/',
    github: 'https://github.com/garvjain07/Uniconnect-Campus-Market-Place',
  },
  {
    name: 'Clinexa',
    slug: 'clinexa',
    tagline: 'AI-assisted clinical decision support for primary healthcare workers.',
    bullets: [
      'Random Forest model covering 40+ diseases with severity scoring',
      'LIME explainability: shows which symptoms support or oppose each prediction',
      'LangGraph + Gemini pipeline for summaries and referral guidance, multilingual (English, Hindi) PDF reports, role-based access (Admin, Worker, Doctor) with doctor escalation workflow',
    ],
    tech: ['Python', 'scikit-learn', 'LIME', 'LangGraph', 'Gemini API', 'JWT'],
    live: 'https://clinexa-ai-three.vercel.app/',
    github: 'https://github.com/garvjain07/Clinexa-AI',
    featured: true,
  },
  {
    name: 'CrowdSnap AI',
    slug: 'crowdsnap',
    tagline: 'Attendees find their event photos with a selfie or webcam scan.',
    bullets: [
      'OpenCV + dlib face recognition with 128-d encodings stored in MongoDB',
      'FastAPI backend with JWT admin auth, background face processing, thumbnail generation, single/bulk ZIP download',
      'Consent-based multi-angle registration (MediaPipe pose estimation) and a demo mode that auto-deletes uploads after 30 minutes',
    ],
    tech: ['React', 'FastAPI', 'OpenCV', 'dlib', 'MediaPipe', 'MongoDB'],
    live: 'https://crowd-snap-ai.vercel.app/',
    github: 'https://github.com/garvjain07/Crowd-Snap-AI',
  },
  {
    name: 'Routine Planner',
    slug: 'routine-planner',
    tagline: 'Daily tasks, habit streaks, goals and analytics in one app.',
    bullets: [
      '42 REST endpoints and 7 MongoDB models using MVC architecture',
      'JWT auth with HTTP-only refresh-token cookies, bcrypt, request validation, rate limiting',
      'Recharts analytics dashboard for task categories and habit completion; deployed on Vercel with MongoDB Atlas',
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Recharts'],
    live: 'https://routine-planner-three.vercel.app/',
    github: 'https://github.com/garvjain07/Routine_Planner',
  },
  {
    name: 'Wealthify',
    slug: 'wealthify',
    tagline: 'Personal finance and budget management platform.',
    // TODO: verify with real features
    bullets: [
      'Track income and expenses in one place',
      'Set budgets to organize planned spending',
      'Review spending patterns with charts',
    ],
    tech: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Node.js', 'Express.js', 'MongoDB'],
    live: 'https://wealthify-three.vercel.app/',
    github: 'https://github.com/garvjain07/Wealthify',
  },
]

export const otherProjects = [
  {
    name: 'Stock Management System',
    description: 'Inventory and billing.',
    tech: ['Inventory', 'Billing'],
    live: 'https://stock-management-system-bice-theta.vercel.app/login',
    github: 'https://github.com/garvjain07/Stock-Management-System',
  },
  {
    name: 'PixelCraft',
    description: 'Online photo editor.',
    tech: ['Photo Editing'],
    live: 'https://pixel-craft-photo-editor.vercel.app/',
    github: 'https://github.com/garvjain07/Pixel-Craft-Photo-Editor',
  },
  {
    name: 'Currency Converter',
    description: 'Real-time exchange rates.',
    tech: ['Currency', 'Exchange Rates'],
    live: 'https://currency-converter-blue-eight.vercel.app/',
    github: 'https://github.com/garvjain07/Currency-Converter',
  },
  {
    name: 'Scientific Calculator',
    description: 'Scientific calculations in the browser.',
    tech: ['JavaScript'],
    live: 'https://scientific-calculator-xi-silk.vercel.app/',
    github: 'https://github.com/garvjain07/Scientific-Calculator',
  },
  {
    name: 'Tic-Tac-Toe',
    description: 'Minimax AI with alpha-beta pruning, 3 difficulty levels.',
    tech: ['Game AI', 'Minimax'],
    live: 'https://tic-tac-toe-chi-lilac.vercel.app/',
    github: 'https://github.com/garvjain07/Tic-Tac-Toe-Game',
  },
  {
    name: 'Rock Paper Scissors',
    description: 'A classic game against the computer.',
    tech: ['JavaScript'],
    live: 'https://rock-paper-scissor-sooty.vercel.app/',
    github: 'https://github.com/garvjain07/Rock-Paper-Scissor',
  },
]
