export const MOCK_COURSES = [
    // CSE
    { id: 'java-pro', courseTitle: 'Java Programming Masterclass', subject: 'CSE', level: 'Professional', contentDuration: '40h', thumbnail: '☕', rating: 4.8, students: 12500 },
    { id: 'python-bootcamp', courseTitle: 'Python for Data Science', subject: 'CSE', level: 'Beginner to Pro', contentDuration: '35h', thumbnail: '🐍', rating: 4.7, students: 15200 },
    { id: 'web-dev-full', courseTitle: 'Full Stack Web Development', subject: 'CSE', level: 'Intermediate', contentDuration: '50h', thumbnail: '🌐', rating: 4.9, students: 18300 },
    { id: 'dsa-algo', courseTitle: 'Data Structures & Algorithms', subject: 'CSE', level: 'Advanced', contentDuration: '60h', thumbnail: '🧮', rating: 4.6, students: 9800 },
    { id: 'os-internals', courseTitle: 'Operating Systems Internals', subject: 'CSE', level: 'Intermediate', contentDuration: '25h', thumbnail: '💻', rating: 4.5, students: 7200 },
    { id: 'dbms-sql', courseTitle: 'Database Management Systems & SQL', subject: 'CSE', level: 'Beginner', contentDuration: '30h', thumbnail: '🗄️', rating: 4.7, students: 11400 },
    { id: 'cn-security', courseTitle: 'Computer Networks & Security', subject: 'CSE', level: 'Advanced', contentDuration: '40h', thumbnail: '🔐', rating: 4.8, students: 8900 },

    // ECE
    { id: 'vlsi-design', courseTitle: 'VLSI Design & Circuit Simulation', subject: 'ECE', level: 'Advanced', contentDuration: '45h', thumbnail: '⚡', rating: 4.6, students: 5400 },
    { id: 'embedded-sys', courseTitle: 'Embedded Systems with ARM Cortex', subject: 'ECE', level: 'Intermediate', contentDuration: '30h', thumbnail: '🔌', rating: 4.5, students: 6200 },
    { id: 'analog-electronics', courseTitle: 'Analog Electronics Fundamentals', subject: 'ECE', level: 'Beginner', contentDuration: '20h', thumbnail: '📡', rating: 4.4, students: 4800 },
    { id: 'dsp-processing', courseTitle: 'Digital Signal Processing', subject: 'ECE', level: 'Advanced', contentDuration: '35h', thumbnail: '📊', rating: 4.7, students: 5100 },
    { id: 'wireless-comm', courseTitle: 'Wireless Communications & 5G', subject: 'ECE', level: 'Professional', contentDuration: '25h', thumbnail: '📶', rating: 4.8, students: 7300 },
    { id: 'micro-controllers', courseTitle: 'Microcontrollers & Applications', subject: 'ECE', level: 'Intermediate', contentDuration: '28h', thumbnail: '🎛️', rating: 4.6, students: 5900 },
    { id: 'antenna-theory', courseTitle: 'Antenna Theory & Wave Propagation', subject: 'ECE', level: 'Advanced', contentDuration: '32h', thumbnail: '📡', rating: 4.5, students: 4200 },

    // EEE
    { id: 'power-systems', courseTitle: 'Electrical Power Systems Analysis', subject: 'EEE', level: 'Professional', contentDuration: '40h', thumbnail: '⚡', rating: 4.7, students: 6800 },
    { id: 'control-systems', courseTitle: 'Control Systems Engineering', subject: 'EEE', level: 'Advanced', contentDuration: '35h', thumbnail: '🎮', rating: 4.6, students: 5600 },
    { id: 'circuit-theory', courseTitle: 'Network Analysis & Synthesis', subject: 'EEE', level: 'Beginner', contentDuration: '25h', thumbnail: '🔋', rating: 4.5, students: 4900 },
    { id: 'electric-drives', courseTitle: 'Electric Drives & Traction', subject: 'EEE', level: 'Intermediate', contentDuration: '30h', thumbnail: '🚂', rating: 4.4, students: 3800 },
    { id: 'renewable-energy', courseTitle: 'Renewable Energy Systems', subject: 'EEE', level: 'Professional', contentDuration: '20h', thumbnail: '🌞', rating: 4.8, students: 8200 },
    { id: 'power-electronics', courseTitle: 'Power Electronics Converters', subject: 'EEE', level: 'Advanced', contentDuration: '38h', thumbnail: '🔌', rating: 4.6, students: 5300 },
    { id: 'smart-grids', courseTitle: 'Smart Grids & Microgrids', subject: 'EEE', level: 'Intermediate', contentDuration: '22h', thumbnail: '🏙️', rating: 4.7, students: 6100 },

    // Civil
    { id: 'struct-eng', courseTitle: 'Structural Engineering & Analysis', subject: 'Civil', level: 'Professional', contentDuration: '50h', thumbnail: '🏗️', rating: 4.7, students: 7400 },
    { id: 'autocad-civil', courseTitle: 'AutoCAD for Civil Engineers', subject: 'Civil', level: 'Intermediate', contentDuration: '20h', thumbnail: '📐', rating: 4.8, students: 9200 },
    { id: 'fluid-mech', courseTitle: 'Fluid Mechanics & Hydraulics', subject: 'Civil', level: 'Beginner', contentDuration: '30h', thumbnail: '💧', rating: 4.5, students: 5800 },
    { id: 'construction-mgmt', courseTitle: 'Construction Project Management', subject: 'Civil', level: 'Professional', contentDuration: '40h', thumbnail: '👷', rating: 4.6, students: 6700 },
    { id: 'geotech-eng', courseTitle: 'Geotechnical Engineering', subject: 'Civil', level: 'Advanced', contentDuration: '35h', thumbnail: '⛏️', rating: 4.4, students: 4600 },
    { id: 'transpo-eng', courseTitle: 'Transportation Engineering', subject: 'Civil', level: 'Intermediate', contentDuration: '28h', thumbnail: '🚗', rating: 4.5, students: 5200 },
    { id: 'env-eng', courseTitle: 'Environmental Engineering', subject: 'Civil', level: 'Beginner', contentDuration: '25h', thumbnail: '🌍', rating: 4.6, students: 6300 },

    // Mechanical
    { id: 'thermodynamics', courseTitle: 'Engineering Thermodynamics', subject: 'Mechanical', level: 'Beginner', contentDuration: '35h', thumbnail: '🔥', rating: 4.5, students: 7100 },
    { id: 'robotics-auto', courseTitle: 'Robotics & Automation', subject: 'Mechanical', level: 'Advanced', contentDuration: '40h', thumbnail: '🤖', rating: 4.9, students: 10500 },
    { id: 'catia-design', courseTitle: 'CATIA V5 Mechanical Design', subject: 'Mechanical', level: 'Intermediate', contentDuration: '25h', thumbnail: '🔧', rating: 4.7, students: 8300 },
    { id: 'fea-ansys', courseTitle: 'Finite Element Analysis (ANSYS)', subject: 'Mechanical', level: 'Advanced', contentDuration: '45h', thumbnail: '📊', rating: 4.6, students: 6900 },
    { id: 'fluid-dynamics', courseTitle: 'Computational Fluid Dynamics', subject: 'Mechanical', level: 'Professional', contentDuration: '50h', thumbnail: '🌊', rating: 4.8, students: 7800 },
    { id: 'auto-eng', courseTitle: 'Automobile Engineering Fundamentals', subject: 'Mechanical', level: 'Intermediate', contentDuration: '30h', thumbnail: '🚙', rating: 4.7, students: 9600 },
    { id: 'material-science', courseTitle: 'Material Science & Metallurgy', subject: 'Mechanical', level: 'Beginner', contentDuration: '28h', thumbnail: '⚙️', rating: 4.5, students: 6400 },

    // AIML
    { id: 'deep-learning', courseTitle: 'Deep Learning with TensorFlow', subject: 'AIML', level: 'Advanced', contentDuration: '45h', thumbnail: '🧠', rating: 4.9, students: 14200 },
    { id: 'nlp-mastery', courseTitle: 'Natural Language Processing (NLP)', subject: 'AIML', level: 'Professional', contentDuration: '30h', thumbnail: '💬', rating: 4.8, students: 11800 },
    { id: 'cv-basics', courseTitle: 'Computer Vision Fundamentals', subject: 'AIML', level: 'Intermediate', contentDuration: '25h', thumbnail: '👁️', rating: 4.7, students: 10300 },
    { id: 'gen-ai', courseTitle: 'Generative AI & LLMs', subject: 'AIML', level: 'Professional', contentDuration: '20h', thumbnail: '✨', rating: 4.9, students: 16700 },
    { id: 'rl-agents', courseTitle: 'Reinforcement Learning Agents', subject: 'AIML', level: 'Advanced', contentDuration: '40h', thumbnail: '🎯', rating: 4.6, students: 8900 },
    { id: 'data-mining', courseTitle: 'Data Mining & Warehousing', subject: 'AIML', level: 'Intermediate', contentDuration: '35h', thumbnail: '⛏️', rating: 4.7, students: 9700 },
    { id: 'ai-ethics', courseTitle: 'Ethics in AI & Data Privacy', subject: 'AIML', level: 'Beginner', contentDuration: '10h', thumbnail: '⚖️', rating: 4.8, students: 12100 },

    // Management
    { id: 'digital-marketing', courseTitle: 'Digital Marketing Strategy via AI', subject: 'Management', level: 'Professional', contentDuration: '20h', thumbnail: '📱', rating: 4.7, students: 13400 },
    { id: 'bda-sales', courseTitle: 'Business Development & Sales', subject: 'Management', level: 'Beginner', contentDuration: '15h', thumbnail: '💼', rating: 4.6, students: 10800 },
    { id: 'seo-mastery', courseTitle: 'SEO & Content Marketing', subject: 'Management', level: 'Intermediate', contentDuration: '12h', thumbnail: '🔍', rating: 4.8, students: 11900 },
    { id: 'brand-mgmt', courseTitle: 'Brand Management & Communication', subject: 'Management', level: 'Intermediate', contentDuration: '18h', thumbnail: '🎨', rating: 4.5, students: 9200 },
    { id: 'consumer-behavior', courseTitle: 'Consumer Behavior Analytics', subject: 'Management', level: 'Advanced', contentDuration: '22h', thumbnail: '📊', rating: 4.6, students: 8700 },
    { id: 'entrepreneurship', courseTitle: 'Entrepreneurship 101', subject: 'Management', level: 'Beginner', contentDuration: '25h', thumbnail: '🚀', rating: 4.9, students: 15600 },
    { id: 'strategic-mgmt', courseTitle: 'Strategic Management & Leadership', subject: 'Management', level: 'Professional', contentDuration: '30h', thumbnail: '👔', rating: 4.7, students: 12300 },
];
