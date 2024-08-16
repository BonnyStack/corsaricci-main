import logo from "../../../public/logo.png"
import cavalli from "../../../public/cavalli.svg"

import corsaLogo from '../../../public/corsaLogo.svg';
import corsaLogo2 from '../../../public/corsaLogo2.svg';
import Image from "next/image";
import BackgroundLogo from "../../../public/backgroundLogo.svg";

interface FullLogoForuploadPostProps {
    
}

export default function FullLogoForuploadPost () {
    return (
        <div className="">
            <div className='grid grid-cols-3 m-auto place-items-center'>
                <Image src={corsaLogo} alt="corsaLogo" className='py-4'/>
                <Image  src={cavalli} alt="logoImg" className=''/>
                <Image src={corsaLogo2} alt="corsaLogo2" className='py-4'/>
            </div>
        </div>
    )
}