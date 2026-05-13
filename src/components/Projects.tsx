import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const PROJECT_ROLES = {
    ALL: 'All',
    FULL_STACK_DEV: 'Full Stack Dev',
    AI_ENGINEER: 'AI Engineer',
    DATA_ANALYST: 'Data Analyst',
    ML_ENGINEER: 'ML Engineer',
} as const;

export type ProjectRole = typeof PROJECT_ROLES[keyof typeof PROJECT_ROLES];

interface Project {
    id: number;
    title: string;
    problem: string;
    solution: string;
    tags: string[];
    emoji: string;
    link: string;
    github: string;
    color: string;
    project_role: ProjectRole;
}

const projects: Project[] = [

    {
        id: 1,
        title: "Laundry Link",
        problem: "Inefficient communication between 200+ students and staff caused delays in laundry pickups.",
        solution: "A management system streamlining requests & issue reporting using React, Node.js, & PostgreSQL.",
        tags: ["React TS", "Node.js", "PostgreSQL", "Prisma", "JWT"],
        emoji: "🧺",
        link: "https://laundrylinkk.netlify.app/",
        github: "https://github.com/mxm-1x/frontend",
        color: "#3b82f6", // Blue
        project_role: PROJECT_ROLES.FULL_STACK_DEV
    },
    {
        id: 2,
        title: "Formiqa",
        problem: "Presentations often lack interactivity, making it hard to gauge audience engagement in real-time.",
        solution: "Real-time engagement platform for live Q&A, polling, and sentiment-analyzed feedback.",
        tags: ["React", "Socket.io", "Node.js", "PostgreSQL"],
        emoji: "💬",
        link: "https://formiqa.vercel.app/",
        github: "https://github.com/mxm-1x/formiqa.git",
        color: "#8b5cf6", // Violet
        project_role: PROJECT_ROLES.FULL_STACK_DEV
    },
    {
        id: 3,
        title: "Get Notey",
        problem: "Users struggle to organize 'brain-dumped' notes and retrieve meaningful insights later.",
        solution: "AI-powered note-taking app with personalized AI to organize and surface relevant information.",
        tags: ["Next.js", "Convex", "Clerk", "Langchain", "Gemini API"],
        emoji: "🧠",
        link: "https://get-notey.vercel.app/",
        github: "https://github.com/mxm-1x/get-notey.git",
        color: "#f59e0b", // Amber
        project_role: PROJECT_ROLES.AI_ENGINEER
    },
    {
        id: 4,
        title: "Zomato: Restaurant Success Factor Analysis",
        problem: "Analyzing the factors that contribute to the success of restaurants in a particular area.",
        solution: "This project performs a deep dive into restaurant performance data to identify the key drivers of high ratings and customer engagement. By analyzing factors such as pricing, online ordering capabilities, and table booking services, we provide actionable insights for restaurant owners and stakeholders.",
        tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
        emoji: "📊",
        link: "https://github.com/mxm-1x/zomato",
        github: "https://github.com/mxm-1x/zomato",
        color: "#f50b0bff", // Amber
        project_role: PROJECT_ROLES.DATA_ANALYST
    },
    {
        id: 5,
        title: "Insurance Cost Predictor",
        problem: "Analyzing what drives restaurant success—such as ratings, pricing, and customer engagement—in a competitive local market.",
        solution: "This project uses Python-based data analysis and visualization to identify key factors influencing restaurant performance, including pricing, online ordering, and table booking. It delivers actionable insights through EDA and basic machine learning to help optimize business decisions and improve customer satisfaction.",
        tags: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn", "Data Analysis", "Data Visualization", "EDA", "Machine Learning"],
        emoji: "🤖",
        link: " https://insurance-cost-forecasting.streamlit.app/",
        github: "https://github.com/mxm-1x/Insurance_Cost_Predictor/",
        color: "#f50b3eff", // Amber
        project_role: PROJECT_ROLES.ML_ENGINEER
    },
    {
        id: 6,
        title: "RagMind",
        problem: "Extracting specific insights and interacting with large, text-heavy PDF documents is time-consuming and inefficient without automated contextual search.",
        solution: "This project implements a Retrieval-Augmented Generation (RAG) pipeline that extracts text from PDFs, chunks and embeds the data into a containerized ChromaDB vector database, and uses OpenRouter for LLM-powered answer generation through an interactive Python CLI chat interface.",
        tags: ["Python", "RAG", "ChromaDB", "OpenRouter", "Docker", "pypdf", "LLMs"],
        emoji: "📚",
        link: "https://github.com/mxm-1x/RagMind",
        github: "https://github.com/mxm-1x/RagMind",
        color: "#3e0bf5ff", // Purple
        project_role: PROJECT_ROLES.AI_ENGINEER
    },
    {
        id: 7,
        title: "ExcuseAI",
        problem: "Users need an entertaining way to generate believable, human-like excuses for various situations.",
        solution: "An entertaining multi-agent AI web app where users enter a situation and receive believable, human-like excuses generated collaboratively by 5 specialized CrewAI agents. Features a high-performance FastAPI backend and a modern, futuristic React frontend.",
        tags: ["React", "TypeScript", "Vite", "Tailwind CSS 4", "shadcn/ui", "FastAPI", "CrewAI", "Pydantic", "OpenAI"],
        emoji: "🎭",
        link: "https://excuse-ai.streamlit.app/",
        github: "https://github.com/mxm-1x/Excuse-ai",
        color: "#f50b8cff", // Pink
        project_role: PROJECT_ROLES.AI_ENGINEER
    },
    {
        id: 8,
        title: "flowPatch | Agentic AI Newsletter Engine",
        problem: "Need a platform for high-craft newsletter creation that learns writing style rather than just generating generic content.",
        solution: "An agentic AI platform that uses a collaborative multi-agent system (Researcher, Style Matcher, Drafter, Critic) and Atomic RAG to learn a user's writing style. Features an autonomous reflection loop and a Real-Time Thinking UI streaming agent reasoning.",
        tags: ["Next.js 14", "AI Agents", "Atomic RAG", "Server-Sent Events", "Multi-Tenancy"],
        emoji: "💌",
        link: "https://flow-patch-web.vercel.app/",
        github: "https://github.com/mxm-1x/flowPatch",
        color: "#0bf5d4ff", // Cyan
        project_role: PROJECT_ROLES.AI_ENGINEER
    },

];


