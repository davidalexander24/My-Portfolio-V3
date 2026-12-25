import { IoLocationOutline } from "react-icons/io5";
import { IoLogoGithub } from "react-icons/io";
import { AiOutlineLinkedin } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";
import DecryptedText from './DecryptedText';
import MotionSwitch from './MotionSwitch';

export default function Hero() {
  return (
    <>
      <h1 className="inter-bold text-3xl sm:text-5xl">
        <span className="block mr-2">
          <DecryptedText text="David Alexander," />
        </span>{' '}
        <span className="block pt-1 md:pt-3">
          <DecryptedText text="Software Engineer." splitAt={9} splitClassName="grays2" />
        </span>
      </h1>
      <div className="text-base -mt-2 md:-mt-0 sm:text-xl inter flex flex-col grays2">
        <div className="flex flex-row items-center gap-1">
          <IoLocationOutline aria-hidden="true" />
          <p>
            <DecryptedText text="Jakarta, Indonesia" />
          </p>
        </div>
        <div className="flex flex-row text-3xl sm:text-[40px] pt-2 sm:pt-3 gap-2 items-center">
          <a aria-label="GitHub" className="hover:opacity-60 duration-300 ease-in-out" href="https://www.github.com/davidalexander24"><IoLogoGithub aria-hidden="true" /></a>
          <a aria-label="LinkedIn" className="text-[34px] sm:text-[44px] hover:opacity-60 duration-300 ease-in-out" href="https://www.linkedin.com/in/davidalexander24/"><AiOutlineLinkedin aria-hidden="true" /></a>
          <a aria-label="Instagram" className="hover:opacity-60 duration-300 ease-in-out" href="https://www.instagram.com/david.alexander24"><FaInstagram aria-hidden="true" /></a>
          <MotionSwitch />
        </div>
      </div>
    </>
  );
}
