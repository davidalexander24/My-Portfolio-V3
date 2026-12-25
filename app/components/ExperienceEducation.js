"use client";
import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { education, experience } from '../data/profile';

// The pill moves with the CSS transition of .tab-pill. While it is fast, it is
// also stretched: these are the steps of that stretch.
const STRETCH = [1, 1.24, 1.28, 1.25, 1.19, 1.14, 1.09, 1.06, 1.04, 1.02, 1.01, 1.01, 1];

const ExperienceEducation = () => {
    const [activeSection, setActiveSection] = useState('Experience')
    const sections = ['Experience', 'Education'];
    const activeIndex = sections.indexOf(activeSection);
    const pill = useRef(null);

    const show = (section) => {
        if (section === activeSection) return;
        setActiveSection(section);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        pill.current.animate({ scale: STRETCH.map((x) => `${x} 1`) }, 375);
    };

    // Only logos drawn dark-on-transparent need a light backing to stay visible
    // against the dark card. Light-on-transparent marks (ClariPet, UI) must sit
    // directly on the card instead, or the backing erases them.
    const needsLightBacking = ["PT Capella Multidana"];

    return (
        <>
            <section aria-label="Experience and education" className="w-full flex flex-col justify-center items-center gap-4 pt-12 sm:pt-16">
                <div className='w-full flex flex-col justify-center items-center gap-4'>
                    <div className="relative w-full h-8 grays2bg text-white flex p-1 rounded-lg">
                        <div
                            ref={pill}
                            aria-hidden="true"
                            className="tab-pill absolute top-1 bottom-1 left-1 grays rounded-md"
                            style={{
                                translate: `${activeIndex * 100}%`,
                                transformOrigin: activeIndex === 1 ? 'left center' : 'right center',
                            }}
                        />
                        {sections.map((section) => (
                            <button
                                key={section}
                                type="button"
                                aria-pressed={section === activeSection}
                                onClick={() => show(section)}
                                className="relative z-10 w-1/2 p-1 inter flex items-center justify-center text-xs sm:text-sm transition-transform active:scale-95"
                            >
                                {section}
                            </button>
                        ))}
                    </div>
                    <ul
                        className="w-full border-[1px] inter grays2border rounded-lg"
                    >{(activeSection === 'Experience' ? experience : education).map((item, index) => (
                        <li key={index} className="flex items-center p-3 sm:p-4 gap-3">
                            {needsLightBacking.includes(item.institution) ? (
                                <div className='w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white flex items-center justify-center flex-shrink-0'>
                                    <Image src={item.photo} width={40} height={40} sizes="40px" priority alt="" className='w-full h-full object-contain' />
                                </div>
                            ) : (
                                <Image src={item.photo} width={40} height={40} sizes="40px" priority alt="" className='w-9 h-9 sm:w-10 sm:h-10' />
                            )}
                            <div>
                                <p className='text-xs grays2'>{item.duration}</p>
                                <p className='text-sm sm:text-base inter-bold'>{item.institution}</p>
                                <p className='text-xs sm:text-sm grays2'>{item.title || item.study}</p>
                            </div>
                        </li>
                    ))}
                    </ul>
                    <div className="hidden">
                        {education.map((item) => (
                            <Image key={item.photo} src={item.photo} width={40} height={40} sizes="40px" priority alt="" />
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
};

export default ExperienceEducation;
