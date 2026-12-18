/*
  Portfolio content. Add only facts supplied or verified by Latika.

  Skill categories: ml, ai, cv, data, sys, viz
  Project domains: rag, cv, ml, data, sys, viz
*/
window.PORTFOLIO = {
  domains: [
    { id: "all", label: "Everything" },
    { id: "rag", label: "AI safety & search" },
    { id: "cv", label: "Computer vision" },
    { id: "ml", label: "Machine learning" },
    { id: "data", label: "Data & pipelines" },
    { id: "sys", label: "Systems" },
    { id: "viz", label: "Visualization" }
  ],

  categories: {
    ml: "Machine learning",
    ai: "AI safety & search",
    cv: "Computer vision",
    data: "Data",
    sys: "Systems",
    viz: "Visualization"
  },

  skills: [
    { id: "python", name: "Python", cat: "data" },
    { id: "sql", name: "SQL", cat: "data" },
    { id: "java", name: "Java", cat: "sys" },
    { id: "javascript", name: "JavaScript", cat: "viz" },
    { id: "htmlcss", name: "HTML/CSS", cat: "viz" },
    { id: "go", name: "Go", cat: "sys" },
    { id: "bash", name: "Bash", cat: "sys" },
    { id: "cpp", name: "C++ (ORB-SLAM3 pipeline)", cat: "cv" },
    { id: "sklearn", name: "scikit-learn", cat: "ml" },
    { id: "pytorch", name: "PyTorch", cat: "ml" },
    { id: "tensorflow", name: "TensorFlow", cat: "ml" },
    { id: "langchain", name: "LangChain", cat: "ai" },
    { id: "huggingface", name: "Hugging Face", cat: "ai" },
    { id: "opencv", name: "OpenCV", cat: "cv" },
    { id: "rag", name: "RAG", cat: "ai" },
    { id: "llmeval", name: "LLM evaluation", cat: "ai" },
    { id: "prompttesting", name: "Prompt-injection testing", cat: "ai" },
    { id: "pandas", name: "pandas", cat: "data" },
    { id: "numpy", name: "NumPy", cat: "data" },
    { id: "postgresql", name: "PostgreSQL", cat: "data" },
    { id: "pyspark", name: "PySpark", cat: "data" },
    { id: "kafka", name: "Kafka", cat: "data" },
    { id: "neo4j", name: "Neo4j", cat: "data" },
    { id: "tableau", name: "Tableau", cat: "viz" },
    { id: "d3", name: "D3.js", cat: "viz" },
    { id: "plotly", name: "Plotly", cat: "viz" },
    { id: "excel", name: "Excel", cat: "data" },
    { id: "git", name: "Git", cat: "sys" },
    { id: "githubactions", name: "GitHub Actions", cat: "sys" },
    { id: "docker", name: "Docker", cat: "sys" },
    { id: "kubernetes", name: "Kubernetes", cat: "sys" },
    { id: "linux", name: "Linux", cat: "sys" },
    { id: "fastapi", name: "FastAPI", cat: "sys" },
    { id: "pytest", name: "pytest", cat: "sys" },
    { id: "streamlit", name: "Streamlit", cat: "viz" },
    { id: "slurm", name: "SLURM", cat: "sys" }
  ],

  toolkit: [
    "Python", "SQL", "Java", "JavaScript", "HTML/CSS", "Go", "Bash", "C++ (ORB-SLAM3 pipeline)",
    "scikit-learn", "PyTorch", "TensorFlow", "LangChain", "Hugging Face", "OpenCV", "RAG",
    "LLM evaluation", "Prompt-injection testing", "pandas", "NumPy", "PostgreSQL", "PySpark",
    "Kafka", "Neo4j", "Tableau", "D3.js", "Plotly", "Excel", "Git", "GitHub Actions",
    "Docker", "Kubernetes", "Linux", "FastAPI", "pytest", "Streamlit", "SLURM"
  ],
  familiar: ["GCP", "Power BI"],

  projects: [
    {
      id: "ragredteam",
      name: "RAG Red Team Build: Prompt-Injection Defenses",
      short: "RAG defenses",
      domains: ["rag", "ml"],
      when: "Nov to Dec 2026",
      context: "Personal project",
      team: "Solo",
      summary: "A retrieval-augmented generation (RAG) test of whether prompt injection, instructions hidden in user input, can trick an AI help-desk agent into acting against its user's request.",
      did: [
        "Tested a fictional company's tool-using help-desk agent, with mocked tools, on 126 prompt-injection attacks and 100 normal tasks using Llama 3.1 8B and Qwen 2.5 7B.",
        "Cut attack success from 28% on Llama and 25% on Qwen to 10% on both by combining least privilege (only the permissions needed), an injection classifier and an action check against the user's request.",
        "Kept normal-task success at 95% on Llama and 98% on Qwen, and stopped all 37 hijacked refunds and emails per model with the action check. Recorded a hash to lock the test settings, then ran 78 held-out attacks, reserved for the final check, once. None succeeded on the recommended setup, compared with 4 on Llama and 8 on Qwen when undefended."
      ],
      story: "A fictional help desk used an AI agent that could call mocked tools, creating a risk that prompt injection, instructions that try to make an AI act outside the user's request, could redirect its actions. The task was to test defenses without disrupting normal requests. The recommended setup reduced attack success to 10% on both models and stopped every held-out attack in the 78-attack test.",
      result: {
        kind: "text",
        big: "10%",
        text: "Attack success on both tested models with the recommended defenses. No held-out attack succeeded in the separate 78-attack test."
      },
      tools: ["Python", "Ollama", "FastAPI", "Hugging Face", "pytest (95 tests)", "GitHub Actions", "Claude (AI coding and debugging aid, every change reviewed by Latika)"],
      skills: ["python", "rag", "llmeval", "prompttesting", "fastapi", "pytest", "githubactions"],
      links: [
        { label: "Results", url: "https://latikadekate123.github.io/rag-redteam-build/" },
        { label: "Code", url: "https://github.com/latikadekate123/rag-redteam-build" }
      ]
    },
    {
      id: "slam",
      name: "Smart-Sighted SLAM",
      short: "Smart-Sighted SLAM",
      domains: ["cv", "ml"],
      when: "Mar to May 2026",
      context: "EEE 515 Machine Vision and Pattern Recognition",
      team: "Team of four, shared contributions",
      summary: "An offline camera-only mapping pipeline, or simultaneous localization and mapping (SLAM), that masks moving objects before mapping a room.",
      did: [
        "Built and tested a camera-only mapping pipeline that masked moving objects before feature extraction.",
        "Compared four motion and person-detection methods on one TUM freiburg1_desk sequence, with three runs per setting.",
        "Measured Sim(3) RMSE of 2.60 cm with Farneback, 3.21 cm with PyrLK and 3.34 cm with RAFT, down from 16.90 cm without masking."
      ],
      story: "Moving objects can interfere with camera-based mapping. The four-person team tested ways to mask motion before the mapping system extracted features. On one sequence, each tested masking method had lower Sim(3) RMSE than the unmasked result.",
      result: {
        kind: "bars",
        unit: "cm",
        lowerIsBetter: true,
        label: "Sim(3) RMSE, a measure of camera-path error, on one sequence (TUM freiburg1_desk), monocular, three runs per setting.",
        rows: [
          { name: "No masking", value: 16.90 },
          { name: "Farneback", value: 2.60 },
          { name: "PyrLK", value: 3.21 },
          { name: "RAFT", value: 3.34 }
        ]
      },
      tools: ["C++", "ORB-SLAM3", "PyrLK", "Farneback", "RAFT", "YOLO", "OpenCV"],
      skills: ["cpp", "opencv"],
      links: []
    },
    {
      id: "astranode",
      name: "AstraNode: GraphRAG Research Intelligence",
      short: "AstraNode",
      domains: ["rag", "data"],
      when: "Oct to Nov 2025",
      context: "NASA Space Apps Challenge",
      team: "Team Nebulizers, five people, shared contributions",
      summary: "A GraphRAG search tool, which uses links between documents in a knowledge graph, to help people explore more than 600 NASA publications.",
      did: [
        "Shared the team's work building a search tool across more than 600 NASA publications.",
        "Shared contributions to the team's knowledge graph and application.",
        "Won the Phoenix NASA Space Apps Challenge with Team Nebulizers and advanced to the Global Judging Round."
      ],
      story: "The team needed a way to explore connections across NASA publications. Five people shared the work of building a search tool around a knowledge graph. The project won the Phoenix event and advanced to Global Judging.",
      result: {
        kind: "text",
        big: "Phoenix winner",
        text: "Team Nebulizers advanced to the Global Judging Round."
      },
      tools: ["Neo4j", "Gemini", "Llama", "LangChain", "FastAPI", "React", "D3.js"],
      skills: ["neo4j", "langchain", "fastapi", "javascript", "d3"],
      links: [
        { label: "Code", url: "https://github.com/International-NASA-Space-App-Hackathon/AstraNode" }
      ]
    },
    {
      id: "ragpoison",
      name: "Stealthy Data Poisoning in RAG Systems",
      short: "RAG data poisoning",
      domains: ["rag", "ml"],
      when: "Mar to Apr 2026",
      context: "CSE 579 Knowledge Representation and Reasoning",
      team: "Team of five",
      summary: "A study of whether detectors can tell clean documents from poisoned documents written to look trustworthy.",
      did: [
        "Built the final dashboard, t-SNE embedding analysis (a two-dimensional view of document similarity) and project plots.",
        "Created a three-category failure taxonomy and found that poisoned and clean documents overlapped in embedding space."
      ],
      story: "Poisoned documents can resemble clean ones in an AI search system. The five-person team studied detector failures, with Latika building the dashboard, embedding analysis, plots and failure taxonomy. The detectors averaged 0.527 AUC because poisoned and clean documents overlapped in embedding space.",
      result: {
        kind: "gauge",
        value: 0.527,
        chance: 0.5,
        label: "Average detector AUC, a measure of separation between clean and poisoned documents. 0.5 is chance."
      },
      skills: [],
      links: []
    },
    {
      id: "urban",
      name: "Scalable Urban Transportation Analytics",
      short: "NYC taxi analytics",
      domains: ["data", "sys"],
      when: "Fall 2025",
      context: "CSE 511 Data Processing at Scale",
      team: "Solo",
      summary: "A pipeline that loads New York City taxi trip data in batches and as a stream into a graph database.",
      did: [
        "Built a containerized batch-loading pipeline for NYC Taxi data in a graph database.",
        "Added a streaming data path with repeat-safe database writes and container orchestration.",
        "Validated data processing, graph ranking and breadth-first search (BFS) on the pipeline."
      ],
      story: "The project required both batch loading and streaming for NYC Taxi data. The task was to move trip data into a graph database and check the pipeline's analyses. The solo project validated data processing and graph searches.",
      tools: ["Docker", "Neo4j", "Kafka Connect", "Kubernetes", "Minikube"],
      skills: ["docker", "neo4j", "kafka", "kubernetes"],
      links: []
    },
    {
      id: "breast",
      name: "Breast Cancer Histopathology: ViT, GNN and Hybrid",
      short: "Histopathology hybrid",
      domains: ["cv", "ml"],
      when: "Oct to Dec 2025",
      context: "",
      team: "Team of three",
      summary: "A comparison of a vision transformer (ViT), a graph neural network (GNN) and a hybrid model for classifying breast tissue images.",
      did: [
        "Ran frozen-encoder hybrid fusion experiments, combining fixed image and graph model features.",
        "Reproduced fold-one results with 98.30% for the hybrid and 98.20% for the ViT, a 0.1-point gap from one run."
      ],
      story: "The team compared image-based and cell-relationship approaches on breast tissue images. Latika's part was the frozen-encoder hybrid fusion experiments. In the fold-one run, the hybrid scored 98.30% and the ViT scored 98.20%, a 0.1-point difference.",
      result: {
        kind: "bars",
        unit: "%",
        min: 80,
        label: "Fold-one result from one run. Both results are shown for comparison.",
        rows: [
          { name: "Hybrid", value: 98.30 },
          { name: "ViT", value: 98.20 }
        ]
      },
      skills: [],
      links: []
    },
    {
      id: "smartgrid",
      name: "Smart Grid Load Forecasting",
      short: "Load forecasting",
      domains: ["ml", "data"],
      when: "Jul to Aug 2025",
      context: "",
      team: "",
      summary: "A dashboard for comparing power-load forecasts and checking whether input data has drifted.",
      did: [
        "Built a database of forecasting inputs and a dashboard using synthetic weather data.",
        "Compared ARIMA and gradient boosting using mean absolute error (MAE), and added checks for changes in input data."
      ],
      story: "Power-load forecasts can be affected when input data changes. The project compared two forecasting approaches and included checks for data drift. The dashboard presents the comparison and checks together.",
      tools: ["PostgreSQL", "Streamlit"],
      skills: ["postgresql", "streamlit"],
      links: [
        { label: "Code", url: "https://github.com/latikadekate123/Smartgrid-Power-System-Load-Forecasting" }
      ]
    },
    {
      id: "textanalyzer",
      name: "Advanced Text Analyzer",
      short: "Text analyzer",
      domains: ["rag", "viz"],
      when: "",
      context: "",
      team: "",
      summary: "A text analysis tool that presents sentiment and named entities in a visual form.",
      did: [
        "Analyzed text sentiment and identified named entities.",
        "Presented the analysis in interactive visualizations."
      ],
      story: "Text contains sentiment and named entities that can be difficult to scan. The project analyzed both and presented the output visually.",
      tools: ["FinBERT", "SpaCy", "D3.js"],
      skills: ["d3"],
      links: []
    },
    {
      id: "citypulse",
      name: "CityPulse Smart Transit",
      short: "CityPulse",
      domains: ["data"],
      when: "",
      context: "",
      team: "",
      summary: "A transit dashboard for structured transit data from an API.",
      did: [
        "Structured transit data in a relational database.",
        "Built a dashboard to present transit data."
      ],
      story: "Transit information from an API needed a structured place to support a dashboard. The project organized the data and presented it visually.",
      tools: ["PostgreSQL", "MTA API", "Streamlit"],
      skills: ["postgresql", "streamlit"],
      links: []
    },
    {
      id: "teammanager",
      name: "Smart Team Manager",
      short: "Team Manager",
      domains: ["sys"],
      when: "",
      context: "",
      team: "",
      summary: "A shared team planner with a backend and a browser interface.",
      did: [
        "Built a backend and browser interface for the shared planner.",
        "Connected the application for shared editing and packaged it in a container."
      ],
      story: "A shared planner needs a browser interface and a way to communicate changes. The project connected the interface to a backend and packaged the application.",
      tools: ["Go", "React", "WebSockets", "Yjs", "Docker"],
      skills: ["go", "javascript", "docker"],
      links: []
    },
    {
      id: "wine",
      name: "White Wine Quality",
      short: "Wine quality",
      domains: ["ml", "data"],
      when: "",
      context: "",
      team: "Team of four, shared contributions",
      summary: "A comparison of seven models for predicting white-wine quality from 4,898 samples.",
      did: [
        "Compared seven regression models on 4,898 samples using one held-out 30% split.",
        "Recorded Random Forest as the strongest model on that split, with an R² of 0.53."
      ],
      story: "The team needed to compare regression approaches for wine-quality prediction. Four people shared the project work across seven models and one held-out split. Random Forest had an R² of 0.53 on that split.",
      result: {
        kind: "text",
        big: "R² 0.53",
        text: "Random Forest on one held-out 30% split."
      },
      skills: [],
      links: []
    },
    {
      id: "microplastic",
      name: "Microplastic Scrollytelling",
      short: "Microplastic story",
      domains: ["viz"],
      when: "",
      context: "CSE 578 Data Visualization",
      team: "Team of six",
      summary: "A scroll-driven visual story about microplastics in the world's oceans.",
      did: [
        "Built the world map, stacked bar and donut views.",
        "Linked the views with lasso selection, a way to select marks by drawing around them."
      ],
      story: "The six-person team presented ocean microplastic information as a visual story. Latika built the map and two chart views, then linked them so selections could be followed across views.",

      skills: [],
      links: []
    }
  ],

  experience: [
    {
      role: "Research Intern",
      org: "DaRL Lab, School of Computing and Augmented Intelligence, Arizona State University",
      where: "Tempe, AZ",
      when: "May 2026 to Aug 2026",
      summary: "Researched how action delays affect traffic-signal controllers trained in simulation.",
      points: [
        "Ran and validated action-delay experiments on ASU's Sol cluster, troubleshooting failed or inconsistent runs.",
        "Compared results across settings, synthesized research on action-delay methods and traced benchmark code.",
        "Documented experiment gaps and reproducibility notes."
      ],
      tools: ["SLURM", "LibSignal", "SUMO", "CityFlow"]
    },
    {
      role: "ML & DS Coordinator",
      org: "Google Developer Student Clubs, SIES GST",
      where: "Mumbai, India",
      when: "Jul 2022 to Apr 2024",
      summary: "Co-led student learning programs and events in machine learning and data science.",
      points: [
        "Co-led a 10-week machine-learning and data-science program for 100+ students.",
        "Developed the workshop curriculum and mentored students through the program.",
        "Organized hackathons and coding events."
      ],
      tools: []
    },
    {
      role: "SEO Intern",
      org: "Help For Coders",
      where: "Mumbai, India",
      when: "Dec 2021 to Apr 2023",
      summary: "Analyzed website search and engagement data to guide page-level recommendations.",
      points: [
        "Analyzed keyword, traffic, ranking and engagement data across analytics and search records.",
        "Compared records across tools to find inconsistencies and made page-level recommendations, some of which were implemented."
      ],
      tools: ["Google Analytics", "Google Search Console", "Semrush", "Excel"]
    },
    {
      role: "Machine Learning & Image Processing Intern",
      org: "S.I.E.S. Graduate School of Technology",
      where: "Mumbai, India",
      when: "27 Jun to 2 Jul 2022",
      summary: "Completed a credit-card fraud detection project and image preprocessing work.",
      points: [
        "Completed a credit-card fraud detection project.",
        "Cropped, augmented and normalized images."
      ],
      tools: ["Python", "TensorFlow", "scikit-learn", "OpenCV"]
    }
  ],

  education: [
    {
      school: "Arizona State University",
      degree: "M.S. Data Science, Analytics and Engineering (Electrical Engineering)",
      detail: "Expected Dec 2026. GPA 3.93 / 4.00. Courses: Data Visualization, Statistics for Data Analysts, Statistical Machine Learning, Data Processing at Scale, Artificial Neural Computation, Probability & Random Processes, Data Mining, Knowledge Representation and Reasoning, Machine Vision and Pattern Recognition, Data Science Capstone."
    },
    {
      school: "S.I.E.S. Graduate School of Technology (University of Mumbai)",
      degree: "B.E. Electronics & Telecommunication Engineering",
      detail: "Aug 2020 to Jun 2024. GPA 3.71 / 4.00."
    }
  ],

  recognition: [
    {
      title: "NASA Space Apps Challenge 2025",
      text: "Team Nebulizers, a five-person team, won in Phoenix, AZ and advanced to the Global Judging Round.",
      project: "astranode"
    },
    {
      title: "Registered Design, India (No. 415110-001)",
      text: "A jointly developed 6-layer, dual-band microstrip antenna design for Wi-Fi, registered in 2024. Team of five."
    },
    {
      title: "Google Cloud Career Practitioners Certificate",
      text: "Cloud Engineering and Data Science / ML tracks, Jan 2023."
    }
  ]
};
