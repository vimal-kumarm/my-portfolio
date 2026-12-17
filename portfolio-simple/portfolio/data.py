"""All portfolio content lives here. Edit this file to change the site."""

PORTFOLIO = {
    "name": "Vimalkumar M",
    "title": "Software Developer",
    "roles": [
        "Software Developer",
        "Python Backend Engineer",
        "React Developer",
        "Generative AI Builder"
    ],
    "availability": "Open to software developer roles",
    "lede": "Computer Science Engineering graduate who builds scalable web applications, REST APIs and AI-powered products, from the Django or FastAPI service to the React screen on top of it.",
    "about": [
        "I am a Computer Science Engineering graduate with a strong interest in software development, backend engineering and Generative AI. I enjoy building web applications, REST APIs and AI-powered applications using Python, FastAPI, Django, React and modern AI technologies.",
        "My favourite work sits where a clean API meets a useful interface: a voice agent that answers train queries over a phone call, or a learning planner that turns a goal into a roadmap."
    ],
    "email": "vimalkumarm196@gmail.com",
    "phone": "+91 79048 88780",
    "github": "https://github.com/vimal-kumarm",
    "linkedin": "https://www.linkedin.com/in/vimalkumar-m-1a0a812a6",
    "credly": "https://www.credly.com/users/vimal-kumar-m.77634518",
    "contact_heading": "Let's build something together.",
    "contact_text": "Open to software developer, Python backend and GenAI roles. Tamil Nadu, India.",
    "console": {
        "name": "Vimalkumar M",
        "role": "Software Developer",
        "stack": [
            "Python",
            "Django",
            "FastAPI",
            "React",
            "MySQL",
            "PostgreSQL"
        ],
        "genai": [
            "LLMs",
            "RAG",
            "MCP"
        ],
        "degree": "B.E. CSE",
        "cgpa": 7.9,
        "university_rank_holder": True,
        "internship_months": 5,
        "location": "Tamil Nadu, India",
        "open_to_work": True
    },
    "facts": [
        {
            "label": "Degree",
            "value": "B.E. Computer Science & Engineering"
        },
        {
            "label": "CGPA",
            "value": "7.9 / 10"
        },
        {
            "label": "Distinction",
            "value": "University Rank Holder"
        },
        {
            "label": "Location",
            "value": "Salem / Dharmapuri, Tamil Nadu"
        },
        {
            "label": "Experience",
            "value": "5-month developer internship"
        }
    ],
    "stats": [
        {
            "value": 7.9,
            "suffix": "",
            "decimals": 1,
            "label": "CGPA in B.E. CSE"
        },
        {
            "value": 5,
            "suffix": " mo",
            "decimals": 0,
            "label": "Software development internship"
        },
        {
            "value": 7,
            "suffix": "",
            "decimals": 0,
            "label": "Certifications earned"
        },
        {
            "value": 4,
            "suffix": "",
            "decimals": 0,
            "label": "Projects built"
        }
    ],
    "skills": [
        {
            "name": "Languages",
            "items": [
                {
                    "name": "Python",
                    "hot": True
                },
                {
                    "name": "Java",
                    "hot": False
                },
                {
                    "name": "JavaScript",
                    "hot": False
                }
            ]
        },
        {
            "name": "Frontend",
            "items": [
                {
                    "name": "React.js",
                    "hot": True
                },
                {
                    "name": "HTML",
                    "hot": False
                },
                {
                    "name": "CSS",
                    "hot": False
                },
                {
                    "name": "Bootstrap",
                    "hot": False
                }
            ]
        },
        {
            "name": "Backend",
            "items": [
                {
                    "name": "Django",
                    "hot": True
                },
                {
                    "name": "FastAPI",
                    "hot": True
                },
                {
                    "name": "REST APIs",
                    "hot": False
                }
            ]
        },
        {
            "name": "Database",
            "items": [
                {
                    "name": "MySQL",
                    "hot": False
                },
                {
                    "name": "PostgreSQL",
                    "hot": False
                },
                {
                    "name": "SQLite",
                    "hot": False
                }
            ]
        },
        {
            "name": "AI / GenAI",
            "items": [
                {
                    "name": "LLMs",
                    "hot": True
                },
                {
                    "name": "RAG",
                    "hot": True
                },
                {
                    "name": "MCP",
                    "hot": True
                },
                {
                    "name": "AI API Integration",
                    "hot": False
                }
            ]
        },
        {
            "name": "Tools",
            "items": [
                {
                    "name": "Git",
                    "hot": False
                },
                {
                    "name": "GitHub",
                    "hot": False
                },
                {
                    "name": "Docker",
                    "hot": False
                },
                {
                    "name": "Streamlit",
                    "hot": False
                }
            ]
        }
    ],
    "projects": [
        {
            "title": "AI Call Agent for Train Booking",
            "category": "GenAI voice agent",
            "description": "An AI voice assistant that handles train booking and customer support over a normal phone call. The caller speaks, the agent understands, looks up live train details through tools, and answers in a natural voice.",
            "tech": [
                "Python",
                "FastAPI",
                "Twilio",
                "ElevenLabs",
                "MCP",
                "REST API"
            ],
            "featured": True,
            "features": [
                "Voice interaction",
                "Train status",
                "Train location",
                "Arrival information",
                "Seat availability",
                "Advance booking",
                "Customer support",
                "MCP and Twilio integration"
            ],
            "metrics": [
                {
                    "value": "70%",
                    "label": "less manual call handling"
                },
                {
                    "value": "40%",
                    "label": "better booking efficiency"
                }
            ],
            "flow": [
                {
                    "code": "IN",
                    "title": "Caller",
                    "text": "Dials the train helpline and speaks a request."
                },
                {
                    "code": "TW",
                    "title": "Twilio",
                    "text": "Receives the call and streams the audio to the backend."
                },
                {
                    "code": "API",
                    "title": "FastAPI service",
                    "text": "Runs the conversation and exposes /api endpoints."
                },
                {
                    "code": "MCP",
                    "title": "MCP tools",
                    "text": "Train status, location, arrival time, seats and booking."
                },
                {
                    "code": "TTS",
                    "title": "ElevenLabs",
                    "text": "Turns the answer into natural speech for the caller."
                }
            ],
            "link": "https://github.com/vimal-kumarm"
        },
        {
            "title": "AI Learning Path Generator",
            "category": "GenAI",
            "description": "Recommends personalised learning paths with curated YouTube resources and saves them to Google Drive. Improved learning efficiency by 35% and cut resource search time by 40%.",
            "tech": [
                "Python",
                "Streamlit",
                "LLM",
                "MCP",
                "YouTube API"
            ],
            "featured": False,
            "features": [],
            "metrics": [],
            "flow": [],
            "link": "https://github.com/vimal-kumarm"
        },
        {
            "title": "Fake News Detection",
            "category": "Machine learning",
            "description": "An NLP classifier that predicts whether a news article is real or fake, served through a Flask REST API.",
            "tech": [
                "Python",
                "NLP",
                "Machine Learning",
                "Flask"
            ],
            "featured": False,
            "features": [],
            "metrics": [],
            "flow": [],
            "link": "https://github.com/vimal-kumarm"
        },
        {
            "title": "Land Registration Application",
            "category": "Web application",
            "description": "A web application for managing land registration records and the workflow around them, backed by a relational database.",
            "tech": [
                "Backend",
                "Database",
                "Web app"
            ],
            "featured": False,
            "features": [],
            "metrics": [],
            "flow": [],
            "link": "https://github.com/vimal-kumarm"
        }
    ],
    "experience": [
        {
            "role": "Junior Software Developer Intern",
            "company": "Focal Skill Development Pvt. Ltd.",
            "duration": "5 months",
            "points": [
                "Built responsive web applications and integrated REST APIs using modern development practices.",
                "Strengthened skills in Git, React and SQL queries while contributing to real-world projects."
            ]
        }
    ],
    "education": [
        {
            "title": "B.E. Computer Science & Engineering",
            "institution": "Shreenivasa Engineering College",
            "score": "7.9 CGPA",
            "period": "2022 – 2026"
        },
        {
            "title": "Class XII",
            "institution": "Dr. Ramadass Higher Secondary School",
            "score": "76%",
            "period": ""
        },
        {
            "title": "Class X",
            "institution": "",
            "score": "66%",
            "period": ""
        }
    ],
    "certificates": [
        {
            "name": "Software Testing",
            "provider": "NPTEL",
            "issued": "",
            "url": "https://www.image2url.com/r2/default/images/1782920692432-20433780-4001-4a81-8ee4-b55f198e256f.png"
        },
        {
            "name": "Artificial Intelligence Fundamentals",
            "provider": "IBM",
            "issued": "",
            "url": "https://www.credly.com/badges/20e8473b-f995-413c-9603-a97c27b263d5"
        },
        {
            "name": "Google Cloud Data Analytics Certificate",
            "provider": "Google Cloud",
            "issued": "",
            "url": "https://www.credly.com/badges/1579b7c7-6d72-44a7-98b7-5ba0573d21d5"
        },
        {
            "name": "Oracle Cloud Certification",
            "provider": "Oracle",
            "issued": "",
            "url": ""
        },
        {
            "name": "Build Your Own Responsive Website",
            "provider": "NxtWave CCBP Academy",
            "issued": "",
            "url": "https://certificates.ccbp.in/academy/build-your-own-responsive-website?id=KDGAXJNZJG"
        },
        {
            "name": "Static Website",
            "provider": "NxtWave CCBP Academy",
            "issued": "",
            "url": "https://certificates.ccbp.in/academy/static-website?id=DVWSXBUJQA"
        },
        {
            "name": "MCP Project (Model Context Protocol)",
            "provider": "NxtWave CCBP 4.0 Academy",
            "issued": "24 Aug 2025",
            "url": "https://www.image2url.com/r2/default/images/1795854158900-edd63e90-7c4d-41a9-9f18-881392f3e0b2.jpeg"
        }
    ]
}
