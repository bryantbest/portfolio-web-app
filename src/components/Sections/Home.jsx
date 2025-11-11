import { RevealOnScroll } from "./RevealOnScroll";

export const Home = () => {
    return (
        <section 
        id="home" 
        className="min-h-screen flex items-center justify-center relative"
        >
            <RevealOnScroll>
                <div className="text-center z-10 px-4">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-100 bg-clip-text text-transparent leading-right">
                        Hi, i'm Alex Wilson
                    </h1>

                    <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
                       I’m a passionate Full-Stack Developer who loves building seamless, user-friendly, 
                       and scalable digital experiences. I specialize in creating modern frontend interfaces using React, 
                       TypeScript, and Tailwind CSS, while also designing powerful backend solutions with Node.js, Express, 
                       and databases like MongoDB and PostgreSQL.  


                    </p>

                    <div className="flex justify-center space-x-4">
                        <a
                            href="#projects"
                            className="bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.4)]"
                        >
                            View Projects
                        </a>

                        <a
                            href="#contact"
                            className="border border-blue-500/50 text-blue-500 py-3 px-6 rounded font-medium transition-all duration-200 
                            hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59, 130, 246, 0.2)] hover:bg-blue-500/10"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};