
const JARVIS = {
  name:"Tej",
  college:"B.Tech CSE • II Year • 16 Batch",
  date:"Wednesday, 21 Aug 2025",
  timetable:[
    {start:"09:20",end:"10:20",name:"Artificial Intelligence",code:"11106-BL11-FF",room:"Block 11, First Floor, Room 06",faculty:"Dr. K. Rajesh",type:"Lecture"},
    {start:"10:30",end:"11:30",name:"Database Management Systems",code:"11007-BL11-GF",room:"Block 11, Ground Floor",faculty:"Prof. S. Kavya",type:"Lecture"},
    {start:"11:40",end:"12:40",name:"Computer Networks",code:"11105-BL11-05",room:"Block 11, Room 05",faculty:"Prof. P. Srinivas",type:"Lecture"},
    {start:"14:00",end:"15:00",name:"Software Engineering",code:"10003-BL10-GF",room:"Block 10, Ground Floor",faculty:"Dr. P. Naresh",type:"Lecture"},
    {start:"15:10",end:"16:10",name:"Web Technologies",code:"11104-BL11-04",room:"Block 11, Room 04",faculty:"Prof. M. Lavanya",type:"Lecture"}
  ],
  subjects:[
    {name:"Artificial Intelligence",code:"CS3301",attendance:85,faculty:"Dr. K. Rajesh",credits:4,department:"CSE",semester:3,type:"Lecture",hours:"4 Hrs",
      about:"Study of intelligent agents, search, knowledge representation, ML, NLP and problem solving.",
      outcomes:["Understand AI fundamentals","Apply ML techniques to real-world problems","Build intelligent applications","Solve complex problems with AI"],
      topics:["Introduction to AI","Problem Solving & Search Techniques","Knowledge Representation","Machine Learning Basics","Expert Systems"],
      projects:[
        ["Smart Attendance System","AI based attendance system using face recognition.","In Progress","20 Sep 2025"],
        ["Chatbot using NLP","Build a chatbot using Natural Language Processing techniques.","In Progress","15 Oct 2025"],
        ["AI Image Classifier","Image classification using Convolutional Neural Networks.","Not Started","10 Nov 2025"]
      ],
      team:[["Tej Varun","Team Lead","Active"],["Varun","ML Model Development","Active"],["Sai Kiran","Backend & API","Active"],["Ritika","Documentation & Presentation","Active"]],
      materials:["AI_Lecture_Notes_Unit1.pdf","Search_Algorithms_Notes.pdf","AI_Important_Questions.pdf","AI_Prev_Year_Papers.zip","Machine_Learning_Basics.pptx"]
    },
    {name:"Database Management Systems",code:"CS3302",attendance:52,faculty:"Prof. S. Kavya",credits:4,department:"CSE",semester:3,type:"Lecture",hours:"4 Hrs",
      about:"Database architecture, ER models, relational algebra, normalization and SQL.",
      outcomes:["Understand DBMS architecture","Design ER models","Write SQL queries","Apply normalization"],
      topics:["Introduction to DBMS","ER Model","Relational Model","SQL & PL/SQL","Transaction Management"],
      projects:[["DBMS Mini Project","Database-backed campus management project.","In Progress","28 Aug 2025"]],
      team:[["Tej Varun","Team Lead","Active"],["Harsha","Database Design","Active"],["Srujan","Frontend","Active"]],
      materials:["DBMS_Unit1_Notes.pdf","SQL_Practice.pdf","ER_Model_Questions.pdf"]
    },
    {name:"Computer Networks",code:"CS3303",attendance:44,faculty:"Prof. P. Srinivas",credits:4,department:"CSE",semester:3,type:"Lecture",hours:"4 Hrs",
      about:"Networking models, protocols, routing, transport and application layers.",
      outcomes:["Explain network architectures","Analyze protocols","Configure basic networks","Understand routing"],
      topics:["OSI & TCP/IP","Data Link Layer","Routing","Transport Layer","Application Layer"],
      projects:[["Network Monitor","Campus network monitoring dashboard.","Not Started","05 Oct 2025"]],
      team:[["Tej Varun","Team Lead","Active"],["Pavan","Networking","Active"]],
      materials:["CN_Notes.pdf","Routing_Practice.pdf"]
    },
    {name:"Software Engineering",code:"CS3304",attendance:37,faculty:"Dr. P. Naresh",credits:3,department:"CSE",semester:3,type:"Lecture",hours:"3 Hrs",
      about:"Software process models, requirements, design, testing and project management.",
      outcomes:["Analyze requirements","Design software systems","Apply testing methods","Manage software projects"],
      topics:["Process Models","Requirements","Design","Testing","Agile"],
      projects:[["SE Case Study","Analyze a real-world software project.","Pending","05 Sep 2025"]],
      team:[["Tej Varun","Lead","Active"],["Lokesh","Testing","Active"]],
      materials:["SE_Notes.pdf","Agile_Case_Study.pdf"]
    },
    {name:"Web Technologies",code:"CS3305",attendance:61,faculty:"Prof. M. Lavanya",credits:3,department:"CSE",semester:3,type:"Lecture",hours:"3 Hrs",
      about:"HTML, CSS, JavaScript, web APIs and modern web application development.",
      outcomes:["Build responsive websites","Use JavaScript APIs","Create interactive web apps","Deploy web projects"],
      topics:["HTML & CSS","JavaScript","DOM & Events","Web APIs","Deployment"],
      projects:[["Campus Portal","Responsive student campus portal.","In Progress","07 Sep 2025"]],
      team:[["Tej Varun","Lead","Active"],["Pavan","UI","Active"],["Lokesh","Testing","Active"]],
      materials:["WT_Notes.pdf","JavaScript_Lab.pdf"]
    }
  ],
  calendar:[
    ["27 AUG","Varalakshmi Vratam","Academic Holiday"],
    ["15 SEP","Engineers' Day","College Event"],
    ["02 OCT","Gandhi Jayanti","National Holiday"]
  ],
  assignments:[
    ["AI Lab Program","Due: 25 Aug 2025","2 Days Left"],
    ["DBMS Mini Project","Due: 28 Aug 2025","5 Days Left"],
    ["CN Assignment - 1","Due: 02 Sep 2025","10 Days Left"],
    ["SE Case Study","Due: 05 Sep 2025","13 Days Left"],
    ["Web Tech - Quiz","Due: 07 Sep 2025","15 Days Left"]
  ],
  exams:[
    ["AI Internal Test","12 Sep 2025","10:00 AM"],
    ["DBMS Internal Test","18 Sep 2025","10:00 AM"],
    ["CN Internal Test","25 Sep 2025","10:00 AM"],
    ["SE Internal Test","02 Oct 2025","10:00 AM"]
  ]
};
