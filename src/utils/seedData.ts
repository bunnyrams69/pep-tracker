import type { AppState } from '../types/store';

export const getInitialState = (): AppState => {
  const planStartDate = '2026-07-01';
  const graduationDate = '2028-04-30';

  return {
    planStartDate,
    graduationDate,
    dailyStreak: 0,
    lastCheckInDate: null,
    leetcodeTarget: 400,
    phases: [
      {
        id: 1,
        title: 'Phase 1 (Months 1-6)',
        subtitle: 'Foundation & Basic Projects',
        deadline: '2026-12-31',
        completed: false,
        items: [
          { id: 'p1_1', text: 'Python fundamentals', checked: false },
          { id: 'p1_2', text: 'Git & Github usage', checked: false },
          { id: 'p1_3', text: 'SQL basics', checked: false },
          { id: 'p1_4', text: 'Rebuild Diabetes RAG Chatbot by hand', checked: false },
          { id: 'p1_5', text: '80-100 LeetCode Easy solved', checked: false }
        ]
      },
      {
        id: 2,
        title: 'Phase 2 (Months 7-12)',
        subtitle: 'Core DSA & AI Architecture',
        deadline: '2027-06-30',
        completed: false,
        items: [
          { id: 'p2_1', text: 'LeetCode Medium practice (50+ problems)', checked: false },
          { id: 'p2_2', text: 'LLM & Transformer core concepts', checked: false },
          { id: 'p2_3', text: 'JS/TS fundamentals & async coding', checked: false },
          { id: 'p2_4', text: 'Clean up GitHub portfolio & repos', checked: false }
        ]
      },
      {
        id: 3,
        title: 'Phase 3 (Months 13-18)',
        subtitle: 'Advanced Prep & Production AI',
        deadline: '2027-12-31',
        completed: false,
        items: [
          { id: 'p3_1', text: 'Heavier mediums + intro hards Leetcode problems', checked: false },
          { id: 'p3_2', text: 'Light system design principles & patterns', checked: false },
          { id: 'p3_3', text: 'One new AI project built fully by hand', checked: false },
          { id: 'p3_4', text: 'Resume rewrite with metrics + link validations', checked: false }
        ]
      },
      {
        id: 4,
        title: 'Phase 4 (Months 19-24)',
        subtitle: 'Applications & Interviews',
        deadline: '2028-04-30',
        completed: false,
        items: [
          { id: 'p4_1', text: 'Conduct mock interviews (10+ sessions)', checked: false },
          { id: 'p4_2', text: 'Off-campus OA (Online Assessment) applications', checked: false },
          { id: 'p4_3', text: 'Referral outreach on LinkedIn & communities', checked: false }
        ]
      }
    ],
    topics: [
      {
        id: 't_python',
        name: 'Python',
        resources: [
          { id: 'r_python_1', name: 'CS50P', url: 'https://cs50.harvard.edu/python/' },
          { id: 'r_python_2', name: 'freeCodeCamp Python', url: 'https://www.youtube.com/watch?v=rfscVS0vtbw' }
        ],
        subtopics: [
          { id: 's_python_1', name: 'Variables & Data Types', checked: false },
          { id: 's_python_2', name: 'Control Flow (if/else)', checked: false },
          { id: 's_python_3', name: 'Loops (for/while)', checked: false },
          { id: 's_python_4', name: 'Functions & Scope', checked: false },
          { id: 's_python_5', name: 'File Handling & OOP Basics', checked: false },
          { id: 's_python_6', name: 'Exception Handling', checked: false },
          { id: 's_python_7', name: 'Virtual Environments & pip', checked: false }
        ]
      },
      {
        id: 't_dsa',
        name: 'DSA',
        resources: [
          { id: 'r_dsa_1', name: "Striver's A2Z", url: 'https://takeuforward.org/strivers-a2z-dsa-course-sheet-challenge/' },
          { id: 'r_dsa_2', name: 'NeetCode', url: 'https://neetcode.io/practice' },
          { id: 'r_dsa_3', name: 'LeetCode', url: 'https://leetcode.com/' }
        ],
        subtopics: [
          { id: 's_dsa_1', name: 'Arrays & Strings', checked: false },
          { id: 's_dsa_2', name: 'Hashmaps', checked: false },
          { id: 's_dsa_3', name: 'Linked Lists', checked: false },
          { id: 's_dsa_4', name: 'Stacks & Queues', checked: false },
          { id: 's_dsa_5', name: 'Trees & Graphs', checked: false },
          { id: 's_dsa_6', name: 'Heaps & Priority Queues', checked: false },
          { id: 's_dsa_7', name: 'Two-pointers & Sliding Window', checked: false },
          { id: 's_dsa_8', name: 'Binary Search', checked: false },
          { id: 's_dsa_9', name: 'Recursion & Backtracking', checked: false },
          { id: 's_dsa_10', name: 'BFS & DFS', checked: false },
          { id: 's_dsa_11', name: 'Dynamic Programming & Greedy', checked: false },
          { id: 's_dsa_12', name: 'Big-O Complexity Analysis', checked: false }
        ]
      },
      {
        id: 't_cs_fundamentals',
        name: 'CS Fundamentals',
        resources: [
          { id: 'r_cs_1', name: 'Gate Smashers', url: 'https://www.youtube.com/@GateSmashers' },
          { id: 'r_cs_2', name: 'NeSo Academy', url: 'https://www.youtube.com/@nesoacademy' }
        ],
        subtopics: [
          { id: 's_cs_1', name: 'Object Oriented Programming (OOP)', checked: false },
          { id: 's_cs_2', name: 'Database Management Systems (DBMS)', checked: false },
          { id: 's_cs_3', name: 'Operating Systems (OS)', checked: false },
          { id: 's_cs_4', name: 'Computer Networks', checked: false }
        ]
      },
      {
        id: 't_sql',
        name: 'SQL',
        resources: [
          { id: 'r_sql_1', name: 'SQLZoo', url: 'https://sqlzoo.net/' },
          { id: 'r_sql_2', name: 'Mode SQL Tutorial', url: 'https://mode.com/sql-tutorial/' },
          { id: 'r_sql_3', name: 'LeetCode SQL', url: 'https://leetcode.com/studyplan/30-days-of-sql/' }
        ],
        subtopics: [
          { id: 's_sql_1', name: 'SQL Joins & Unions', checked: false },
          { id: 's_sql_2', name: 'Subqueries & Nested Queries', checked: false },
          { id: 's_sql_3', name: 'Schema Design & Normalization', checked: false },
          { id: 's_sql_4', name: 'Postgres specific syntax & optimization', checked: false }
        ]
      },
      {
        id: 't_git',
        name: 'Git',
        resources: [
          { id: 'r_git_1', name: 'Learn Git Branching', url: 'https://learngitbranching.js.org/' },
          { id: 'r_git_2', name: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' }
        ],
        subtopics: [
          { id: 's_git_1', name: 'Branching & Merging', checked: false },
          { id: 's_git_2', name: 'Rebasing & Cherry-picking', checked: false },
          { id: 's_git_3', name: 'Pull Request & Git Flow workflow', checked: false }
        ]
      },
      {
        id: 't_js_ts',
        name: 'JavaScript/TypeScript',
        resources: [
          { id: 'r_js_ts_1', name: 'javascript.info', url: 'https://javascript.info/' },
          { id: 'r_js_ts_2', name: 'TS Handbook', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
          { id: 'r_js_ts_3', name: 'The Odin Project', url: 'https://www.theodinproject.com/' }
        ],
        subtopics: [
          { id: 's_js_ts_1', name: 'Closures & Scope', checked: false },
          { id: 's_js_ts_2', name: 'Async/Await & Promises', checked: false },
          { id: 's_js_ts_3', name: 'Event Loop & Concurrency', checked: false },
          { id: 's_js_ts_4', name: 'TypeScript Types & Interfaces', checked: false }
        ]
      },
      {
        id: 't_react',
        name: 'React',
        resources: [
          { id: 'r_react_1', name: 'react.dev', url: 'https://react.dev/' },
          { id: 'r_react_2', name: 'The Odin Project React', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/react' }
        ],
        subtopics: [
          { id: 's_react_1', name: 'Component Lifecycle', checked: false },
          { id: 's_react_2', name: 'Hooks (useState, useEffect, useContext, useMemo)', checked: false },
          { id: 's_react_3', name: 'Props vs State', checked: false }
        ]
      },
      {
        id: 't_llm_ai',
        name: 'LLM/AI Systems',
        resources: [
          { id: 'r_llm_hf', name: 'Hugging Face NLP', url: 'https://huggingface.co/learn/nlp-course/' },
          { id: 'r_llm_lc', name: 'LangChain Docs', url: 'https://python.langchain.com/' },
          { id: 'r_llm_li', name: 'LlamaIndex Docs', url: 'https://docs.llamaindex.ai/' },
          { id: 'r_llm_pe', name: 'DAIR.AI Prompt Guide', url: 'https://www.promptingguide.ai/' },
          { id: 'r_llm_fa', name: 'fast.ai DL Course', url: 'https://course.fast.ai/' },
          { id: 'r_llm_aw', name: 'Awesome-LLM-Apps', url: 'https://github.com/quinlab/Awesome-LLM-Apps' },
          { id: 'r_llm_1', name: 'Karpathy (Zero to Hero)', url: 'https://karpathy.ai/zero-to-hero.html' },
          { id: 'r_llm_2', name: '3Blue1Brown (Transformers)', url: 'https://www.3blue1brown.com/lessons/transformers' },
          { id: 'r_llm_4', name: 'Anthropic Academy', url: 'https://academy.anthropic.com/' }
        ],
        subtopics: [
          { id: 's_llm_1', name: 'Transformers & Self-Attention', checked: false },
          { id: 's_llm_2', name: 'Embeddings & Vector Spaces', checked: false },
          { id: 's_llm_3', name: 'RAG Architecture (Retrieval-Augmented)', checked: false },
          { id: 's_llm_4', name: 'Prompting vs Fine-tuning vs RAG', checked: false },
          { id: 's_llm_5', name: 'Vector DBs (Pinecone, Chroma, Milvus)', checked: false },
          { id: 's_llm_6', name: 'Tool-calling & Agents', checked: false }
        ]
      },
      {
        id: 't_apis_backend',
        name: 'APIs & Backend',
        resources: [
          { id: 'r_api_1', name: 'FastAPI docs', url: 'https://fastapi.tiangolo.com/' },
          { id: 'r_api_2', name: 'freeCodeCamp Backend', url: 'https://www.freecodecamp.org/' },
          { id: 'r_api_3', name: 'The Odin Project Node', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs' }
        ],
        subtopics: [
          { id: 's_api_1', name: 'REST APIs & CRUD', checked: false },
          { id: 's_api_2', name: 'Authentication (JWT, OAuth)', checked: false },
          { id: 's_api_3', name: 'Webhooks & Message Queues', checked: false }
        ]
      },
      {
        id: 't_sys_design',
        name: 'System Design',
        resources: [
          { id: 'r_sys_1', name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer' },
          { id: 'r_sys_2', name: 'ByteByteGo', url: 'https://bytebytego.com/' }
        ],
        subtopics: [
          { id: 's_sys_1', name: 'Caching (Redis, Memcached)', checked: false },
          { id: 's_sys_2', name: 'Rate Limiting Algorithms', checked: false },
          { id: 's_sys_3', name: 'Scaling & Load Balancing', checked: false },
          { id: 's_sys_4', name: 'Vocabulary & System Architecture', checked: false }
        ]
      }
    ],
    leetcodeProblems: [],
    timeLogs: [],
    resume: {
      addLinksChecked: false,
      addLinksNotes: '',
      metricsChecked: false,
      metricsNotes: '',
      objectiveChecked: false,
      objectiveNotes: '',
      clientProjects: [
        { id: 'res_p1', name: 'Cold email system (AI personalization)', checked: false, notes: '' },
        { id: 'res_p2', name: 'Kannada TTS pipeline (Deep learning)', checked: false, notes: '' },
        { id: 'res_p3', name: 'RAG chatbots for local businesses', checked: false, notes: '' }
      ]
    },
    applications: [
      { id: 'a1', company: 'Google DeepMind India', category: 'AI/Automation', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a2', company: 'Microsoft India', category: 'MAANG', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a3', company: 'Amazon AWS India', category: 'MAANG', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a4', company: 'Salesforce India', category: 'MAANG', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a5', company: 'Infosys', category: 'Service-Based', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a6', company: 'TCS', category: 'Service-Based', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a7', company: 'Genpact', category: 'AI/Automation', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a8', company: 'EinNel Technologies', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a9', company: 'Datamatics', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a10', company: 'Zensar', category: 'Service-Based', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a11', company: 'Phygital Insights', category: 'AI/Automation', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a12', company: 'Caterpillar', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a13', company: 'KLA', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a14', company: 'FOXO', category: 'AI/Automation', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a15', company: 'Fusemachines', category: 'AI/Automation', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a16', company: 'WebLineIndia', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' },
      { id: 'a17', company: 'Cyber Infrastructure (CIS)', category: 'Core CSE', status: 'Wishlist', dateApplied: '', notes: '' }
    ],
    dailyStudyLogs: []
  };
};