const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
                opacity: 1,
                y: 0,
                backgroundColor: isHovered ? project.color : "#161616"
            }}
            transition={{
                duration: 0.3,
                delay: index * 0.1,
                backgroundColor: { duration: 0.5, ease: "easeOut" }
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => setIsHovered(!isHovered)}
            className="group relative min-h-[450px] flex flex-col rounded-3xl overflow-hidden cursor-pointer"
        >
            {/* Inner Card (Sticker Area) */}
            <div className="absolute inset-0 z-0">
                {/* Floating Sticker (Emoji) */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        animate={{
                            y: [0, -15, 0],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-9xl filter drop-shadow-2xl"
                    >
                        {project.emoji}
                    </motion.div>
                </div>
            </div>

            {/* Expanding Overlay Wrapper - Handles Hover & Hit Area */}
            <motion.div
                className="relative w-full z-10 flex flex-col mt-auto"
                initial={{ padding: "12px" }}
                animate={{
                    padding: "12px"
                }}
            >
                {/* Inner Black Card Content */}
                <motion.div
                    className="w-full bg-[#050505] flex flex-col overflow-hidden border border-white/10"
                    style={{ borderRadius: "20px" }}
                    animate={{
                        padding: isHovered ? "24px" : "12px"
                    }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Header (Always visible) */}
                    <div className={`flex justify-between w-full shrink-0 ${isHovered ? 'items-start min-h-[32px]' : 'items-center h-[32px]'}`}>
                        <h3 className={`text-2xl font-bold text-white font-syne pr-4 ${isHovered ? 'whitespace-normal' : 'truncate'}`}>
                            {project.title}
                        </h3>
                        <span className={`text-white/50 text-2xl ${isHovered ? 'mt-1' : ''}`}>↗</span>
                    </div>

                    {/* Content (Revealed on hover) */}
                    <motion.div
                        className="space-y-6 overflow-hidden"
                        initial={false}
                        animate={{ 
                            height: isHovered ? "auto" : 0, 
                            opacity: isHovered ? 1 : 0,
                            marginTop: isHovered ? "16px" : 0
                        }}
                        transition={{ 
                            duration: 0.5, 
                            ease: [0.22, 1, 0.36, 1],
                            opacity: { duration: 0.3, delay: isHovered ? 0.2 : 0 }
                        }}
                    >
                        <div className="space-y-2">
                            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Problem</p>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {project.problem}
                            </p>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Solution</p>
                            <p className="text-gray-300 text-sm leading-relaxed font-medium">
                                {project.solution}
                            </p>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Stack</p>
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 text-gray-300 rounded-full text-xs uppercase tracking-wider">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Role</p>
                            <p className="text-gray-300 text-sm leading-relaxed font-medium">
                                {project.project_role}
                            </p>
                        </div>

                        <div className="pt-2 flex gap-4">
                            <a href={project.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-sm font-medium text-white border-b border-white pb-1 hover:text-blue-400 hover:border-blue-400 transition-colors">Live Demo</a>
                            <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="text-sm font-medium text-gray-400 border-b border-gray-400 pb-1 hover:text-white hover:border-white transition-colors">GitHub</a>
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const Projects: React.FC = () => {
    const [selectedRole, setSelectedRole] = useState<ProjectRole>(PROJECT_ROLES.ALL);
    
    const roles = Object.values(PROJECT_ROLES);
    
    const filteredProjects = selectedRole === PROJECT_ROLES.ALL 
        ? projects 
        : projects.filter(p => p.project_role === selectedRole);

    return (
        <div className="w-full max-w-7xl mx-auto p-8 pt-24 pb-32">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-bold text-white mb-12 text-center font-syne uppercase tracking-tighter"
            >
                Selected Works
            </motion.h2>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap justify-center gap-4 mb-12"
            >
                {roles.map((role) => (
                    <button
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`px-6 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                            selectedRole === role 
                            ? 'bg-white text-black' 
                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
                        }`}
                    >
                        {role}
                    </button>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
