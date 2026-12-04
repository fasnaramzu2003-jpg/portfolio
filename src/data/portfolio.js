export const profile = {
  name: 'Fasna Fathima',
  role: 'Full-Stack Developer | Generative AI',
  typedRoles: [
    'Full-Stack Developer',
    'Generative AI Developer',
    'Python Developer',
    'RAG & LLM Applications Builder',
  ],
  tagline:
    'I build full-stack web apps and Generative AI products with Python, React, Django and LangChain.',
  status: 'Open to entry-level Full-Stack Developer roles',
  location: 'Thiruvananthapuram, Kerala',
  availability: 'Open to entry-level oppertunities and freelance work',
  email: 'fasnaramzu2003@gmail.com',
  phone: '+91 8547469323',
  linkedin: 'https://linkedin.com/in/fasna-fathima-236600255',
  github: 'https://github.com/fasnaramzu2003-jpg',
  cv: '/Fasna_Fathima_CV.pdf',
  about: [
    'Full-Stack Developer and B.Tech Computer Science graduate (KTU, 2026) with a focus on Generative AI applications.',
    'I design and deploy end-to-end solutions using Python, Django REST Framework and React, and I build LLM-powered features with LangChain, FAISS vector search and the Groq API.',
    'Selected work includes a RAG-based PDF question-answering application and an agricultural platform with a bilingual (English and Malayalam) AI assistant, both deployed live.',
    'I am seeking an entry-level Full-Stack Developer role in Technopark, Thiruvananthapuram.',
  ],
}

export const stats = [
  { value: '4', label: 'Projects Built' },
  { value: '3', label: 'Live Deployments' },
  { value: '4', label: 'Certifications' },
]

export const skills = [
  {
    group: 'Generative AI',
    items: ['Generative AI', 'LLMs', 'Prompt Engineering', 'RAG', 'Machine Learning', 'Federated Learning'],
  },
  {
    group: 'AI Frameworks & Tools',
    items: ['LangChain', 'PyTorch', 'TensorFlow', 'Vector Databases', 'FAISS', 'Groq AI API'],
  },
  {
    group: 'Languages',
    items: ['Python', 'JavaScript', 'SQL'],
  },
  {
    group: 'Full-Stack',
    items: ['React.js', 'Django', 'Django REST Framework', 'REST APIs', 'HTML5', 'CSS3'],
  },
  {
    group: 'Databases & Libraries',
    items: ['PostgreSQL', 'MySQL', 'Pandas', 'NumPy'],
  },
  {
    group: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Render', 'Vercel'],
  },
]

export const projects = [
  {
    title: 'AskYourPDF',
    subtitle: 'RAG-Powered PDF Question Answering App',
    year: '2026',
    category: 'Generative AI',
    description:
      'A full-stack Generative AI web app where users upload PDF documents and ask questions about their content, answered by an LLM using RAG.',
    highlights: [
      'Extracts and processes PDF content for retrieval',
      'LangChain pipeline with FAISS vector search and Jina AI embeddings',
      'Context-aware answers generated through the Groq API',
      'Secure user authentication and REST APIs',
    ],
    tech: ['Python', 'Django REST Framework', 'React.js', 'LangChain', 'FAISS', 'Jina AI', 'Groq API'],
    live: 'https://askyourpdf-final.vercel.app',
    github: 'https://github.com/fasnaramzu2003-jpg/AskYourPDF-Final',
    demo: 'https://www.linkedin.com/posts/fasna-fathima-236600255_python-django-reactjs-activity-7528792907798155264-Kf8g?utm_source=social_share_video_v2&utm_medium=android_app&rcm=ACoAAD7qWUoB4_Bt3vCfbaUz1QTuwfTyMqbkhHs&utm_campaign=copy_link',
  },
  {
    title: 'KrishiConnect AI',
    subtitle: "AI-Powered Agricultural Platform for Kerala's Farmers",
    year: '2026',
    category: 'Full-Stack + AI',
    description:
      'A full-stack platform that brings farmers, buyers and agricultural experts together in one place, built as a self-initiated learning project.',
    highlights: [
      'AI farming assistant in English and Malayalam',
      'Crop health check from a leaf photo',
      'Farm and crop records, marketplace with group selling',
      'Market price trends (demo data) and community Q&A with notifications',
    ],
    tech: ['React', 'Django REST Framework', 'PostgreSQL', 'Groq AI', 'Cloudinary', 'Render', 'Vercel'],
    live: 'https://krishiconnect-fawn.vercel.app',
    github: 'https://github.com/fasnaramzu2003-jpg/krishiconnect',
    demo: 'https://www.linkedin.com/posts/fasna-fathima-236600255_kerala-agritech-react-activity-7533561352959782912-Et-c?utm_source=share&utm_medium=member_android&rcm=ACoAAD7qWUoB4_Bt3vCfbaUz1QTuwfTyMqbkhHs',
  },
  {
    title: 'Heart Disease Prediction',
    subtitle: 'Using Federated Learning',
    year: '2025 – 2026',
    category: 'Machine Learning',
    description:
      'An academic project that predicts heart disease with models trained across decentralized clients, so raw patient data is never shared.',
    highlights: [
      'Data preprocessing, model training and evaluation',
      'Compared centralized and federated model performance',
      'Implemented with PyTorch and TensorFlow',
    ],
    tech: ['Python', 'Federated Learning', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy'],
    
  },
  {
    title: 'EduManage',
    subtitle: 'Full-Stack School Management System',
    year: '2026',
    category: 'Full-Stack',
    description:
      'A complete school management system built from scratch, connecting a Django REST backend with a modern React frontend.',
    highlights: [
      'Full CRUD for students, teachers, courses and attendance',
      'Dynamic dashboard with real-time data and Recharts analytics',
      'Relational database design with foreign keys',
      'PostgreSQL in production, deployed on Vercel and Render',
    ],
    tech: ['Python', 'Django REST Framework', 'React.js', 'Recharts', 'PostgreSQL', 'Vercel', 'Render'],
    live: 'https://edu-manage-full-stack.vercel.app',
    github: 'https://github.com/fasnaramzu2003-jpg/EduManage-FullStack',
    demo: 'https://www.linkedin.com/posts/fasna-fathima-236600255_fullstackdeveloper-python-django-activity-7525611795366076416-bP3E?utm_source=social_share_video_v2&utm_medium=android_app&rcm=ACoAAD7qWUoB4_Bt3vCfbaUz1QTuwfTyMqbkhHs&utm_campaign=copy_link',
  },
]

export const education = {
  degree: 'B.Tech in Computer Science and Engineering',
  college: 'College of Engineering, Attingal',
  university: 'APJ Abdul Kalam Technological University (KTU)',
  years: '2022 – 26',
  cgpa: '7.33/10',
  note: 'No Active Backlogs'
}



export const certifications = [
  { title: 'Generative AI Foundations: IT Integration with Generative AI', issuer: 'Infosys Springboard', date: 'Nov 2026' },
  { title: 'Full-Stack Web Development with Django and Angular 8', issuer: 'Infosys Springboard', date: 'Nov 2026' },
  { title: 'Beginning Frontend Development with React', issuer: 'Infosys Springboard', date: 'Nov 2026' },
  { title: 'Begin Python Programming in 7 Days', issuer: 'Infosys Springboard', date: 'Oct 2026' },
]

export const languages = ['English', 'Malayalam']
