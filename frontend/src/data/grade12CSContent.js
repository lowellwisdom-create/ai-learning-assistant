// Auto-generated from Northcote Academy — Computer Science Grade 12 Complete Study Guide
// 13 chapters covering the full NSSCAS Computer Science syllabus
export const grade12CSModules = [
  {
    id: "cs-ch1",
    chapter: 1,
    title: "Chapter 1: Hardware Types — Input, Output & Storage Devices",
    icon: "🖱️",
    duration: "1 week",
    level: "Grade 12",
    summary: "Input devices digitise real-world data; output devices convert digital data into a human-usable form; secondary storage devices retain data permanently even without power.",
    topics: ["1.1 Introduction", "1.2 Input Devices", "1.2.1 Pointing devices"]
  },
  {
    id: "cs-ch2",
    chapter: 2,
    title: "Chapter 2: Processor and Primary Storage Components",
    icon: "🧮",
    duration: "1 week",
    level: "Grade 12",
    summary: "Von Neumann’s stored-program model keeps both data and instructions together in the same main memory, executed sequentially.",
    topics: ["2.1 Introduction", "2.2 The Von Neumann Model", "2.3 Components of the Processor"]
  },
  {
    id: "cs-ch3",
    chapter: 3,
    title: "Chapter 3: E-Communication Devices and Networking",
    icon: "🌐",
    duration: "1 week",
    level: "Grade 12",
    summary: "A modem converts digital ↔ analogue signals; a NIC lets a device physically join a network.",
    topics: ["3.1 Introduction", "3.2 Communication Hardware", "3.3 Network Security Devices"]
  },
  {
    id: "cs-ch4",
    chapter: 4,
    title: "Chapter 4: Types of Software — Databases and SQL",
    icon: "🗄️",
    duration: "1 week",
    level: "Grade 12",
    summary: "A relational database solves the data integrity, privacy, redundancy, and dependency problems of a flat-file database by splitting data across related tables.",
    topics: ["4.1 Introduction", "4.2 Databases: Flat File vs Relational", "4.3 Key Database Terminology"]
  },
  {
    id: "cs-ch5",
    chapter: 5,
    title: "Chapter 5: Language Levels, Translators & Programming Paradigms",
    icon: "🧩",
    duration: "1 week",
    level: "Grade 12",
    summary: "Machine code needs no translation but is unreadable by humans and not portable; assembly language uses mnemonics and is translated by an assembler.",
    topics: ["5.1 Introduction", "5.2 Low-Level Languages", "5.3 High-Level Languages"]
  },
  {
    id: "cs-ch6",
    chapter: 6,
    title: "Chapter 6: System Software and Software Strategies",
    icon: "⚙️",
    duration: "1 week",
    level: "Grade 12",
    summary: "Batch processing handles accumulated data periodically (e.g. payroll); real-time processing handles each transaction instantly and is essential wherever delay would cause serious problems (e.g. banking).",
    topics: ["6.1 Introduction", "6.2 Operating Systems", "Transaction Processing Systems (TPS)"]
  },
  {
    id: "cs-ch7",
    chapter: 7,
    title: "Chapter 7: Data Types, Data Structures and File Handling",
    icon: "📦",
    duration: "1 week",
    level: "Grade 12",
    summary: "Basic data types: string, integer, float/real, character, Boolean, date. A record groups several fields of possibly different types under one user-defined type, accessed with dot notation.",
    topics: ["7.1 Introduction", "7.2 Data Types", "Record (composite) data type"]
  },
  {
    id: "cs-ch8",
    chapter: 8,
    title: "Chapter 8: File Handling and Number Systems",
    icon: "🔢",
    duration: "1 week",
    level: "Grade 12",
    summary: "The grandfather-father-son principle keeps three (or more) generations of backup files so lost/corrupted data can always be restored using the previous generation plus its transaction file.",
    topics: ["8.1 Introduction", "8.2 File Generations: Grandfather–Father–Son", "8.3 Adding and Deleting Records by File Organisation"]
  },
  {
    id: "cs-ch9",
    chapter: 9,
    title: "Chapter 9: Data Representation and Data Storage",
    icon: "🎞️",
    duration: "1 week",
    level: "Grade 12",
    summary: "BCD encodes each decimal digit separately as 4 bits (0000–1001 only); useful for digital displays via seven-segment decoders, but wastes some binary states.",
    topics: ["9.1 Introduction", "9.2 Binary Coded Decimal (BCD)", "9.3 Hexadecimal — Practical Uses in Computing"]
  },
  {
    id: "cs-ch10",
    chapter: 10,
    title: "Chapter 10: Logic Gates and Circuits",
    icon: "🔌",
    duration: "1 week",
    level: "Grade 12",
    summary: "There are four base gates (NOT, AND, OR, XOR) and three inverse gates (NAND, NOR, XNOR), each the base gate followed by NOT.",
    topics: ["10.1 Introduction", "10.2 The Standard Logic Gates", "10.3 Truth Tables"]
  },
  {
    id: "cs-ch11",
    chapter: 11,
    title: "Chapter 11: Algorithm Design and Development",
    icon: "🧠",
    duration: "1 week",
    level: "Grade 12",
    summary: "The programming process: understand → identify I/O → design algorithm → dry run → code → test/debug → implement → document.",
    topics: ["11.1 Introduction", "11.2 The Programming Development Process", "11.3 Flowcharts"]
  },
  {
    id: "cs-ch12",
    chapter: 12,
    title: "Chapter 12: Translating Algorithms into Computer Programs",
    icon: "💻",
    duration: "1 week",
    level: "Grade 12",
    summary: "Python is interpreted, indentation-sensitive, and case sensitive; its core data types include int, float, complex, str, list, tuple, and bool.",
    topics: ["12.1 Introduction", "12.2 Python Basics", "Common Python data types"]
  },
  {
    id: "cs-ch13",
    chapter: 13,
    title: "Chapter 13: Implications of Information Systems Use",
    icon: "🔐",
    duration: "1 week",
    level: "Grade 12",
    summary: "Data integrity (accuracy/consistency), privacy (restricted, authorised access), and availability (reliable access when needed) are the three pillars data security aims to protect.",
    topics: ["13.1 Introduction", "13.2 Data Integrity, Privacy, and Availability", "13.3 Forms of Computer Crime"]
  },
]

