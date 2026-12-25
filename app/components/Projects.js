"use client";
// A client component on purpose: a server component sends its result twice, as HTML
// and as data for React. For these icons that was 30 KB before the first paint.

import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { RiSupabaseLine } from "react-icons/ri";
import { TbBrandNextjs, TbSparkles } from "react-icons/tb";
import { BiLogoTypescript } from "react-icons/bi";
import { SiGo, SiPostgresql, SiCloudinary, SiMongodb, SiExpress, SiRedis, SiSpringboot, SiDocker, SiTailscale, SiSupabase, SiCloudflare, SiPython, SiFastapi, SiScikitlearn, SiNestjs, SiPrisma } from "react-icons/si";
import MotionSwitch from './MotionSwitch';
import ProjectCard from './ProjectCard';
import { projects } from '../data/profile';

const tech = {
    cloudflare: { Icon: SiCloudflare, label: "Cloudflare" },
    cloudinary: { Icon: SiCloudinary, label: "Cloudinary" },
    docker: { Icon: SiDocker, label: "Docker" },
    express: { Icon: SiExpress, label: "Express.js" },
    fastapi: { Icon: SiFastapi, label: "FastAPI" },
    genAi: { Icon: TbSparkles, label: "Gen AI", iconClass: "text-blue-400" },
    go: { Icon: SiGo, label: "Go" },
    java: { Icon: FaJava, label: "Java" },
    mongodb: { Icon: SiMongodb, label: "MongoDB" },
    nest: { Icon: SiNestjs, label: "Nest.js" },
    next: { Icon: TbBrandNextjs, label: "Next.js" },
    node: { Icon: FaNodeJs, label: "Node.js" },
    postgres: { Icon: SiPostgresql, label: "PostgreSQL" },
    prisma: { Icon: SiPrisma, label: "Prisma" },
    python: { Icon: SiPython, label: "Python" },
    react: { Icon: FaReact, label: "React" },
    redis: { Icon: SiRedis, label: "Redis" },
    scikit: { Icon: SiScikitlearn, label: "scikit-learn" },
    spring: { Icon: SiSpringboot, label: "Spring Boot" },
    supabase: { Icon: SiSupabase, label: "Supabase" },
    supabaseLine: { Icon: RiSupabaseLine, label: "Supabase" },
    tailscale: { Icon: SiTailscale, label: "Tailscale", chipClass: "text-[27px]" },
    typescript: { Icon: BiLogoTypescript, label: "TypeScript" },
};

// In the order of the page. "video" is the name of the video and of its poster.
const cards = [
    { ...projects.goListings, video: "Go-Listings-API", action: "View on GitHub", stack: [tech.go, tech.postgres, tech.redis, tech.docker] },
    { ...projects.claripet, video: "ClariPet", action: "Visit Website", stack: [tech.next, tech.typescript, tech.supabase, tech.postgres, tech.cloudflare] },
    { ...projects.primeCapitalLedger, video: "Prime-Capital-Ledger", action: "Visit Website", stack: [tech.next, tech.typescript, tech.prisma, tech.postgres, tech.redis] },
    { ...projects.aiWorkflow, video: "AI-Workflow-Automation-Tool", action: "Visit Website", stack: [tech.genAi, tech.nest, tech.postgres, tech.typescript, tech.prisma] },
    { ...projects.rimulaAgents, video: "Rimula-Agents", action: "View on GitHub", stack: [tech.genAi, tech.python, tech.fastapi, tech.scikit, tech.react] },
    { ...projects.charityRun, video: "0317-copy", action: "Visit Website", stack: [tech.next, tech.postgres, tech.typescript, tech.cloudinary] },
    { ...projects.exertion2025, video: "Exertion", action: "Visit Website", stack: [tech.next, tech.typescript, tech.supabaseLine, tech.postgres] },
    { ...projects.microDo, video: "MicroDo", action: "Visit Website", stack: [tech.genAi, tech.node, tech.express, tech.mongodb, tech.react] },
    { ...projects.astroDrill, video: "AstroDrill", action: "Play Game", stack: [tech.java, tech.spring, tech.docker, tech.tailscale, tech.postgres] },
];

function Projects() {
    return (
        <section aria-labelledby="projects" className="pt-12">
            <div className="flex items-center">
                <h2 id="projects" className="text-[27px] md:text-[35px] inter-extrabold ml-2">
                    Projects
                </h2>
                <MotionSwitch />
            </div>
            <p className="grays2 text-sm md:text-base pb-6 ml-2">
                A showcase of my work.
            </p>
            <div className="flex flex-col gap-10">
                {cards.map((card) => <ProjectCard key={card.name} {...card} />)}
            </div>
        </section>
    );
}

export default Projects;
