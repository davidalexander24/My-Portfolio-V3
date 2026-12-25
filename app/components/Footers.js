import React from 'react';
import { IoMailOutline } from 'react-icons/io5';
import { contactEmail } from '../data/profile';

function Footers() {
  return (
    <footer className='w-full flex justify-center relative z-10'>
      <div className="w-full max-w-[800px] grays3bg py-4 sm:py-6 px-4 sm:px-8 inter flex flex-col sm:flex-row sm:justify-between gap-3 sm:gap-0 items-start sm:items-center grays2 text-[11px] sm:text-xs">
        <div>
          <p>
            © 2026 David Alexander. All rights reserved.
          </p>

        </div>
        <div className="flex items-center gap-1 break-all sm:break-normal">
          <p className='text-sm sm:text-base'><IoMailOutline aria-hidden="true" /></p>
          <a href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footers;