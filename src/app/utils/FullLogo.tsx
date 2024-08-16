import logo from "../../../public/logo.png"
import cavalli from "../../../public/cavalli.svg"
import corsaLogo from '../../../public/corsaLogo.svg';
import corsaLogo2 from '../../../public/corsaLogo2.svg';
import Image from "next/image";
import BackgroundLogo from "../../../public/backgroundLogo.svg";
import LogoWithBackground from "../../../public/logoWithBackground.svg";

export default function FullLogo () {
    return (
        <div className="lg:relative h-full z-10 w-full grid logoCSS">
                <Image src={BackgroundLogo} alt="backgroundLogo" className='absolute -z-10 shadowlogo'></Image>
        </div>
    )
}