export const grade12CSContent = [
  {
    id: "cs-ch1",
    title: "Chapter 1: Hardware Types — Input, Output & Storage Devices",
    notes: [
      "Input devices digitise real-world data; output devices convert digital data into a human-usable form; secondary storage devices retain data permanently even without power.",
      "Capacitive touchscreens detect the electrical charge/capacitance of a finger; resistive touchscreens detect physical pressure — resistive works with gloves/stylus, capacitive generally does not.",
      "An optical mouse uses an LED and photoelectric sensor instead of a rolling ball, giving greater accuracy and durability.",
      "A barcode reader’s three components are the illumination system, the sensor/converter, and the decoder.",
      "SSDs outperform magnetic hard drives in speed and durability because they have no moving parts, but usually cost more per GB.",
      "Sensors (light, temperature, gas, PIR) allow a computer system to react automatically to its physical environment without direct human input.",
      "Laser printers use toner and heat; 3D printers build objects layer by layer from a digital model.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 1"
      },
    ],
    quizzes: [
      {
        question: "Which type of touchscreen technology works even when the user is wearing gloves?",
        options: ["Resistive", "Capacitive", "Infrared", "Surface Acoustic Wave"],
        answer: "Resistive",
        explanation: "A resistive touchscreen detects physical pressure between two layers, so it works with gloves or a stylus, whereas capacitive screens rely on the electrical charge of a bare finger."
      },
      {
        question: "Which of these is NOT one of the three components of a barcode reader?",
        options: ["Illumination system", "Sensor/converter", "Decoder", "Actuator"],
        answer: "Actuator",
        explanation: "A barcode reader's three components are the illumination system, the sensor/converter, and the decoder. An actuator is an output device that produces physical movement."
      },
      {
        question: "Why do SSDs generally outperform magnetic hard disk drives?",
        options: ["They have no moving parts", "They use magnetic platters", "They require more power", "They are always cheaper per GB"],
        answer: "They have no moving parts",
        explanation: "SSDs store data electronically in flash memory with no moving parts, giving faster access speeds, greater durability, and lower power use — though they usually cost more per GB."
      },
      {
        question: "Which sensor would be used in an automatic security light to detect a person moving nearby?",
        options: ["PIR sensor", "Light sensor", "Gas sensor", "Temperature sensor"],
        answer: "PIR sensor",
        explanation: "A Passive Infrared (PIR) sensor detects the infrared radiation given off by moving objects or people, commonly used in security lighting."
      },
      {
        question: "How does an optical mouse detect movement?",
        options: ["Using an LED and photoelectric sensor to compare successive images", "Using a rolling rubber ball and rollers", "Using a magnetic field", "Using sound waves"],
        answer: "Using an LED and photoelectric sensor to compare successive images",
        explanation: "An LED shines light onto the surface beneath the mouse; the reflected light is captured by a photoelectric sensor, which compares successive images to calculate movement."
      },
    ]
  },
  {
    id: "cs-ch2",
    title: "Chapter 2: Processor and Primary Storage Components",
    notes: [
      "Von Neumann’s stored-program model keeps both data and instructions together in the same main memory, executed sequentially.",
      "The five key registers are PC (next instruction address), MAR (address to read/write), MDR (data read/to be written), CIR (current instruction), and ACC (calculation results).",
      "The address bus is unidirectional; the data bus and control bus are bidirectional.",
      "The Fetch–Decode–Execute cycle: PC→MAR, then fetch to MDR (while PC increments), MDR→CIR, decode, execute, store result in ACC, repeat.",
      "Immediate addressing is fastest (no memory fetch); indirect addressing requires two memory lookups; indexed addressing suits arrays.",
      "Adding CPU cores increases inter-core communication overhead, so performance does not scale linearly with core count.",
      "RAM is volatile and fast; ROM is non-volatile and stores boot instructions; cache (L1→L2→L3) sits between the CPU and RAM in speed; virtual memory extends RAM using disk space via paging or segmentation.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 2"
      },
    ],
    quizzes: [
      {
        question: "In the Von Neumann model, what is stored together in the same main memory?",
        options: ["Both data and instructions", "Only instructions", "Only data", "Only the operating system"],
        answer: "Both data and instructions",
        explanation: "Von Neumann's stored-program model keeps both data and instructions together in the same main memory, executed sequentially."
      },
      {
        question: "Which register holds the address of the next instruction to be fetched?",
        options: ["PC (Program Counter)", "MAR", "MDR", "CIR"],
        answer: "PC (Program Counter)",
        explanation: "The Program Counter (PC) holds the address of the next instruction; MAR holds the address to read/write, MDR holds the data, and CIR holds the current instruction."
      },
      {
        question: "What happens right after the address in the PC is copied to the MAR during the fetch stage?",
        options: ["The instruction at that address is copied into the MDR", "The instruction is decoded", "The instruction executes", "The ACC stores the result"],
        answer: "The instruction at that address is copied into the MDR",
        explanation: "After PC→MAR, the instruction stored at that memory address is copied into the MDR (while the PC increments), then moved from MDR into the CIR ready for decoding."
      },
      {
        question: "Which addressing mode is fastest because it needs no memory fetch to find the operand?",
        options: ["Immediate addressing", "Indirect addressing", "Indexed addressing", "Direct addressing"],
        answer: "Immediate addressing",
        explanation: "Immediate addressing supplies the actual value within the instruction itself, so no extra memory fetch is needed, making it the fastest addressing mode."
      },
      {
        question: "Why doesn't doubling the number of CPU cores double a computer's performance?",
        options: ["Inter-core communication overhead increases faster than core count", "Cores cannot share memory", "Cache memory shrinks with more cores", "RAM becomes volatile with more cores"],
        answer: "Inter-core communication overhead increases faster than core count",
        explanation: "Cores must communicate to coordinate work, and this coordination overhead grows faster than the number of cores, reducing the theoretical performance gain."
      },
    ]
  },
  {
    id: "cs-ch3",
    title: "Chapter 3: E-Communication Devices and Networking",
    notes: [
      "A modem converts digital ↔ analogue signals; a NIC lets a device physically join a network.",
      "A switch forwards data only to its intended port (using MAC/packet info); a hub broadcasts to all ports.",
      "A router connects different networks and chooses the best path; a gateway connects networks using different protocols.",
      "A repeater regenerates a weak signal; a bridge filters traffic by MAC address.",
      "TCP guarantees reliable, ordered delivery; UDP is faster but offers no delivery guarantee.",
      "IPv4 uses 32-bit addresses; IPv6 uses 128-bit addresses with auto-configuration.",
      "The Internet is the infrastructure; the World Wide Web is a hypertext-based service that runs on it.",
      "Cloud computing services are layered: IaaS (infrastructure) → PaaS (platform) → SaaS (software).",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 3"
      },
    ],
    quizzes: [
      {
        question: "What does a switch do differently from a hub?",
        options: ["Forwards data only to the intended port", "Broadcasts data to every port", "Converts digital signals to analogue", "Assigns IP addresses to devices"],
        answer: "Forwards data only to the intended port",
        explanation: "A switch checks the destination address of incoming data and forwards it only to the intended port, unlike a hub, which broadcasts to all connected ports."
      },
      {
        question: "Which protocol guarantees reliable, ordered delivery of data, at the cost of speed?",
        options: ["TCP", "UDP", "IP", "FTP"],
        answer: "TCP",
        explanation: "TCP is connection-based and checks for errors, guaranteeing packets arrive in the correct order — UDP is faster but offers no such guarantee."
      },
      {
        question: "How many bits does an IPv6 address use?",
        options: ["128-bit", "32-bit", "64-bit", "16-bit"],
        answer: "128-bit",
        explanation: "IPv4 uses 32-bit addresses, while IPv6 uses 128-bit addresses, giving a vastly larger address space with auto-configuration."
      },
      {
        question: "What is the correct relationship between the Internet and the World Wide Web?",
        options: ["The WWW is a hypertext-based service that runs on the Internet infrastructure", "The Internet runs on top of the WWW", "They are exactly the same thing", "The WWW is a type of router"],
        answer: "The WWW is a hypertext-based service that runs on the Internet infrastructure",
        explanation: "The Internet is the underlying global network infrastructure; the World Wide Web is a hypertext-based information service accessed through a browser that runs on top of it."
      },
      {
        question: "In the cloud computing service model, which layer is closest to renting raw servers, storage, and networks?",
        options: ["IaaS", "PaaS", "SaaS", "DaaS"],
        answer: "IaaS",
        explanation: "Cloud services are layered IaaS (raw infrastructure) → PaaS (development platform) → SaaS (ready-to-use software)."
      },
    ]
  },
  {
    id: "cs-ch4",
    title: "Chapter 4: Types of Software — Databases and SQL",
    notes: [
      "A relational database solves the data integrity, privacy, redundancy, and dependency problems of a flat-file database by splitting data across related tables.",
      "A primary key uniquely identifies a record and can never be null; a foreign key links to another table’s primary key; referential integrity requires every foreign key to match an existing primary key value (or be null).",
      "Table relationships are one-to-one, one-to-many, or many-to-many.",
      "Normalisation (1NF → 2NF → 3NF) removes repeating groups, then partial dependencies, then transitive dependencies.",
      "SELECT retrieves data (with WHERE to filter, aggregate functions to summarise, INNER JOIN to combine tables); INSERT INTO adds records; UPDATE modifies records; DELETE removes records — always double-check the WHERE clause on UPDATE/DELETE.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 4"
      },
    ],
    quizzes: [
      {
        question: "Why can a primary key never be null?",
        options: ["Because it must uniquely identify every record in a table", "Because it links to a foreign key", "Because it stores calculated data", "Because SQL requires it for indexing only"],
        answer: "Because it must uniquely identify every record in a table",
        explanation: "A primary key uniquely identifies each record within its own table, so it can never be null or duplicated."
      },
      {
        question: "Which SQL clause restricts which rows a SELECT statement returns?",
        options: ["WHERE", "GROUP BY", "ORDER BY", "JOIN"],
        answer: "WHERE",
        explanation: "SELECT retrieves data, and the WHERE clause filters which rows are included in the result."
      },
      {
        question: "What is the main danger of omitting the WHERE clause in an UPDATE statement?",
        options: ["Every row in the table gets updated", "The query will not run at all", "Only the first row updates", "It automatically creates a backup table"],
        answer: "Every row in the table gets updated",
        explanation: "Omitting WHERE applies the UPDATE (or DELETE) to every row in the table, not just the intended one, which can corrupt all the data in that table."
      },
      {
        question: "What does moving a table from 1NF to 2NF remove?",
        options: ["Partial dependencies", "Repeating groups", "Transitive dependencies", "Foreign keys"],
        answer: "Partial dependencies",
        explanation: "Normalisation proceeds 1NF (removes repeating groups) → 2NF (removes partial dependencies) → 3NF (removes transitive dependencies)."
      },
      {
        question: "What is a foreign key?",
        options: ["A field that links to another table's primary key", "A field that must always be unique in its own table", "A key used only for encryption", "A key that stores passwords"],
        answer: "A field that links to another table's primary key",
        explanation: "A foreign key is a copy of another table's primary key, placed into a table to create a link between the two tables."
      },
    ]
  },
  {
    id: "cs-ch5",
    title: "Chapter 5: Language Levels, Translators & Programming Paradigms",
    notes: [
      "Machine code needs no translation but is unreadable by humans and not portable; assembly language uses mnemonics and is translated by an assembler.",
      "High-level languages are portable and human-readable, but must be translated by either an interpreter (line-by-line, at run time, no object code stored) or a compiler (whole program at once, ahead of time, object code stored and reusable).",
      "Imperative programming specifies how to solve a problem step-by-step (procedural, event-driven, OOP); declarative programming specifies what result is wanted (logic, functional).",
      "OOP’s four pillars: encapsulation, inheritance, polymorphism, and the object/class/method structure itself.",
      "Functional programming avoids side effects through immutability and uses recursion instead of loops.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 5"
      },
    ],
    quizzes: [
      {
        question: "Which translator translates and executes a program one statement at a time, without storing object code?",
        options: ["Interpreter", "Compiler", "Assembler", "Linker"],
        answer: "Interpreter",
        explanation: "An interpreter translates and executes a program line-by-line at run time and does not store object code, unlike a compiler."
      },
      {
        question: "Which of these is an example of a declarative language?",
        options: ["SQL", "Java", "C++", "Python"],
        answer: "SQL",
        explanation: "Declarative programming specifies what result is wanted rather than how to achieve it — SQL and HTML are classic examples."
      },
      {
        question: "Which OOP pillar allows a subclass to receive and extend a parent class's properties and methods?",
        options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"],
        answer: "Inheritance",
        explanation: "Inheritance allows a subclass to receive (and extend) the properties/methods of a parent class."
      },
      {
        question: "Why is assembly language still used today, despite the existence of high-level languages?",
        options: ["It gives precise control over hardware timing for embedded/real-time systems", "It is easier to read than Python", "It requires no translation at all", "It always runs faster than machine code"],
        answer: "It gives precise control over hardware timing for embedded/real-time systems",
        explanation: "Assembly gives very precise control over hardware timing and resource use, important for firmware and embedded/real-time systems."
      },
      {
        question: "What is the key difference between imperative and declarative programming?",
        options: ["Imperative specifies step-by-step how to do a task; declarative specifies what result is wanted", "Imperative is always faster to execute", "Declarative cannot be used for databases", "Imperative languages cannot use loops"],
        answer: "Imperative specifies step-by-step how to do a task; declarative specifies what result is wanted",
        explanation: "Imperative programming (procedural, event-driven, OOP) specifies how; declarative programming (logic, functional) specifies what."
      },
    ]
  },
  {
    id: "cs-ch6",
    title: "Chapter 6: System Software and Software Strategies",
    notes: [
      "Batch processing handles accumulated data periodically (e.g. payroll); real-time processing handles each transaction instantly and is essential wherever delay would cause serious problems (e.g. banking).",
      "Peer-to-peer networks are cheap and simple but less secure; client/server networks are more secure and scalable but more expensive to set up and administer.",
      "A Process Control Block stores everything the OS needs to track and manage a running process (name, state, resources, memory, scheduling info, ID).",
      "Utility software (malware/spam filters, firewalls, disk repair/clean-up, backup/recovery, disk partitioning) maintains and protects the system, working alongside — not instead of — the OS.",
      "A Software Requirements Specification is documented using structure diagrams (top-down decomposition), pseudocode (English-like logic), and/or flowcharts (diagrammatic process flow) before any code is written.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 6"
      },
    ],
    quizzes: [
      {
        question: "Why would a bank use real-time processing rather than batch processing for withdrawals?",
        options: ["So account balances are always accurate and up to date immediately", "Because it is cheaper to run", "Because it requires no network connection", "Because batch processing is faster"],
        answer: "So account balances are always accurate and up to date immediately",
        explanation: "Real-time processing updates balances instantly; with batch processing, a customer could withdraw the same funds multiple times before an update, causing losses."
      },
      {
        question: "Which network type is cheaper and simpler to set up but generally less secure?",
        options: ["Peer-to-peer", "Client/server", "A network operating system", "A transaction processing system"],
        answer: "Peer-to-peer",
        explanation: "Peer-to-peer networks are cheap and easy to set up but less secure, since shared resources are generally accessible to all users."
      },
      {
        question: "What does a Process Control Block store?",
        options: ["Process state, resources, memory, scheduling info and ID", "Only the process name", "Only the CPU clock speed", "Only the file size"],
        answer: "Process state, resources, memory, scheduling info and ID",
        explanation: "A PCB stores everything the OS needs to track a running process: name, state, resources, memory, scheduling info, and a unique process ID."
      },
      {
        question: "Which of these is an example of utility software?",
        options: ["A disk clean-up/backup tool", "A word processor", "A web browser", "A compiler"],
        answer: "A disk clean-up/backup tool",
        explanation: "Utility software (malware/spam filters, firewalls, disk repair/clean-up, backup/recovery, partitioning) maintains and protects the system alongside the OS."
      },
      {
        question: "Before writing any code, a Software Requirements Specification can be represented using which of the following?",
        options: ["Structure diagrams, pseudocode, or flowcharts", "Only binary machine code", "Only SQL statements", "Only truth tables"],
        answer: "Structure diagrams, pseudocode, or flowcharts",
        explanation: "An SRS documents requirements early using structure diagrams (top-down decomposition), pseudocode, and/or flowcharts before coding starts."
      },
    ]
  },
  {
    id: "cs-ch7",
    title: "Chapter 7: Data Types, Data Structures and File Handling",
    notes: [
      "Basic data types: string, integer, float/real, character, Boolean, date. A record groups several fields of possibly different types under one user-defined type, accessed with dot notation.",
      "An array stores same-type elements in consecutive memory, indexed by position; inserting/deleting requires shifting elements.",
      "A linked list stores nodes anywhere in memory, connected by pointers; inserting/deleting only requires updating pointers, not shifting data.",
      "A stack is LIFO (push/pop from the top only); a queue is FIFO (add at the rear, remove from the front); a circular queue re-uses freed space at the front of an array-based queue.",
      "Choosing the right data structure for a task is essential for good program performance.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 7"
      },
    ],
    quizzes: [
      {
        question: "Why is a linked list more efficient than an array for frequent insertions and deletions?",
        options: ["Only pointers need to be updated, not shifted", "It uses less memory overall", "It does not need nodes", "Arrays cannot store data of the same type"],
        answer: "Only pointers need to be updated, not shifted",
        explanation: "Inserting/deleting a node in a linked list only requires redirecting pointers, whereas an array requires physically shifting every subsequent element."
      },
      {
        question: "A stack data structure follows which principle?",
        options: ["LIFO — Last In, First Out", "FIFO — First In, First Out", "Random access", "Circular access"],
        answer: "LIFO — Last In, First Out",
        explanation: "A stack is LIFO — elements are pushed and popped only from the top."
      },
      {
        question: "What problem does a circular queue solve?",
        options: ["An array-based queue appearing full even when front space has been freed", "A stack overflowing", "A linked list losing its pointers", "A record having too many fields"],
        answer: "An array-based queue appearing full even when front space has been freed",
        explanation: "A circular queue wraps around to reuse freed space at the front of an array-based queue, instead of treating it as unusable."
      },
      {
        question: "What is a record data type used for?",
        options: ["Grouping several related fields of possibly different types under one variable", "Storing only integers", "Storing a single character", "Sorting an array"],
        answer: "Grouping several related fields of possibly different types under one variable",
        explanation: "A record is a user-defined type that groups related fields (e.g. title, ISBN, author for a book) under a single structured variable."
      },
      {
        question: "In a queue, where are new elements added?",
        options: ["At the rear", "At the front", "In the middle", "At a random position"],
        answer: "At the rear",
        explanation: "A queue is FIFO — elements are added at the rear and removed from the front."
      },
    ]
  },
  {
    id: "cs-ch8",
    title: "Chapter 8: File Handling and Number Systems",
    notes: [
      "The grandfather-father-son principle keeps three (or more) generations of backup files so lost/corrupted data can always be restored using the previous generation plus its transaction file.",
      "Serial and sequential file organisations require rewriting records into a new file to add/delete (to preserve order); random/direct organisation can add/delete in place using a calculated address.",
      "Hashing calculates a record’s storage location directly from its key using a hash function (e.g. division/MOD method).",
      "Binary → denary: sum the place values (powers of 2) where the bit is 1. Denary → binary: repeatedly divide by 2, read remainders bottom-to-top.",
      "Negative binary numbers use two’s complement: invert the positive binary representation, then add 1.",
      "Each hexadecimal digit represents exactly 4 binary bits, making hex a compact shorthand for binary.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 8"
      },
    ],
    quizzes: [
      {
        question: "In the grandfather-father-son backup principle, what is the current master file called?",
        options: ["The son", "The father", "The grandfather", "The archive"],
        answer: "The son",
        explanation: "The current master file is the 'son'; the previous generation is the 'father'; the one before that is the 'grandfather'."
      },
      {
        question: "How is a negative number represented using two's complement?",
        options: ["Invert the positive binary representation, then add 1", "Simply add a minus sign in front", "Multiply the positive value by -1 in binary", "Use BCD encoding instead"],
        answer: "Invert the positive binary representation, then add 1",
        explanation: "Two's complement: take the positive binary form, invert every bit, then add 1 to get the negative representation."
      },
      {
        question: "Why is hexadecimal commonly used to represent binary values in computing?",
        options: ["Each hex digit corresponds exactly to 4 binary bits", "Hexadecimal uses fewer digits than denary always", "Computers can only process hexadecimal", "Hexadecimal is easier to convert to BCD"],
        answer: "Each hex digit corresponds exactly to 4 binary bits",
        explanation: "Because 16 is 2⁴, each hex digit maps exactly to a 4-bit group, making hex a compact, human-readable shorthand for binary."
      },
      {
        question: "How does hashing determine where a record is stored in a random-access file?",
        options: ["It calculates the storage location directly from the record's key using a hash function", "It searches every record sequentially", "It sorts all records first", "It stores records in arrival order only"],
        answer: "It calculates the storage location directly from the record's key using a hash function",
        explanation: "Hashing (e.g. the division/MOD method) computes a record's address directly from its key, avoiding a sequential search."
      },
      {
        question: "What is the process for converting a denary (base 10) number to binary?",
        options: ["Repeatedly divide by 2 and read the remainders bottom-to-top", "Repeatedly divide by 16", "Multiply by 2 each time", "Convert directly using ASCII"],
        answer: "Repeatedly divide by 2 and read the remainders bottom-to-top",
        explanation: "Denary to binary: repeatedly divide by 2, recording the remainder each time, then read the remainders from bottom to top."
      },
    ]
  },
  {
    id: "cs-ch9",
    title: "Chapter 9: Data Representation and Data Storage",
    notes: [
      "BCD encodes each decimal digit separately as 4 bits (0000–1001 only); useful for digital displays via seven-segment decoders, but wastes some binary states.",
      "Hexadecimal is used for memory addresses, HTML colours (#RRGGBB), MAC addresses, IPv6 addresses, and debugging — because each hex digit = 4 binary bits exactly.",
      "Bitmap images store colour per pixel (best for photos); vector images store mathematical shapes (scale without quality loss, best for logos).",
      "Sound is digitised by sampling an analogue wave at regular intervals; a higher sample rate/bit depth means higher audio quality but a larger file.",
      "Lossy compression permanently discards some data to shrink files further (MP3, JPEG); lossless compression preserves every bit and can be perfectly restored (ZIP, FLAC, PNG, text compression via data dictionaries).",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 9"
      },
    ],
    quizzes: [
      {
        question: "How many bits does Binary Coded Decimal (BCD) use to encode each decimal digit?",
        options: ["4 bits", "8 bits", "2 bits", "16 bits"],
        answer: "4 bits",
        explanation: "BCD encodes each decimal digit separately as 4 bits (0000–1001), which is simple for digital displays but wastes some binary states."
      },
      {
        question: "Why is hexadecimal preferred over BCD for representing MAC addresses?",
        options: ["Hexadecimal uses all 16 possible 4-bit patterns with no wasted states", "Hexadecimal is easier to type on a keyboard", "BCD cannot represent letters at all", "MAC addresses must legally use binary only"],
        answer: "Hexadecimal uses all 16 possible 4-bit patterns with no wasted states",
        explanation: "BCD only uses 10 of 16 possible 4-bit patterns, wasting storage space; hexadecimal uses all 16, making it fully efficient."
      },
      {
        question: "Which image format type is best suited for a company logo that needs to scale without losing quality?",
        options: ["Vector image", "Bitmap image", "JPEG", "MP3"],
        answer: "Vector image",
        explanation: "Vector images store mathematical shapes, so they can scale to any size without quality loss — ideal for logos, unlike bitmaps."
      },
      {
        question: "What happens during lossy compression?",
        options: ["Some data is permanently discarded to shrink the file further", "No data is ever removed", "Only text files can be compressed", "The file automatically becomes lossless"],
        answer: "Some data is permanently discarded to shrink the file further",
        explanation: "Lossy compression (e.g. MP3, JPEG) permanently discards some data for a smaller file size, unlike lossless compression."
      },
      {
        question: "What effect does a higher sample rate have when digitising sound?",
        options: ["Higher audio quality but a larger file", "Lower audio quality but a smaller file", "No change in file size or quality", "It only affects video files, not audio"],
        answer: "Higher audio quality but a larger file",
        explanation: "A higher sample rate captures more points along the analogue wave, producing higher quality at the cost of a larger file size."
      },
    ]
  },
  {
    id: "cs-ch10",
    title: "Chapter 10: Logic Gates and Circuits",
    notes: [
      "There are four base gates (NOT, AND, OR, XOR) and three inverse gates (NAND, NOR, XNOR), each the base gate followed by NOT.",
      "AND needs all inputs to be 1; OR needs at least one; XOR needs the inputs to differ.",
      "A truth table has 2ⁿ rows for n inputs; build combined-gate truth tables by working out intermediate outputs column by column.",
      "Logic circuits can be derived from a problem statement, a truth table, or a logic expression — and converted freely between all three.",
      "Logic gates are the foundation of all CPU/ALU processing, computer memory, and conditional switching circuits.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 10"
      },
    ],
    quizzes: [
      {
        question: "Which logic gate outputs 1 only when both inputs are 0?",
        options: ["NOR", "XNOR", "NAND", "XOR"],
        answer: "NOR",
        explanation: "NOR outputs 1 only when both inputs are 0. XNOR also outputs 1 when both inputs are 1, so NOR is the gate that outputs 1 exclusively for the 0,0 case."
      },
      {
        question: "How many rows will a truth table have for a circuit with 3 inputs?",
        options: ["8", "6", "4", "3"],
        answer: "8",
        explanation: "A truth table has 2ⁿ rows for n inputs, so 3 inputs give 2³ = 8 rows."
      },
      {
        question: "Which gate requires ALL of its inputs to be 1 in order to output 1?",
        options: ["AND", "OR", "XOR", "NOT"],
        answer: "AND",
        explanation: "AND needs all inputs to be 1; OR needs at least one; XOR needs the inputs to differ."
      },
      {
        question: "What is a NAND gate?",
        options: ["An AND gate followed by a NOT gate", "An OR gate followed by a NOT gate", "A NOT gate followed by an AND gate", "An XOR gate with an inverted output"],
        answer: "An AND gate followed by a NOT gate",
        explanation: "The inverse gates (NAND, NOR, XNOR) are each the corresponding base gate (AND, OR, XOR) followed by a NOT."
      },
      {
        question: "Logic gates form the foundation of which computing components?",
        options: ["CPU/ALU processing and computer memory", "Only monitor displays", "Only printer mechanisms", "Only network cables"],
        answer: "CPU/ALU processing and computer memory",
        explanation: "Logic gates underpin all CPU/ALU processing, computer memory, and conditional switching circuits."
      },
    ]
  },
  {
    id: "cs-ch11",
    title: "Chapter 11: Algorithm Design and Development",
    notes: [
      "The programming process: understand → identify I/O → design algorithm → dry run → code → test/debug → implement → document.",
      "A flowchart uses standard symbols (terminal, process, I/O, decision, predefined process, connector) linked by arrows.",
      "The three programming structures are sequence, selection (IF or CASE), and repetition (FOR = counter-driven; WHILE = top-tested, may run zero times; REPEAT…UNTIL = bottom-tested, runs at least once).",
      "Dry running with a trace table catches logical errors that syntax checking cannot.",
      "A structure chart breaks a system into a top-down hierarchy of modules, connected by data-flow and control-flow arrows.",
      "Functions return a value; procedures/subroutines do not.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 11"
      },
    ],
    quizzes: [
      {
        question: "What is the key difference between a WHILE...DO loop and a REPEAT...UNTIL loop?",
        options: ["WHILE is top-tested and may run zero times; REPEAT is bottom-tested and always runs at least once", "WHILE always runs at least once", "REPEAT never checks a condition", "They behave identically in every case"],
        answer: "WHILE is top-tested and may run zero times; REPEAT is bottom-tested and always runs at least once",
        explanation: "A WHILE loop checks its condition before each pass (top-tested); a REPEAT...UNTIL loop checks after each pass (bottom-tested), so it always runs at least once."
      },
      {
        question: "What are the two golden rules for correctly using a WHILE loop?",
        options: ["Initialise the loop-control variable before the loop, and change it inside the loop so the condition eventually becomes false", "Always use a FOR loop instead of WHILE", "Never initialise variables before a loop", "Always nest loops inside IF statements"],
        answer: "Initialise the loop-control variable before the loop, and change it inside the loop so the condition eventually becomes false",
        explanation: "The loop-control variable must be initialised before the first test, and the loop body must change it so the loop eventually terminates."
      },
      {
        question: "What is the main purpose of dry running (desk checking) an algorithm?",
        options: ["To catch logical errors that syntax checking cannot detect", "To compile the program faster", "To automatically fix syntax errors", "To translate pseudocode into machine code"],
        answer: "To catch logical errors that syntax checking cannot detect",
        explanation: "Dry running with a trace table manually verifies an algorithm's logic against expected results, catching mistakes a compiler cannot detect."
      },
      {
        question: "What distinguishes a function from a procedure?",
        options: ["A function returns a value; a procedure does not", "A procedure always runs faster", "A function cannot take parameters", "A procedure must be recursive"],
        answer: "A function returns a value; a procedure does not",
        explanation: "A function returns a value used by the calling program; a procedure (subroutine) carries out a task without returning one."
      },
      {
        question: "Which programming structure repeats a block of code a fixed, counter-driven number of times?",
        options: ["FOR loop", "WHILE loop", "REPEAT...UNTIL loop", "IF statement"],
        answer: "FOR loop",
        explanation: "The three programming structures are sequence, selection (IF/CASE), and repetition — where FOR is counter-driven."
      },
    ]
  },
  {
    id: "cs-ch12",
    title: "Chapter 12: Translating Algorithms into Computer Programs",
    notes: [
      "Python is interpreted, indentation-sensitive, and case sensitive; its core data types include int, float, complex, str, list, tuple, and bool.",
      "C++ is compiled, case sensitive, semicolon-terminated, and structured around a main() function with #include headers.",
      "There are three types of programming error: syntax (grammar, easiest to catch), logical (wrong output despite running successfully, hardest to catch), and runtime (crashes during execution).",
      "Test data should include standard, extreme (boundary), and abnormal cases.",
      "Testing proceeds from unit → integration → system → user acceptance testing, moving from the smallest scope to the whole system and finally the real end users.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 12"
      },
    ],
    quizzes: [
      {
        question: "Which type of programming error is hardest to detect, because the program runs successfully but produces incorrect output?",
        options: ["Logical error", "Syntax error", "Runtime error", "Compilation error"],
        answer: "Logical error",
        explanation: "A logical error allows the program to run but produces incorrect output because the underlying logic is flawed — much harder to detect than a syntax error."
      },
      {
        question: "What is the correct order of testing levels, from smallest to largest scope?",
        options: ["Unit → Integration → System → User Acceptance", "System → Unit → Integration → User Acceptance", "User Acceptance → System → Integration → Unit", "Integration → Unit → User Acceptance → System"],
        answer: "Unit → Integration → System → User Acceptance",
        explanation: "Testing proceeds from the smallest scope (unit) up to the whole system and finally the real end users (user acceptance)."
      },
      {
        question: "Which of these describes boundary (extreme) test data?",
        options: ["Data right at the edge of a valid range, such as exactly the minimum or maximum allowed value", "Data that is completely invalid and unexpected", "Data that is typical and expected", "Data used only for syntax checking"],
        answer: "Data right at the edge of a valid range, such as exactly the minimum or maximum allowed value",
        explanation: "Boundary data (e.g. exactly 5 and 17 for an age field accepting 5–17) tests whether conditions correctly include/exclude edge values."
      },
      {
        question: "Which of these best describes Python's approach to program structure?",
        options: ["Interpreted and indentation-sensitive", "Compiled and semicolon-terminated", "Assembly-based with no data types", "Requires a main() function like C++"],
        answer: "Interpreted and indentation-sensitive",
        explanation: "Python is interpreted, indentation-sensitive, and case sensitive, unlike C++, which is compiled and semicolon-terminated."
      },
      {
        question: "What is the purpose of User Acceptance Testing?",
        options: ["To have intended end users confirm the system meets their real business needs before release", "To check for syntax errors only", "To test individual modules in isolation", "To compile the source code"],
        answer: "To have intended end users confirm the system meets their real business needs before release",
        explanation: "User Acceptance Testing has real end users test the finished system before it is released for full use."
      },
    ]
  },
  {
    id: "cs-ch13",
    title: "Chapter 13: Implications of Information Systems Use",
    notes: [
      "Data integrity (accuracy/consistency), privacy (restricted, authorised access), and availability (reliable access when needed) are the three pillars data security aims to protect.",
      "Malware types include worms, viruses, Trojan horses, logic bombs, spyware, phishing, and pharming; users also cause data loss through carelessness or malicious action.",
      "Symmetric encryption uses one shared key (weaker); asymmetric uses a public/private key pair (stronger); hash functions are one-way, used to verify data integrity.",
      "Two-step/two-factor security combines a password with a separately delivered verification code for stronger protection.",
      "Check digits catch data-entry mistakes (single-digit, transposition, phonetic, omission errors); validation checks data is sensible; verification checks data matches its original source.",
      "Parity checking, checksums, ARQ, and echo back are the main methods for detecting/correcting errors introduced during data transmission.",
    ],
    materials: [
      {
        type: "Study Guide",
        title: "Northcote Academy — Computer Science Grade 12 Study Guide, Chapter 13"
      },
    ],
    quizzes: [
      {
        question: "What are the three pillars data security aims to protect?",
        options: ["Integrity, privacy, and availability", "Speed, cost, and size", "Hardware, software, and firmware", "Input, process, and output"],
        answer: "Integrity, privacy, and availability",
        explanation: "Data integrity (accuracy/consistency), privacy (restricted access), and availability (reliable access when needed) are the three pillars of data security."
      },
      {
        question: "What is the key difference between symmetric and asymmetric encryption?",
        options: ["Symmetric uses one shared key; asymmetric uses a public/private key pair", "Symmetric is always slower than asymmetric", "Asymmetric encryption cannot be broken", "Symmetric encryption requires no key at all"],
        answer: "Symmetric uses one shared key; asymmetric uses a public/private key pair",
        explanation: "Symmetric encryption uses one shared key (faster, weaker if intercepted); asymmetric uses a public/private key pair (stronger, since the private key is never shared)."
      },
      {
        question: "What does validation check, as opposed to verification?",
        options: ["That data is reasonable/sensible according to defined rules", "That data matches its original source document exactly", "That data has been encrypted", "That a user is authorised to log in"],
        answer: "That data is reasonable/sensible according to defined rules",
        explanation: "Validation is an automated check that data is sensible (e.g. rejecting an invalid value); verification checks data matches its original source."
      },
      {
        question: "How does even parity checking detect a transmission error?",
        options: ["It adds a bit so the total number of 1-bits is always even; an odd count signals an error", "It resends every packet automatically after every transmission", "It encrypts the data before sending it", "It compresses the data to detect loss"],
        answer: "It adds a bit so the total number of 1-bits is always even; an odd count signals an error",
        explanation: "A parity bit makes the total count of 1-bits even; if the receiver counts an odd number, it knows an error occurred (though it can't catch every case)."
      },
      {
        question: "Which type of Automatic Repeat reQuest (ARQ) resends only the specific frame(s) that were lost or damaged?",
        options: ["Selective Repeat ARQ", "Stop-and-wait ARQ", "Go-Back-N ARQ", "Parity ARQ"],
        answer: "Selective Repeat ARQ",
        explanation: "Selective Repeat ARQ resends only the lost/damaged frame(s), making it more efficient than Go-Back-N, which resends everything from the error point onward."
      },
    ]
  },
]
