export interface Question {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
}

export interface Quiz {
    id: string;
    title: string;
    questions: Question[];
}

export interface Course {
    id: string;
    title: string;
    description: string;
    category: string;
    thumbnail: string;
    videoUrl: string;
    notes: string;
    quiz: Quiz;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    duration: string;
    instructor: string;
}

export const categories = [
    "All",
    "Web Development",
    "Data Science",
    "Mobile Dev",
    "AI & ML",
    "Cybersecurity",
    "Cloud Computing",
];

export const courses: Course[] = [
    {
        id: "web-fundamentals",
        title: "Web Development Fundamentals",
        description:
            "Master HTML, CSS, and JavaScript from scratch. Build responsive, modern websites with hands-on projects and real-world examples.",
        category: "Web Development",
        thumbnail:
            "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=UB1O30fR-EE",
        notes: `# Web Development Fundamentals

## HTML Basics
HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page semantically.

### Key Concepts
- **Elements & Tags**: Building blocks of HTML pages
- **Attributes**: Provide additional information about elements
- **Semantic HTML**: Using meaningful tags like \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`

## CSS Styling
CSS (Cascading Style Sheets) controls the visual presentation of HTML elements.

### Core Topics
- **Selectors**: Target specific elements to style
- **Box Model**: Understanding margin, border, padding, and content
- **Flexbox & Grid**: Modern layout techniques
- **Responsive Design**: Media queries and fluid layouts

## JavaScript Essentials
JavaScript adds interactivity and dynamic behavior to web pages.

### Fundamentals
- Variables, data types, and operators
- Functions and scope
- DOM manipulation
- Event handling
- Async programming with Promises and async/await`,
        quiz: {
            id: "quiz-web-fundamentals",
            title: "Web Development Fundamentals Quiz",
            questions: [
                {
                    id: "q1",
                    question: "What does HTML stand for?",
                    options: [
                        "Hyper Text Markup Language",
                        "High Tech Modern Language",
                        "Hyper Transfer Markup Language",
                        "Home Tool Markup Language",
                    ],
                    correctIndex: 0,
                },
                {
                    id: "q2",
                    question: "Which CSS property is used to change text color?",
                    options: ["font-color", "text-color", "color", "foreground"],
                    correctIndex: 2,
                },
                {
                    id: "q3",
                    question: "What is the correct way to declare a variable in modern JavaScript?",
                    options: ["var x = 5", "let x = 5", "variable x = 5", "int x = 5"],
                    correctIndex: 1,
                },
                {
                    id: "q4",
                    question: "Which HTML element is used for the largest heading?",
                    options: ["<heading>", "<h6>", "<head>", "<h1>"],
                    correctIndex: 3,
                },
                {
                    id: "q5",
                    question: "What does CSS stand for?",
                    options: [
                        "Computer Style Sheets",
                        "Cascading Style Sheets",
                        "Creative Style System",
                        "Colorful Style Sheets",
                    ],
                    correctIndex: 1,
                },
            ],
        },
        difficulty: "Beginner",
        duration: "8 hours",
        instructor: "Sarah Chen",
    },
    {
        id: "python-data-science",
        title: "Python for Data Science",
        description:
            "Learn Python programming with a focus on data analysis, visualization, and machine learning fundamentals using pandas, numpy, and matplotlib.",
        category: "Data Science",
        thumbnail:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=LHBE6Q9XlzI",
        notes: `# Python for Data Science

## Python Basics
Python is a versatile, beginner-friendly programming language widely used in data science.

### Getting Started
- Installing Python and Jupyter Notebook
- Variables, data types, and operators
- Control flow: if/else, loops
- Functions and modules

## NumPy
NumPy is the fundamental package for scientific computing in Python.

### Key Features
- N-dimensional arrays
- Mathematical functions
- Linear algebra operations
- Random number generation

## Pandas
Pandas provides high-performance data structures for data analysis.

### Core Concepts
- DataFrames and Series
- Data loading (CSV, Excel, SQL)
- Data cleaning and transformation
- Grouping and aggregation

## Data Visualization
Visualizing data is crucial for understanding patterns and communicating insights.

### Libraries
- **Matplotlib**: Foundation plotting library
- **Seaborn**: Statistical data visualization
- **Plotly**: Interactive visualizations`,
        quiz: {
            id: "quiz-python-ds",
            title: "Python Data Science Quiz",
            questions: [
                {
                    id: "q1",
                    question: "Which library is used for numerical computing in Python?",
                    options: ["pandas", "numpy", "matplotlib", "scikit-learn"],
                    correctIndex: 1,
                },
                {
                    id: "q2",
                    question: "What is a DataFrame in pandas?",
                    options: [
                        "A type of chart",
                        "A 2D labeled data structure",
                        "A database connection",
                        "A Python function",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q3",
                    question: "Which function reads a CSV file in pandas?",
                    options: ["pd.load_csv()", "pd.read_csv()", "pd.open_csv()", "pd.import_csv()"],
                    correctIndex: 1,
                },
                {
                    id: "q4",
                    question: "What does the .shape attribute return?",
                    options: [
                        "Data types of columns",
                        "First 5 rows",
                        "Number of rows and columns",
                        "Column names",
                    ],
                    correctIndex: 2,
                },
                {
                    id: "q5",
                    question: "Which library creates interactive plots?",
                    options: ["matplotlib", "seaborn", "plotly", "numpy"],
                    correctIndex: 2,
                },
            ],
        },
        difficulty: "Intermediate",
        duration: "12 hours",
        instructor: "Dr. James Ochieng",
    },
    {
        id: "react-native-mobile",
        title: "React Native Mobile Development",
        description:
            "Build cross-platform mobile apps with React Native. Learn component design, navigation, state management, and native APIs.",
        category: "Mobile Dev",
        thumbnail:
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=0-S5a0eXPoc",
        notes: `# React Native Mobile Development

## Introduction
React Native lets you build mobile apps using JavaScript and React. Write once, run on both iOS and Android.

### Why React Native?
- Cross-platform development
- Hot reloading for fast development
- Large community and ecosystem
- Native performance

## Core Concepts

### Components
- View, Text, Image, ScrollView
- TouchableOpacity, Pressable
- FlatList for efficient lists
- Custom components

### Styling
- StyleSheet API
- Flexbox layout (default)
- Platform-specific styles
- Responsive dimensions

### Navigation
- React Navigation library
- Stack, Tab, and Drawer navigators
- Deep linking
- Navigation state management

## State Management
- useState and useReducer hooks
- Context API for global state
- Redux or Zustand for complex apps
- AsyncStorage for persistence`,
        quiz: {
            id: "quiz-react-native",
            title: "React Native Quiz",
            questions: [
                {
                    id: "q1",
                    question: "What language does React Native use?",
                    options: ["Swift", "Kotlin", "JavaScript", "Dart"],
                    correctIndex: 2,
                },
                {
                    id: "q2",
                    question: "Which component is used for scrollable lists?",
                    options: ["ScrollView", "ListView", "FlatList", "RecyclerView"],
                    correctIndex: 2,
                },
                {
                    id: "q3",
                    question: "What is the default layout system in React Native?",
                    options: ["Grid", "Float", "Flexbox", "Absolute"],
                    correctIndex: 2,
                },
                {
                    id: "q4",
                    question: "Which library handles navigation in React Native?",
                    options: [
                        "React Router",
                        "React Navigation",
                        "Native Navigator",
                        "Expo Router only",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q5",
                    question: "What is used for local data persistence?",
                    options: ["localStorage", "AsyncStorage", "SQLite only", "SharedPreferences"],
                    correctIndex: 1,
                },
            ],
        },
        difficulty: "Intermediate",
        duration: "10 hours",
        instructor: "Maria Gonzalez",
    },
    {
        id: "intro-to-ai",
        title: "Introduction to Artificial Intelligence",
        description:
            "Explore the foundations of AI including neural networks, natural language processing, computer vision, and modern AI applications.",
        category: "AI & ML",
        thumbnail:
            "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=JMUxmLyrhSk",
        notes: `# Introduction to Artificial Intelligence

## What is AI?
Artificial Intelligence is the simulation of human intelligence by machines, especially computer systems.

### Types of AI
- **Narrow AI**: Designed for specific tasks (e.g., Siri, chess engines)
- **General AI**: Hypothetical AI with human-like reasoning
- **Super AI**: Hypothetical AI surpassing human intelligence

## Machine Learning
ML is a subset of AI that enables systems to learn from data.

### Approaches
- **Supervised Learning**: Learning from labeled data
- **Unsupervised Learning**: Finding patterns in unlabeled data
- **Reinforcement Learning**: Learning through rewards and penalties

## Neural Networks
Inspired by biological neural networks in the brain.

### Architecture
- Input layer, hidden layers, output layer
- Activation functions (ReLU, Sigmoid, Softmax)
- Backpropagation and gradient descent
- Deep learning with multiple layers

## Modern AI Applications
- ChatGPT and language models
- DALL-E and image generation
- Self-driving vehicles
- Medical diagnosis
- Recommendation systems`,
        quiz: {
            id: "quiz-intro-ai",
            title: "Introduction to AI Quiz",
            questions: [
                {
                    id: "q1",
                    question: "What type of AI is designed for specific tasks?",
                    options: ["General AI", "Super AI", "Narrow AI", "Universal AI"],
                    correctIndex: 2,
                },
                {
                    id: "q2",
                    question: "What is supervised learning?",
                    options: [
                        "Learning without data",
                        "Learning from labeled data",
                        "Learning from rewards",
                        "Learning from unlabeled data",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q3",
                    question: "Which is an activation function used in neural networks?",
                    options: ["MAX", "ReLU", "SORT", "FILTER"],
                    correctIndex: 1,
                },
                {
                    id: "q4",
                    question: "What does backpropagation do?",
                    options: [
                        "Generates new data",
                        "Updates weights to minimize error",
                        "Creates new layers",
                        "Removes inactive neurons",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q5",
                    question: "Which is NOT a type of machine learning?",
                    options: [
                        "Supervised",
                        "Unsupervised",
                        "Reinforcement",
                        "Deterministic",
                    ],
                    correctIndex: 3,
                },
            ],
        },
        difficulty: "Beginner",
        duration: "6 hours",
        instructor: "Prof. Amara Diallo",
    },
    {
        id: "cybersecurity-essentials",
        title: "Cybersecurity Essentials",
        description:
            "Understand cybersecurity threats, defense strategies, encryption, network security, and ethical hacking fundamentals.",
        category: "Cybersecurity",
        thumbnail:
            "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=hXSFdwIOfnE",
        notes: `# Cybersecurity Essentials

## Introduction
Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks.

### Why It Matters
- Growing number of cyber threats
- Data breaches cost millions
- Protecting privacy and trust
- Legal and compliance requirements

## Common Threats
- **Phishing**: Deceptive emails/messages to steal data
- **Malware**: Viruses, worms, trojans, ransomware
- **SQL Injection**: Attacking databases through input fields
- **DDoS**: Overwhelming servers with traffic
- **Man-in-the-Middle**: Intercepting communications

## Encryption
Encryption converts data into a coded format to prevent unauthorized access.

### Types
- **Symmetric**: Same key for encryption/decryption (AES)
- **Asymmetric**: Public/private key pairs (RSA)
- **Hashing**: One-way conversion (SHA-256)

## Network Security
- Firewalls and IDS/IPS
- VPNs and secure tunneling
- Wi-Fi security (WPA3)
- Zero Trust Architecture

## Ethical Hacking
- Penetration testing methodology
- OWASP Top 10 vulnerabilities
- Bug bounty programs
- Responsible disclosure`,
        quiz: {
            id: "quiz-cybersecurity",
            title: "Cybersecurity Essentials Quiz",
            questions: [
                {
                    id: "q1",
                    question: "What is phishing?",
                    options: [
                        "A type of malware",
                        "Deceptive messages to steal data",
                        "A firewall bypass",
                        "A encryption method",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q2",
                    question: "Which encryption uses the same key for both encryption and decryption?",
                    options: ["Asymmetric", "Hashing", "Symmetric", "Digital signature"],
                    correctIndex: 2,
                },
                {
                    id: "q3",
                    question: "What does DDoS stand for?",
                    options: [
                        "Direct Denial of Service",
                        "Distributed Denial of Service",
                        "Data Denial of Systems",
                        "Digital Denial of Security",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q4",
                    question: "What is Zero Trust Architecture?",
                    options: [
                        "No security at all",
                        "Trust everything inside the network",
                        "Never trust, always verify",
                        "Only trust administrators",
                    ],
                    correctIndex: 2,
                },
                {
                    id: "q5",
                    question: "What is the OWASP Top 10?",
                    options: [
                        "Top 10 programming languages",
                        "Top 10 web security risks",
                        "Top 10 antivirus software",
                        "Top 10 operating systems",
                    ],
                    correctIndex: 1,
                },
            ],
        },
        difficulty: "Beginner",
        duration: "7 hours",
        instructor: "Alex Mwangi",
    },
    {
        id: "cloud-computing-aws",
        title: "Cloud Computing with AWS",
        description:
            "Learn cloud architecture, AWS services, deployment strategies, serverless computing, and DevOps practices for modern applications.",
        category: "Cloud Computing",
        thumbnail:
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop",
        videoUrl: "https://www.youtube.com/watch?v=SOTamWNgDKc",
        notes: `# Cloud Computing with AWS

## What is Cloud Computing?
Cloud computing delivers computing services over the internet — servers, storage, databases, networking, software, and more.

### Service Models
- **IaaS**: Infrastructure as a Service (EC2, VPC)
- **PaaS**: Platform as a Service (Elastic Beanstalk)
- **SaaS**: Software as a Service (Gmail, Slack)

## Core AWS Services

### Compute
- **EC2**: Virtual servers in the cloud
- **Lambda**: Serverless functions
- **ECS/EKS**: Container orchestration

### Storage
- **S3**: Object storage
- **EBS**: Block storage for EC2
- **Glacier**: Archive storage

### Database
- **RDS**: Managed relational databases
- **DynamoDB**: NoSQL key-value database
- **ElastiCache**: In-memory caching

## Serverless Architecture
- AWS Lambda functions
- API Gateway for REST APIs
- DynamoDB for data storage
- S3 for static hosting
- CloudFront for CDN

## DevOps on AWS
- CI/CD with CodePipeline
- Infrastructure as Code (CloudFormation, Terraform)
- Monitoring with CloudWatch
- Auto Scaling groups`,
        quiz: {
            id: "quiz-cloud-aws",
            title: "Cloud Computing with AWS Quiz",
            questions: [
                {
                    id: "q1",
                    question: "What service model provides virtual machines?",
                    options: ["SaaS", "PaaS", "IaaS", "FaaS"],
                    correctIndex: 2,
                },
                {
                    id: "q2",
                    question: "Which AWS service is used for serverless functions?",
                    options: ["EC2", "Lambda", "ECS", "Lightsail"],
                    correctIndex: 1,
                },
                {
                    id: "q3",
                    question: "What is S3 used for?",
                    options: [
                        "Running containers",
                        "Object storage",
                        "Email service",
                        "DNS management",
                    ],
                    correctIndex: 1,
                },
                {
                    id: "q4",
                    question: "Which database service is NoSQL?",
                    options: ["RDS", "Aurora", "DynamoDB", "Redshift"],
                    correctIndex: 2,
                },
                {
                    id: "q5",
                    question: "What is CloudFormation used for?",
                    options: [
                        "Monitoring",
                        "Infrastructure as Code",
                        "Email notifications",
                        "Data analytics",
                    ],
                    correctIndex: 1,
                },
            ],
        },
        difficulty: "Advanced",
        duration: "15 hours",
        instructor: "David Kimani",
    },
];

export function getCourseById(id: string): Course | undefined {
    return courses.find((c) => c.id === id);
}

export function getCoursesByCategory(category: string): Course[] {
    if (category === "All") return courses;
    return courses.filter((c) => c.category === category);
}
