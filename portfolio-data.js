/*
  Portfolio content. Every fact here comes from Latika's verified record.
  Add a number only if you can say where it was measured.

  Poster "cover" ids map to drawings in js/covers.js.
  "figure" says whether a cover plots real results ("data") or is an illustration.
*/
window.PORTFOLIO = {
  areas: [
    { id: "all",  label: "All posters" },
    { id: "llm",  label: "LLMs & AI safety" },
    { id: "cv",   label: "Computer vision" },
    { id: "ml",   label: "Machine learning" },
    { id: "data", label: "Data & pipelines" },
    { id: "viz",  label: "Visualization" },
    { id: "sys",  label: "Systems" }
  ],

  projects: [
    {
      id: "ragredteam", cover: "redteam", figure: "data",
      title: "RAG Red Team Build",
      subtitle: "Prompt-injection defenses for a tool-using AI agent",
      areas: ["llm", "ml"],
      when: "Nov – Dec 2026", context: "Personal project", team: "Solo, AI-assisted build",
      abstract: "Can instructions hidden in a ticket or help article trick an AI help-desk agent into acting against the user? I built the agent, the attacks and the defenses, then measured all three.",
      did: [
        "Built a red-team harness and a tool-using RAG help-desk agent for a fictional company, with mocked tools, and tested 126 prompt-injection attacks and 100 normal tasks on Llama 3.1 8B and Qwen 2.5 7B.",
        "Combined least privilege, an injection classifier and an action check against the user's request. Attack success fell from 28% (Llama) and 25% (Qwen) to 10% on both, while normal tasks stayed at 95% and 98%.",
        "The action check stopped all 37 hijacked refunds and emails per model.",
        "Locked the settings by hash, then ran 78 held-out attacks built from AgentDojo's templates once: none succeeded against the recommended setup on either model (4 and 8 undefended)."
      ],
      key: { big: "28% → 10%", label: "attack success on Llama 3.1 8B, 126 dev attacks" },
      tools: ["Python", "Ollama", "FastAPI", "Hugging Face", "pytest", "GitHub Actions"],
      note: "Built with Claude as an AI coding and debugging aid; every change reviewed before commit. All systems are fictional with mocked tools.",
      links: [
        { label: "Results page", url: "https://latikadekate123.github.io/rag-redteam-build/" },
        { label: "Code", url: "https://github.com/latikadekate123/rag-redteam-build" }
      ]
    },
    {
      id: "ragpoison", cover: "poison", figure: "illustration",
      title: "Stealthy Data Poisoning in RAG",
      subtitle: "Can detectors spot poisoned documents that read like clean ones?",
      areas: ["llm", "ml", "viz"],
      when: "Mar – Apr 2026", context: "CSE 579 Knowledge Representation and Reasoning", team: "Team of five",
      abstract: "Poisoned documents can slip into a retrieval system's knowledge base. Our team tested five detectors on Natural Questions with Llama 3.1 8B. My part was the analysis that explained why they struggled.",
      did: [
        "Built the study's final dashboard, the t-SNE embedding analysis and the detector, mitigation and RAG plots.",
        "Wrote a three-category failure taxonomy that groups failures by what the embedding sees, not by detector.",
        "Showed that poisoned documents sit inside clean neighborhoods in embedding space, which is why detection was near chance."
      ],
      key: { big: "0.527", label: "mean detector AUC across 5 poisoned variants (0.5 = chance)" },
      tools: ["Python", "LangChain", "ChromaDB", "Llama 3.1", "t-SNE"],
      note: "Cover illustrates the overlap; it is not the study's t-SNE plot.",
      links: [
        { label: "Team dashboard", url: "https://vpate160.github.io/KRR-Final-Project/results/module4_visualization_report.html" },
        { label: "Code", url: "https://github.com/latikadekate123/KRR-Final-Project" }
      ]
    },
    {
      id: "slam", cover: "slam", figure: "data",
      title: "Smart-Sighted SLAM",
      subtitle: "Masking moving objects before a camera maps the room",
      areas: ["cv", "ml"],
      when: "Mar – May 2026", context: "EEE 515 Machine Vision and Pattern Recognition", team: "Team of four, shared work",
      abstract: "People walking through a scene confuse camera-only mapping (SLAM). We masked moving regions before ORB-SLAM3 extracted features, instead of rebuilding the SLAM backend.",
      did: [
        "Built an offline monocular SLAM pipeline on ORB-SLAM3 with webcam calibration, replay, masking and trajectory evaluation.",
        "Compared four masking strategies: PyrLK and Farneback optical flow, learned RAFT flow, and YOLO person masks.",
        "On TUM freiburg1_desk, masking cut Sim(3) RMSE from 16.90 cm to 2.60 cm (Farneback), 3.21 cm (PyrLK) and 3.34 cm (RAFT)."
      ],
      key: { big: "16.9 → 2.6 cm", label: "Sim(3) RMSE, one TUM sequence, 3 runs per setting" },
      tools: ["C++ (ORB-SLAM3)", "Python", "OpenCV", "RAFT", "YOLO", "PyTorch"],
      note: "One sequence; the unmasked baseline varied widely between runs. Runs offline, not in real time.",
      links: []
    },
    {
      id: "breast", cover: "tissue", figure: "data",
      title: "ViT + GNN Fusion for Histopathology",
      subtitle: "Does a cell graph add anything to a Vision Transformer?",
      areas: ["cv", "ml"],
      when: "Oct – Dec 2025", context: "EEE 511 Artificial Neural Computation", team: "Team of three",
      abstract: "Breast tissue images (BreaKHis, 40x) classified as benign or malignant. Teammates built the ViT and GNN baselines; I designed and ran the hybrid fusion experiments.",
      did: [
        "Froze both trained encoders and trained only a small MLP fusion head on their combined features, to keep compute modest and limit overfitting.",
        "Analyzed the hybrid results against both baselines on the fold-1 reproduction."
      ],
      key: { big: "98.3% vs 98.2%", label: "hybrid vs ViT accuracy, fold 1, one run" },
      tools: ["PyTorch", "Vision Transformer", "Graph attention network", "scikit-learn"],
      note: "A 0.1-point gap from one fold and one run is not evidence that fusion helps. Not a clinical tool.",
      links: [{ label: "Code", url: "https://github.com/latikadekate123/Breast-Cancer-Clasification" }]
    },
    {
      id: "astranode", cover: "graph", figure: "illustration",
      title: "AstraNode",
      subtitle: "GraphRAG search across 600+ NASA publications",
      areas: ["llm", "data"],
      when: "Oct – Nov 2025", context: "NASA Space Apps Challenge 2025", team: "Team Nebulizers, five people",
      abstract: "A research tool that connects NASA papers through a Neo4j knowledge graph instead of treating them as isolated documents.",
      did: [
        "Shared the team's work building the knowledge graph and application with Gemini and Llama models.",
        "Won the Phoenix, AZ event with Team Nebulizers and advanced to the Global Judging Round."
      ],
      key: { big: "Phoenix winner", label: "NASA Space Apps 2025, advanced to global judging" },
      tools: ["Neo4j", "LangChain", "FastAPI", "React", "D3.js"],
      links: [{ label: "Code", url: "https://github.com/International-NASA-Space-App-Hackathon/AstraNode" }]
    },
    {
      id: "urban", cover: "taxi", figure: "illustration",
      title: "NYC Taxi Streaming Pipeline",
      subtitle: "From a batch graph workflow to Kafka on Kubernetes",
      areas: ["data", "sys"],
      when: "Fall 2025", context: "CSE 511 Data Processing at Scale", team: "Solo",
      abstract: "March 2022 NYC taxi trips loaded into a Neo4j graph, first in batches, then as a stream.",
      did: [
        "Built a Dockerized Neo4j batch workflow with PageRank and BFS over the trip graph.",
        "Implemented Kafka Connect ingestion into Neo4j with idempotent Cypher MERGE, on Kubernetes (Minikube).",
        "Debugged Kafka listener and in-cluster networking, then ran ETL, PageRank and BFS on the streaming pipeline."
      ],
      key: { big: "Batch → stream", label: "Docker, Kafka, Kubernetes, Neo4j" },
      tools: ["Python", "Docker", "Kafka", "Kubernetes", "Neo4j"],
      links: []
    },
    {
      id: "smartgrid", cover: "forecast", figure: "illustration",
      title: "Smart Grid Load Forecasting",
      subtitle: "ARIMA vs gradient boosting, with drift checks",
      areas: ["ml", "data"],
      when: "Jul – Aug 2025", context: "Grew out of STP 550 Statistical Machine Learning", team: "Course work with a partner, extended solo",
      abstract: "A forecasting app that compares two approaches on forecast error and checks whether the input data has drifted.",
      did: [
        "Extended a course project into an app with a PostgreSQL feature store and a Streamlit dashboard.",
        "Compared ARIMA with gradient boosting on mean absolute error instead of assuming either would win, and added drift checks. Weather inputs are synthetic."
      ],
      key: { big: "2 models", label: "compared on MAE, with drift checks" },
      tools: ["Python", "PostgreSQL", "ARIMA", "Gradient boosting", "Streamlit"],
      links: [
        { label: "Code", url: "https://github.com/latikadekate123/Smartgrid-Power-System-Load-Forecasting" },
        { label: "App (may take a minute to wake)", url: "https://smartgrid-power-system.streamlit.app/" }
      ]
    },
    {
      id: "wine", cover: "wine", figure: "data",
      title: "White Wine Quality",
      subtitle: "Seven regression models, one honest comparison",
      areas: ["ml", "data"],
      when: "Mar – May 2025", context: "DSE 501 Statistics for Data Analysts", team: "Team of four",
      abstract: "4,898 white wines, 11 chemical measurements, one quality score. Correlation first, then seven models on the same split.",
      did: [
        "Ran a correlation analysis first: alcohol (+0.44) and density (−0.31) were the strongest correlates of quality.",
        "Compared seven regression models on one held-out 30% split; Random Forest did best (R² 0.53, RMSE 0.60)."
      ],
      key: { big: "R² 0.53", label: "Random Forest, single held-out 30% split" },
      tools: ["Python", "scikit-learn", "pandas"],
      note: "One split, no cross-validation or tuning.",
      links: []
    },
    {
      id: "microplastic", cover: "ocean", figure: "illustration",
      title: "Microplastic Scrollytelling",
      subtitle: "A scroll-driven story about plastic in the oceans",
      areas: ["viz"],
      when: "Mar – May 2025", context: "CSE 578 Data Visualization", team: "Team of six",
      abstract: "A six-person D3.js story about global microplastic pollution. I built the map and the views linked to it.",
      did: [
        "Built the world map, stacked-bar and donut-chart views.",
        "Linked them with lasso selection from map to bar to donut, plus an ocean-region dropdown and tooltips.",
        "Simplified, cleaned and preprocessed the large dataset behind them."
      ],
      key: { big: "3 linked views", label: "map → stacked bar → donut" },
      tools: ["D3.js", "JavaScript", "HTML/CSS", "SVG", "GeoJSON"],
      links: []
    },
    {
      id: "textanalyzer", cover: "text", figure: "illustration",
      title: "Advanced Text Analyzer",
      subtitle: "Sentiment and named entities, visualized",
      areas: ["llm", "viz"],
      when: "Aug – Sep 2025", context: "Personal project", team: "Solo",
      abstract: "Paste in text and see its sentiment and the people, places and organizations in it.",
      did: [
        "Combined FinBERT sentiment analysis and SpaCy entity recognition with a D3.js visualization layer.",
        "Kept the NLP processing separate from the interface so each part could be tested and changed on its own.",
        "Used Claude Code and Codex to prototype and debug, reviewing every generated change."
      ],
      key: { big: "FinBERT + SpaCy", label: "sentiment and entities in one view" },
      tools: ["Python", "FinBERT", "SpaCy", "D3.js"],
      links: [{ label: "Code", url: "https://github.com/latikadekate123/Advanced-Text-Analyzer" }]
    },
    {
      id: "teammanager", cover: "sync", figure: "illustration",
      title: "Smart Team Manager",
      subtitle: "A shared planner where edits sync live",
      areas: ["sys"],
      when: "Feb – Mar 2026", context: "Personal project", team: "Solo",
      abstract: "A team planner with a Go backend and a React front end, connected over WebSockets.",
      did: [
        "Built the Go backend and React + Vite front end, packaged with Docker.",
        "Integrated Yjs for conflict-free syncing rather than writing a sync algorithm from scratch, and tested collaboration behavior."
      ],
      key: { big: "Live sync", label: "Go, React, WebSockets, Yjs" },
      tools: ["Go", "React", "WebSockets", "Yjs", "Docker"],
      links: [{ label: "Code", url: "https://github.com/latikadekate123/Smart-Team-Manager" }]
    },
    {
      id: "citypulse", cover: "transit", figure: "illustration",
      title: "CityPulse Smart Transit",
      subtitle: "Transit data modeled properly, with a dashboard on top",
      areas: ["data"],
      when: "Jun – Jul 2025", context: "Personal project", team: "Solo",
      abstract: "Transit data in a relational schema instead of loose API records, with support for the live MTA API.",
      did: [
        "Modeled transit data in a PostgreSQL schema.",
        "Built a Streamlit dashboard and checked it against queries on the transformed data."
      ],
      key: { big: "PostgreSQL", label: "relational model under a Streamlit dashboard" },
      tools: ["PostgreSQL", "Python", "Streamlit"],
      links: [{ label: "Code", url: "https://github.com/latikadekate123/City-Pulse-Smart-Transit-System-using-SQL" }]
    }
  ],

  experience: [
    {
      logo: "img/logos/asu-vertical.png", logoBg: "light",
      role: "Research Intern", track: "Research", slot: { big: "2026", small: "May – Aug" },
      org: "DaRL Lab, School of Computing and Augmented Intelligence, Arizona State University",
      where: "Tempe, AZ", when: "May – Aug 2026",
      points: [
        "Ran and validated action-delay experiments for the Sim2Signal benchmark on ASU's Sol cluster with SLURM, troubleshooting failed or inconsistent runs.",
        "Trained reinforcement-learning agents in LibSignal with SUMO and CityFlow, and traced benchmark code across agents and environments.",
        "Co-authored Sim2Signal (3rd of 9 authors), accepted to the AAAI-27 main track."
      ],
      tools: ["SLURM", "LibSignal", "SUMO", "CityFlow"]
    },
    {
      logo: null, initials: "HFC",
      role: "SEO Data Analyst Intern", track: "Analytics", slot: { big: "2021–23", small: "Dec 2021 – Apr 2023" },
      org: "Help For Coders",
      where: "Mumbai, India", when: "Dec 2021 – Apr 2023",
      points: [
        "Analyzed keyword, traffic, ranking and engagement data in Google Analytics, Search Console, Semrush and Excel.",
        "Turned the findings into page-level recommendations, some of which were implemented."
      ],
      tools: ["Google Analytics", "Search Console", "Semrush", "Excel"]
    },
    {
      logo: "img/logos/sies.png", logoBg: "light",
      role: "Machine Learning & Image Processing Intern", track: "Machine learning", slot: { big: "2022", small: "27 Jun – 2 Jul" },
      org: "S.I.E.S. Graduate School of Technology",
      where: "Mumbai, India", when: "27 Jun – 2 Jul 2022",
      points: [
        "Completed a credit card fraud detection project in Python with TensorFlow and scikit-learn.",
        "Did the image preprocessing (cropping, augmentation, normalization) with OpenCV and debugged labeling errors."
      ],
      tools: ["Python", "TensorFlow", "scikit-learn", "OpenCV"]
    }
  ],

  leadership: [
    {
      logo: "img/logos/gdg.png", logoBg: "light",
      role: "ML & DS Coordinator", track: "Community", slot: { big: "2022–24", small: "Jul 2022 – Apr 2024" },
      org: "Google Developer Student Clubs, SIES GST",
      where: "Mumbai, India", when: "Jul 2022 – Apr 2024",
      points: [
        "Co-led a 10-week machine learning and data science program for 100+ students.",
        "Built workshop curriculum and mentored students through Python, data visualization, model building and debugging.",
        "Organized hackathons and coding events."
      ]
    }
  ],

  education: [
    {
      logo: "img/logos/asu-vertical.png", logoBg: "light",
      school: "Arizona State University",
      degree: "M.S., Data Science, Analytics and Engineering (Electrical Engineering)",
      level: "Master of Science", field: "Data Science, Analytics and Engineering (Electrical Engineering)", place: "Tempe, Arizona",
      when: "Jan 2025 – Dec 2026", gpa: "3.93 / 4.00",
      courses: ["Statistical Machine Learning", "Artificial Neural Computation", "Machine Vision and Pattern Recognition", "Knowledge Representation and Reasoning", "Data Mining", "Data Processing at Scale", "Data Visualization", "Probability & Random Processes"]
    },
    {
      logo: "img/logos/sies.png", logoBg: "light",
      school: "S.I.E.S. Graduate School of Technology, University of Mumbai",
      degree: "B.E., Electronics & Telecommunication Engineering",
      level: "Bachelor of Engineering", field: "Electronics & Telecommunication Engineering", place: "Mumbai, India",
      major: "Major in Machine Learning and Artificial Intelligence",
      note: "My final-year project became a registered antenna design (India, No. 415110-001).",
      when: "Aug 2020 – Jun 2024", gpa: "3.71 / 4.00",
      courses: []
    }
  ],

  recognition: [
    {
      logo: "img/logos/aaai-mark.png", logoBg: "dark",
      title: "Paper accepted to AAAI-27 (main track)", short: "AAAI-27 paper", year: "2026", color: "var(--accent)",
      text: "Sim2Signal: Sim-to-Real Benchmarks for Traffic Signal Control. 3rd of 9 authors.",
      link: { label: "Project page", url: "https://darl-libsignal.github.io/Sim2SignalWebsite/" }
    },
    {
      logo: "img/logos/spaceapps.png", logoBg: "dark",
      title: "NASA Space Apps Challenge 2025, Phoenix winner", short: "NASA Space Apps", year: "2025", color: "var(--c-data)",
      text: "With Team Nebulizers for AstraNode; advanced to the Global Judging Round.",
      open: "astranode"
    },
    {
      logo: null, icon: "design",
      title: "Registered Design, India (No. 415110-001)", short: "Registered design", year: "2024", color: "var(--c-sys)",
      text: "A 6-layer, dual-band microstrip antenna design for Wi-Fi, registered in 2024. Co-registrant on a team of five."
    },
    {
      logo: "img/logos/google-cloud.svg", logoBg: "light",
      title: "Google Cloud Career Practitioners Certificate", short: "Google Cloud", year: "2023", color: "var(--c-viz)",
      text: "Cloud Engineering and Data Science / ML tracks, January 2023."
    }
  ],

  skills: [
    { group: "Languages & data", items: ["Python", "SQL", "PostgreSQL", "pandas", "NumPy", "PySpark", "Neo4j", "Kafka", "Java", "Go", "JavaScript", "Bash"] },
    { group: "Machine learning", items: ["PyTorch", "scikit-learn", "TensorFlow", "Hugging Face", "Vision Transformers", "Graph neural networks", "Model evaluation"] },
    { group: "LLMs & AI safety", items: ["RAG", "LangChain", "ChromaDB", "Ollama", "LLM evaluation", "Prompt-injection testing"] },
    { group: "Vision & research", items: ["OpenCV", "YOLO", "RAFT", "ORB-SLAM3", "Reinforcement learning", "SUMO", "CityFlow", "SLURM"] },
    { group: "Engineering", items: ["Docker", "Kubernetes", "FastAPI", "pytest", "GitHub Actions", "Git", "Linux", "Streamlit", "D3.js", "Tableau"] }
  ],
  familiar: ["GCP", "Power BI"]
};
