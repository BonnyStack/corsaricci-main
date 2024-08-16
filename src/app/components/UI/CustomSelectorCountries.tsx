import React, { SetStateAction } from "react";
import Image from "next/image";
import { useState } from "react";
import {countries} from "../DBstates";


interface CustomSelectorProps{
    openedSelectorCountries: boolean;
    openedSelectorStates: boolean;
    setOpenedSelectorCountries: (event: SetStateAction<boolean>) => void;
    setOpenedSelectorStates: (event: SetStateAction<boolean>) => void;
    setStateSelected: (event: SetStateAction<string>) => void;
    setCountrySelected: (event: SetStateAction<string>) => void;
}
export default function CustomSelector({setOpenedSelectorStates, setOpenedSelectorCountries, openedSelectorCountries, openedSelectorStates, setStateSelected, setCountrySelected}: CustomSelectorProps) {
    
    const [selection, setSelection] = useState(countries[0].name);
    const [options, setOptions] = useState(countries);

    /* const toggle = () => setOpen(!open); */

    const handleSelection = (option: string) => {
        setSelection(option);
        setOpenedSelectorCountries(false);
        setCountrySelected(option);
    };

    const toggle = () => {
        if(openedSelectorStates){
            setOpenedSelectorStates(false);
        }
        setOpenedSelectorCountries(prev => !prev);
    };

    const handleMouseLeave = () => {
        setOpenedSelectorCountries(false);
    }


    return (
        <>
            <div className="relative z-10 w-full">
                {/* <span className="block text-sm font-semibold text-gray-700 m-auto text-center text-[3rem] underline cursor-pointer">
                    {selection}
                </span> */}
                <div className="rectangle_46 grid p-2">
                    <button
                        type="button"
                        onClick={toggle}
                        className="relative w-full"
                        aria-haspopup="listbox"
                        aria-expanded="true"
                        aria-labelledby="listbox-label"
                    >
                        <div className="grid grid-cols-3 m-auto place-items-center text-center gap-5">
                        <div className="rounded-full border" 
                        style={{ width: '20px', height: '20px', position: 'relative' }}>
                            <Image src={countries.find((option) => option.name === selection)?.imageSrc ?? ""} alt="flag" fill style={{objectFit:"cover"}} className="rounded-full" />
                        </div>
                            <span className="block vtextmin-1-5 m-auto font-bold">{selection}</span>
                             
                            {/* <span className="absolute inset-y-0 right-0 flex items-center pr-5 pointer-events-none">
                                <Image src={DownArrow} alt="downArrow" width={10} height={10} className="fill-current" />
                            </span> */}
                        </div>
                    </button>
                </div>

                {openedSelectorCountries && (
                    <div onMouseLeave={handleMouseLeave} onClick={() => setStateSelected("")} className="absolute w-fit mt-1 translate-x-1/2 sm:-translate-x-0 bg-white shadow-lg rounded-[30px]">
                        <ul
                            tabIndex={-1}
                            role="listbox"
                            aria-labelledby="listbox-label"
                            aria-activedescendant="listbox-option-3"
                            className="rounded-[30vh] grid grid-cols-2 lg:grid-cols-6 py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
                        >
                            {options.map((option, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleSelection(option.name)}
                                    className="text-gray-900 cursor-default select-none relative p-2"
                                >
                                    <div className="flex w-full items-center">
                                        <Image src={countries[index].imageSrc ?? ""} alt="flag" width={30} height={30} className="mr-2 cover"/>
                                        <span
                                            className={`${
                                                option.name === selection
                                                    ? "font-semibold"
                                                    : "font-normal"
                                            } block`}
                                        >
                                            {option.name}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </>
    )

};