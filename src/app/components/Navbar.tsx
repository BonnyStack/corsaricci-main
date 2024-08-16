import Image from "next/image";
import FullLogo from "../utils/FullLogo";

import React, { SetStateAction, useState } from "react";
import {states} from "./DBstates";
import CustomSelector from "./UI/CustomSelectorStates";
import CustomSelectorCountries from "./UI/CustomSelectorCountries";

interface NavbarProps{
    countrySelected: string;
    stateSelected: string;
    setStateSelected: (event: SetStateAction<string>) => void;
    setCountrySelected: (event: SetStateAction<string>) => void;
}

export default function Navbar({countrySelected, stateSelected, setStateSelected, setCountrySelected}: NavbarProps) {
    const [openedSelectorCountries, setOpenedSelectorCountries] = useState(false);
    const [openedSelectorStates, setOpenedSelectorStates] = useState(false);
    return (
        // rounded
        /* Rectangle_4071 = box shadow */
        
        <div className='w-full lg:grid lg:grid-cols-3 m-auto bg-white rectangle_4071'> 

            <div className='sm:order-2 relative w-full flex justify-center mx-auto'>
                <FullLogo></FullLogo>
            </div>
            <div className='w-full px-5 grid grid-cols-2 items-center place-items-center gap-7 sm:order-1 max-w-lg m-auto'>
                {countrySelected && 
                   <CustomSelectorCountries 
                        openedSelectorCountries={openedSelectorCountries}
                        openedSelectorStates={openedSelectorStates}
                        setOpenedSelectorCountries={setOpenedSelectorCountries}
                        setOpenedSelectorStates={setOpenedSelectorStates}
                        setStateSelected={setStateSelected} 
                        setCountrySelected={setCountrySelected}
                    ></CustomSelectorCountries>
                }
                <CustomSelector 
                    openedSelectorCountries={openedSelectorCountries}
                    openedSelectorStates={openedSelectorStates}
                    setOpenedSelectorCountries={setOpenedSelectorCountries}
                    setOpenedSelectorStates={setOpenedSelectorStates}
                    stateSelected={stateSelected} 
                    setStateSelected={setStateSelected}>
                </CustomSelector>
                
            </div>
            <div className="hidden order-3 py-5 px-5 sm:grid place-items-center">
                <p className="font-black text-2xl underline text-nowrap">DROP YOUR HARDEST PHONE PIC</p>
            </div>
        </div>
    );
};