import MouseGlow from './MouseGlow';
import ProjectVideo from './ProjectVideo';

export default function ProjectCard({ name, href, summary, video, action, stack }) {
    return (
        <a href={href}>
            <MouseGlow className="gradient-border relative group rounded-3xl p-[5px] pl-[6px]">
                <div className='grays3bg rounded-3xl flex flex-col relative z-10'>
                    <ProjectVideo name={video} />

                    <div className='p-6 pt-8 pb-6'>
                        <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                            <h1 className='inter-bold text-xl md:text-3xl'>{name}</h1>
                            <span className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                                {action}
                                <span aria-hidden="true">↗</span>
                            </span>
                        </div>
                        <p className='mt-1 inter grays2 text-xs md:text-base'>{summary}</p>

                        <div className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                            {stack.map(({ Icon, label, iconClass, chipClass = '' }) => (
                                <div key={label} className={`${chipClass} flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md`}>
                                    <Icon className={iconClass} />
                                    <div className="text-[11px] md:text-sm inter">{label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </MouseGlow>
        </a>
    );
}
