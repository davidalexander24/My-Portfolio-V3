import MouseGlow from './MouseGlow';
import ProjectVideo from './ProjectVideo';

export default function ProjectCard({ name, href, summary, video, action, stack }) {
    const id = video.toLowerCase();

    return (
        <MouseGlow className="gradient-border relative group rounded-3xl p-[5px] pl-[6px]">
            <article aria-labelledby={id} className='grays3bg rounded-3xl flex flex-col relative z-10'>
                <ProjectVideo name={video} />

                <div className='p-6 pt-8 pb-6'>
                    <div className="flex items-center gap-3 justify-between sm:flex-row sm:items-start">
                        <h3 className='inter-bold text-xl md:text-3xl'>
                            {/* The ::after covers the card, so all of it is clickable, while a
                                screen reader hears a short link and can read the rest. */}
                            <a
                                href={href}
                                aria-labelledby={`${id} ${id}-action`}
                                className="outline-none after:absolute after:-inset-[5px] after:rounded-3xl focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-white"
                            >
                                <span id={id}>{name}</span>
                            </a>
                        </h3>
                        <span aria-hidden="true" className="inline-flex items-center gap-2 grays py-1.5 px-3 md:py-2.5 md:px-4 rounded-md text-sm md:text-base inter transition-all duration-200 group-hover:translate-x-1 shrink-0">
                            <span id={`${id}-action`}>{action}</span>
                            <span>↗</span>
                        </span>
                    </div>
                    <p className='mt-1 inter grays2 text-xs md:text-base'>{summary}</p>

                    <ul className="flex flex-row flex-wrap gap-1.5 md:gap-3 pt-4 text-xl md:text-3xl">
                        {stack.map(({ Icon, label, iconClass, chipClass = '' }) => (
                            <li key={label} className={`${chipClass} flex justify-center items-center gap-1 md:gap-2 grays py-1 px-2 md:py-2 md:px-3 rounded-md`}>
                                <Icon aria-hidden="true" className={iconClass} />
                                <span className="text-[11px] md:text-sm inter">{label}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </article>
        </MouseGlow>
    );
}
