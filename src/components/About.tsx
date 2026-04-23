import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: 'spring',
                stiffness: 100,
            } as any,
        },
    };

    return (
        <motion.div
            className="w-full max-w-7xl mx-auto p-8 pt-12 pb-32 flex flex-col justify-center min-h-[80vh]"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">

                {/* Left Column: Profile Image & Connect */}
                <motion.div variants={itemVariants} className="lg:col-span-5 space-y-8 lg:sticky lg:top-24 relative">
                    <div className="aspect-[3/4] bg-gray-200 rounded-sm w-full relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                        <img
                            src="/mm.jpg"
                            alt="Malhar Mahanwar"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    {/* Connect Section (Sidebar on Desktop) */}
                    <section className="pt-4 hidden lg:block">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl">🔗</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Connect</h2>
                        </div>
                        <div className="flex flex-col gap-4 pl-1">
                            <a href="/resume.pdf" target="_blank" className="text-lg font-bold text-gray-900 w-fit hover:text-gray-500 transition-colors">
                                📄 Resume
                            </a>
                            <a href="https://github.com/mxm-1x" target="_blank" className="text-lg font-bold text-gray-900 w-fit hover:text-gray-500 transition-colors">
                                🐙 GitHub
                            </a>
                            <a href="https://linkedin.com/in/malharmahanwar" target="_blank" className="text-lg font-bold text-gray-900 w-fit hover:text-gray-500 transition-colors">
                                💼 LinkedIn
                            </a>
                            <a href="mailto:malharmahanor@gmail.com" className="text-lg font-bold text-gray-900 w-fit hover:text-gray-500 transition-colors">
                                📧 Email
                            </a>
                        </div>
                    </section>
                </motion.div>

                {/* Right Column: Header, Bio, Skills & Experience */}
                <motion.div variants={itemVariants} className="lg:col-span-7 space-y-12 lg:pl-8 lg:pt-0 pt-10">

                    {/* Header / Name Section */}
                    <div className="text-right">
                        <p className="text-lg text-gray-500 font-mono mb-2">Full-Stack Engineer | SaaS & AI Builder</p>
                        <h1 className="text-5xl sm:text-6xl md:text-8xl xl:text-9xl font-bold text-gray-900 tracking-tighter font-syne uppercase leading-[0.9]">
                            Malhar<br />
                            <span className="italic font-light">Mahanwar</span>
                        </h1>
                        <p className="mt-6 text-xl text-gray-700 max-w-2xl ml-auto font-syne">
                            AI/ML developer focused on building agents, automation tools, and scalable products for early-stage startups.
                        </p>

                        <div className="mt-8 flex gap-4 justify-end flex-wrap">
                            <a href="mailto:malharmahanor@gmail.com" className="px-6 py-3 border border-gray-300 rounded-full font-medium hover:bg-gray-100 transition-colors text-gray-800">
                                Contact Me
                            </a>
                            <a href="https://github.com/mxm-1x" target="_blank" rel="noopener noreferrer" className="px-6 py-3 border border-gray-300 rounded-full font-medium hover:bg-gray-100 transition-colors text-gray-800">
                                GitHub
                            </a>
                        </div>
                    </div>

                    {/* About Me Section Moved to Right */}
                    <section>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-2xl">👋</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">About Me</h2>
                        </div>
                        <p className="text-lg text-gray-800 leading-relaxed">
                            I’m a full-stack engineer who enjoys building fast, scalable, and meaningful products.
                            I’ve worked on SaaS tools, AI automation, and real-time systems.
                            I care about clean architecture, good UX, and shipping things that actually work.
                        </p>
                    </section>

                    {/* Skills Section */}
                    {/* Skills Section */}
                    <section className="border-t border-gray-300 pt-8">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl">⚡</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Tech Stack</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">Frontend</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">HTML5, CSS3, JavaScript, TypeScript, React, Next.js, React Native, Tailwind CSS, Redux, React Router, React Query, React Hook Form, Three.js, Vite, Chart.js</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">Backend</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">Node.js, Express.js, FastAPI, GraphQL, JWT, Socket.io</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">Databases</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">MongoDB, MySQL, PostgreSQL, Redis, Firebase, Supabase, Prisma</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">Auth & Infra</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">JWT, OAuth, Prisma, Firebase Auth</p>
                            </div>

                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">AI / Data Science</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">Python, NumPy, Pandas, Matplotlib, SciPy, scikit-learn, Keras, LangGraph, LangChain, Hugging Face, Jupyter Notebook, Google Colab</p>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">DevOps / Deployment</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">Vercel, Netlify, Render, Heroku</p>
                            </div>
                            <div className="md:col-span-2">
                                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-1">Tools & Design</h3>
                                <p className="text-sm text-gray-700 leading-relaxed">Git, GitHub, Postman, Figma, Canva, Adobe XD, Adobe Illustrator</p>
                            </div>
                        </div>
                    </section>

                    {/* Certifications Section */}
                    <section className="border-t border-gray-300 pt-8">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl">📜</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Certifications</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <a href="https://cas-bridge.xethub.hf.co/xet-bridge-us/6800ea554845e4edbca48825/b6d3a845ba17b2ad68922282a35d0fde4638c0e9a19cb5cd555d11106b4a4966?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=cas%2F20260423%2Fus-east-1%2Fs3%2Faws4_request&X-Amz-Date=20260423T080239Z&X-Amz-Expires=3600&X-Amz-Signature=7745b2abb19e76fd6d7d9c96f964f7eb0198e14cfce03ac423c5279da8f238d9&X-Amz-SignedHeaders=host&X-Xet-Cas-Uid=69873d12c014342b2a5f6867&response-content-disposition=inline%3B+filename*%3DUTF-8%27%272026-04-13.png%3B+filename%3D%222026-04-13.png%22%3B&response-content-type=image%2Fpng&x-amz-checksum-mode=ENABLED&x-id=GetObject&Expires=1776934959&Policy=eyJTdGF0ZW1lbnQiOlt7IkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc3NjkzNDk1OX19LCJSZXNvdXJjZSI6Imh0dHBzOi8vY2FzLWJyaWRnZS54ZXRodWIuaGYuY28veGV0LWJyaWRnZS11cy82ODAwZWE1NTQ4NDVlNGVkYmNhNDg4MjUvYjZkM2E4NDViYTE3YjJhZDY4OTIyMjgyYTM1ZDBmZGU0NjM4YzBlOWExOWNiNWNkNTU1ZDExMTA2YjRhNDk2NioifV19&Signature=WqfGvotk9Fz1TPdlCWsM72FGIjqBvFCRAD8trOKRJ5T-uMRlSqIGOxeId5Fs%7E1UHQ3ZYz5C9sfQ14dgAW2%7EVC6wQsOsrJg-CGCY1OEvT7xbnI8gtvLUyPX42zpLmQWvMoKW32oseRxxsnl5FrPlk1j-A4MO8R-gXIFRtFvf4m5aWwT1xz26yivdVlCYjhuvLbSMetFLj2nxKL7EAC5Y44o7wPSAAJ5vqpoiXzQYT-BJ8hqugnr0AJwbmvpGfnz1hJ%7E6jmztWZZiCEh4fuvmC8pLaqSkUI5ovensqP19pux3lKJcZ5BTTdiy1uMjdqqqxG73MO9VDQObrRhI8bkVYYg__&Key-Pair-Id=K2L8F4GPSG1IFC" target="_blank" rel="noopener noreferrer" className="group p-4 border border-gray-200 rounded-lg hover:border-black transition-colors block cursor-pointer">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-gray-900 group-hover:underline underline-offset-2">Hugging Face Agents Course</h3>
                                        <p className="text-sm text-gray-500 font-mono mt-1">Hugging Face</p>
                                    </div>
                                    <span className="text-gray-400 group-hover:text-black transition-colors">↗</span>
                                </div>
                            </a>
                            <a href="https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/tMjbs76F526fF5v3G/NjynCWzGSaWXQCxSX_tMjbs76F526fF5v3G_Tm7hv5GSQF88CiNo4_1741778214650_completion_certificate.pdf" target="_blank" rel="noopener noreferrer" className="group p-4 border border-gray-200 rounded-lg hover:border-black transition-colors block cursor-pointer">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-gray-900 group-hover:underline underline-offset-2">Data Science Job Simulation</h3>
                                        <p className="text-sm text-gray-500 font-mono mt-1">Forage</p>
                                    </div>
                                    <span className="text-gray-400 group-hover:text-black transition-colors">↗</span>
                                </div>
                            </a>
                        </div>
                    </section>

                    {/* Experience Section */}
                    <section className="border-t border-gray-300 pt-8">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl">🏆</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Experience / Wins</h2>
                        </div>

                        <ul className="space-y-6">
                            <li>
                                <div className="flex justify-between items-baseline">
                                    <strong className="text-xl font-syne text-gray-900">Hackathon – 1st Place</strong>
                                    <span className="text-sm text-gray-500 font-mono">2024</span>
                                </div>
                                <p className="text-gray-700 mt-1">Built, designed, and pitched a working product in 12 hours.</p>
                                <ul className="list-disc list-inside text-gray-600 mt-2 text-sm ml-2">
                                    <li>Frontend development</li>
                                </ul>
                            </li>
                            {/* Add more experience items here if needed */}
                        </ul>
                    </section>

                    {/* Connect Section for Mobile (Hidden on Desktop, shows under XP) */}
                    <section className="border-t border-gray-300 pt-8 lg:hidden block">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl">🔗</span>
                            <h2 className="text-xl font-mono text-gray-500 uppercase tracking-widest">Connect</h2>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <a href="/resume.pdf" target="_blank" className="text-lg font-bold text-gray-900 border-b-2 border-transparent hover:border-black transition-colors">
                                📄 Resume
                            </a>
                            <a href="https://github.com/mxm-1x" target="_blank" className="text-lg font-bold text-gray-900 border-b-2 border-transparent hover:border-black transition-colors">
                                🐙 GitHub
                            </a>
                            <a href="https://linkedin.com/in/malharmahanwar" target="_blank" className="text-lg font-bold text-gray-900 border-b-2 border-transparent hover:border-black transition-colors">
                                💼 LinkedIn
                            </a>
                            <a href="mailto:malharmahanor@gmail.com" className="text-lg font-bold text-gray-900 border-b-2 border-transparent hover:border-black transition-colors">
                                📧 Email
                            </a>
                        </div>
                    </section>

                </motion.div>
            </div>
        </motion.div>
    );
};

export default About;
