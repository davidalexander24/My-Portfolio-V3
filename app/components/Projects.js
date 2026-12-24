"use client";
import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io5";
import { RiSupabaseLine } from "react-icons/ri";
import { useState } from 'react';
import { useMouseMove } from '../hooks/useMouseMove';
import { useLazyVideo } from '../hooks/useLazyVideo';
import { TbBrandNextjs, TbBrandTypescript, TbSparkles } from "react-icons/tb";
import { BiLogoTypescript } from "react-icons/bi";
import { SiGo, SiPostgresql, SiCloudinary, SiMongodb, SiExpress, SiRedis, SiSpringboot, SiDocker, SiTailscale, SiSupabase, SiCloudflare, SiPython, SiFastapi, SiScikitlearn } from "react-icons/si";
import { SiNestjs } from "react-icons/si";
import { SiPrisma } from "react-icons/si";
import { projects } from '../data/profile';

function Projects() {
    const [isHovered, setIsHovered] = useState(false);
    const { position, handleMouseMove } = useMouseMove();
    const video1 = useLazyVideo();
    const video2 = useLazyVideo();
    const video3 = useLazyVideo();
    const video4 = useLazyVideo();
    const video5 = useLazyVideo();
    const video6 = useLazyVideo();
    const video7 = useLazyVideo();
    const video8 = useLazyVideo();
    const video9 = useLazyVideo();



    return (
        <div className="pt-12">
            <h1 className="text-[27px] md:text-[35px] inter-extrabold ml-2">
                Projects
            </h1>
            <h1 className="grays2 text-sm md:text-base pb-6 ml-2">
                A showcase of my work.
            </h1>

            <a href={projects.goListings.href}>
                <div
                    className="gradient-border relative group"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video7.ref}
                            poster="/img/posters/Go-Listings-API.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video7.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video7.inView && <source src="/video/Go-Listings-API.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.goListings.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    View on GitHub
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.goListings.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiGo />
                                    <div className="text-[11px] md:text-sm inter">
                                        Go
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiRedis />
                                    <div className="text-[11px] md:text-sm inter">
                                        Redis
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiDocker />
                                    <div className="text-[11px] md:text-sm inter">
                                        Docker
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.claripet.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video5.ref}
                            poster="/img/posters/ClariPet.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video5.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video5.inView && <source src="/video/ClariPet.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.claripet.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.claripet.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbBrandNextjs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Next.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <BiLogoTypescript />
                                    <div className="text-[11px] md:text-sm inter">
                                        TypeScript
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiSupabase />
                                    <div className="text-[11px] md:text-sm inter">
                                        Supabase
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiCloudflare />
                                    <div className="text-[11px] md:text-sm inter">
                                        Cloudflare
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.primeCapitalLedger.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video9.ref}
                            poster="/img/posters/Prime-Capital-Ledger.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video9.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video9.inView && <source src="/video/Prime-Capital-Ledger.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.primeCapitalLedger.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.primeCapitalLedger.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbBrandNextjs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Next.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <BiLogoTypescript />
                                    <div className="text-[11px] md:text-sm inter">
                                        TypeScript
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPrisma />
                                    <div className="text-[11px] md:text-sm inter">
                                        Prisma
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiRedis />
                                    <div className="text-[11px] md:text-sm inter">
                                        Redis
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.aiWorkflow.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video1.ref}
                            poster="/img/posters/AI-Workflow-Automation-Tool.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video1.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video1.inView && <source src="/video/AI-Workflow-Automation-Tool.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.aiWorkflow.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.aiWorkflow.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbSparkles className="text-blue-400" />
                                    <div className="text-[11px] md:text-sm inter">
                                        Gen AI
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiNestjs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Nest.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <BiLogoTypescript />
                                    <div className="text-[11px] md:text-sm inter">
                                        TypeScript
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPrisma />
                                    <div className="text-[11px] md:text-sm inter">
                                        Prisma
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.rimulaAgents.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video6.ref}
                            poster="/img/posters/Rimula-Agents.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video6.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video6.inView && <source src="/video/Rimula-Agents.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.rimulaAgents.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    View on GitHub
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.rimulaAgents.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbSparkles className="text-blue-400" />
                                    <div className="text-[11px] md:text-sm inter">
                                        Gen AI
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPython />
                                    <div className="text-[11px] md:text-sm inter">
                                        Python
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiFastapi />
                                    <div className="text-[11px] md:text-sm inter">
                                        FastAPI
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiScikitlearn />
                                    <div className="text-[11px] md:text-sm inter">
                                        scikit-learn
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <FaReact />
                                    <div className="text-[11px] md:text-sm inter">
                                        React
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.charityRun.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video2.ref}
                            poster="/img/posters/0317-copy.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video2.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video2.inView && <source src="/video/0317-copy.mp4" type="video/mp4" />}
                        </video>


                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.charityRun.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.charityRun.summary}
                            </p>



                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbBrandNextjs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Next.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <BiLogoTypescript />
                                    <div className="text-[11px] md:text-sm inter">
                                        TypeScript
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiCloudinary />
                                    <div className="text-[11px] md:text-sm inter">
                                        Cloudinary
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>


            <a href={projects.exertion2025.href}>
                <div
                    className="gradient-border relative mt-10 group"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video3.ref}
                            poster="/img/posters/Exertion.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video3.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video3.inView && <source src="/video/Exertion.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.exertion2025.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.exertion2025.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbBrandNextjs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Next.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <BiLogoTypescript />
                                    <div className="text-[11px] md:text-sm inter">
                                        TypeScript
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <RiSupabaseLine />
                                    <div className="text-[11px] md:text-sm inter">
                                        Supabase
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.microDo.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video4.ref}
                            poster="/img/posters/MicroDo.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video4.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video4.inView && <source src="/video/MicroDo.mp4" type="video/mp4" />}
                        </video>


                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.microDo.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Visit Website
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.microDo.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <TbSparkles className="text-blue-400" />
                                    <div className="text-[11px] md:text-sm inter">
                                        Gen AI
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <FaNodeJs />
                                    <div className="text-[11px] md:text-sm inter">
                                        Node.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiExpress />
                                    <div className="text-[11px] md:text-sm inter">
                                        Express.js
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiMongodb />
                                    <div className="text-[11px] md:text-sm inter">
                                        MongoDB
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <FaReact />
                                    <div className="text-[11px] md:text-sm inter">
                                        React
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

            <a href={projects.astroDrill.href}>
                <div
                    className="gradient-border relative group mt-10"
                    onMouseMove={handleMouseMove}
                    style={{
                        '--x': `${position.x}px`,
                        '--y': `${position.y}px`,
                        borderRadius: '24px',
                        padding: '5px 5px 5px 6px',
                    }}
                >
                    <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                        <video
                            ref={video8.ref}
                            poster="/img/posters/AstroDrill.webp"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload={video8.inView ? "auto" : "none"}
                            className="w-full aspect-[16/9] object-cover select-none pointer-events-none"
                            style={{ borderRadius: '20px' }}
                        >
                            {video8.inView && <source src="/video/AstroDrill.mp4" type="video/mp4" />}
                        </video>

                        <div className='p-6 pt-8 pb-6'>

                            <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                                <h1 className='inter-bold text-xl md:text-3xl'>
                                    {projects.astroDrill.name}
                                </h1>
                                <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                    Play Game
                                    <span aria-hidden="true">↗</span>
                                </span>
                            </div>
                            <p className='mt-1 inter grays2 text-xs md:text-base'>
                                {projects.astroDrill.summary}
                            </p>

                            <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <FaJava />
                                    <div className="text-[11px] md:text-sm inter">
                                        Java
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiSpringboot />
                                    <div className="text-[11px] md:text-sm inter">
                                        Spring Boot
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiDocker />
                                    <div className="text-[11px] md:text-sm inter">
                                        Docker
                                    </div>
                                </div>

                                <div className="text-[27px] flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiTailscale />
                                    <div className="text-[11px] md:text-sm inter">
                                        Tailscale
                                    </div>
                                </div>

                                <div className="flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md">
                                    <SiPostgresql />
                                    <div className="text-[11px] md:text-sm inter">
                                        PostgreSQL
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </a>

        </div>
    );
}

export default Projects;