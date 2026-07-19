export const syllabusContent = [
  {
    id: 'programming',
    title: 'Programming Fundamentals',
    notes: [
      'Programming is the process of giving a computer instructions to solve a problem.',
      'Variables store information, while control flow decides what the program does next.',
      'Functions help break large tasks into reusable blocks to make code easier to read and maintain.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'Introduction to Variables and Control Flow',
        link: 'https://www.w3schools.com/python/python_variables.asp'
      },
      {
        type: 'Video',
        title: 'Functions and Scope Explained',
        link: 'https://www.youtube.com/watch?v=9Os0o3wzS_I'
      }
    ],
    quizzes: [
      { question: 'What is the purpose of a function?', options: ['To store data permanently', 'To group reusable logic', 'To create a database', 'To handle network requests'], answer: 'To group reusable logic', explanation: 'Functions let you package reusable logic so the same code can be used multiple times.' },
      { question: 'Which loop executes while a condition is true?', options: ['for', 'while', 'switch', 'break'], answer: 'while', explanation: 'The while loop repeats as long as its condition remains true.' }
    ]
  },
  {
    id: 'ds',
    title: 'Data Structures & Algorithms',
    notes: [
      'Data structures organize information so it can be stored, accessed, and modified efficiently.',
      'Queues follow FIFO order, while stacks follow LIFO order.',
      'Algorithms are step-by-step methods for solving problems, and Big-O helps compare their efficiency.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'Arrays, Linked Lists, and Stacks',
        link: 'https://www.geeksforgeeks.org/data-structures/'
      },
      {
        type: 'Article',
        title: 'Big-O Notation Basics',
        link: 'https://www.geeksforgeeks.org/analysis-algorithms-big-o-analysis/'
      }
    ],
    quizzes: [
      { question: 'Which data structure follows FIFO order?', options: ['Stack', 'Queue', 'Tree', 'HashMap'], answer: 'Queue', explanation: 'A queue processes items in the order they were added, which is FIFO.' },
      { question: 'What does Big-O describe?', options: ['Code readability', 'Time and space complexity', 'Database size', 'UI styling'], answer: 'Time and space complexity', explanation: 'Big-O measures how algorithm performance grows as input size increases.' }
    ]
  },
  {
    id: 'db',
    title: 'Databases',
    notes: [
      'Databases store structured data so applications can retrieve it reliably.',
      'SQL is used to create, read, update, and delete records.',
      'Normalization reduces duplication and helps keep data accurate and consistent.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'SQL Basics',
        link: 'https://www.w3schools.com/sql/'
      },
      {
        type: 'Article',
        title: 'Database Normalization',
        link: 'https://www.geeksforgeeks.org/dbms/normalization-in-dbms/'
      }
    ],
    quizzes: [
      { question: 'Which SQL keyword is used to retrieve data?', options: ['INSERT', 'SELECT', 'UPDATE', 'DELETE'], answer: 'SELECT', explanation: 'SELECT retrieves rows from a table based on the query you define.' },
      { question: 'What is normalization used for?', options: ['To improve performance and reduce redundancy', 'To make code shorter', 'To create styles', 'To handle authentication'], answer: 'To improve performance and reduce redundancy', explanation: 'Normalization organizes tables to reduce duplication and improve data consistency.' }
    ]
  },
  {
    id: 'networks',
    title: 'Computer Networks',
    notes: [
      'Computer networks connect devices so they can share resources and communicate.',
      'DNS translates human-readable domain names into IP addresses.',
      'HTTP is the common protocol used for delivering web pages over the internet.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'How the Internet Works',
        link: 'https://developer.mozilla.org/en-US/docs/Learn/Common_questions/How_does_the_Internet_work'
      },
      {
        type: 'Article',
        title: 'Understanding HTTP and DNS',
        link: 'https://www.cloudflare.com/learning/dns/what-is-dns/'
      }
    ],
    quizzes: [
      { question: 'What does DNS translate?', options: ['IPs to URLs', 'Usernames to passwords', 'Emails to messages', 'Files to folders'], answer: 'IPs to URLs', explanation: 'DNS maps domain names to IP addresses so browsers can find the correct server.' },
      { question: 'Which protocol is commonly used for web pages?', options: ['FTP', 'HTTP', 'SMTP', 'SSH'], answer: 'HTTP', explanation: 'HTTP is the standard protocol used to request and receive web pages.' }
    ]
  },
  {
    id: 'os',
    title: 'Operating Systems',
    notes: [
      'Operating systems manage hardware and software resources for the computer.',
      'Processes are running instances of programs, and the OS schedules them efficiently.',
      'Memory management ensures programs get the space they need without interfering with each other.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'Processes and Threads',
        link: 'https://www.geeksforgeeks.org/processes-and-threads/'
      },
      {
        type: 'Article',
        title: 'Memory Management Basics',
        link: 'https://www.geeksforgeeks.org/memory-management-in-operating-system/'
      }
    ],
    quizzes: [
      { question: 'What is a process?', options: ['A running program instance', 'A storage drive', 'A network cable', 'A database row'], answer: 'A running program instance', explanation: 'A process is an instance of a program that the operating system is actively running.' },
      { question: 'What does the OS manage in memory?', options: ['Only user files', 'Only keyboard input', 'Allocated program memory', 'External hard drives'], answer: 'Allocated program memory', explanation: 'The operating system tracks and allocates memory so programs can run safely and efficiently.' }
    ]
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    notes: [
      'Artificial intelligence focuses on building systems that can learn and make decisions.',
      'Machine learning uses data to identify patterns and improve performance over time.',
      'Search algorithms help AI systems find solutions or optimal paths in a problem space.'
    ],
    materials: [
      {
        type: 'Article',
        title: 'Introduction to AI and Machine Learning',
        link: 'https://www.ibm.com/think/topics/machine-learning'
      },
      {
        type: 'Article',
        title: 'Search Algorithms in AI',
        link: 'https://www.geeksforgeeks.org/search-algorithms-in-ai/'
      }
    ],
    quizzes: [
      { question: 'What is machine learning?', options: ['A type of database', 'A way for systems to learn patterns from data', 'A style of CSS', 'A network protocol'], answer: 'A way for systems to learn patterns from data', explanation: 'Machine learning enables systems to improve from data rather than relying only on explicit rules.' },
      { question: 'What is a common goal of search algorithms?', options: ['To create websites', 'To find an optimal path or solution', 'To resize images', 'To write SQL'], answer: 'To find an optimal path or solution', explanation: 'Search algorithms aim to find efficient paths, solutions, or best answers in a problem space.' }
    ]
  }
]
