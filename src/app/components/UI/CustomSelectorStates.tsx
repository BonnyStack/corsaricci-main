import React, { SetStateAction, useEffect, useMemo } from "react";
import Image from "next/image";
import DownArrow from "../../../../public/downArrow.svg";
import { useState } from "react";
import {states} from "../DBstates";

interface CustomSelectorProps{
    openedSelectorCountries: boolean;
    openedSelectorStates: boolean;
    setOpenedSelectorCountries: (event: SetStateAction<boolean>) => void;
    setOpenedSelectorStates: (event: SetStateAction<boolean>) => void;
    stateSelected: string;
    setStateSelected: (event: SetStateAction<string>) => void;
}

export default function CustomSelector({setOpenedSelectorCountries, setOpenedSelectorStates, openedSelectorCountries, openedSelectorStates, stateSelected, setStateSelected}: CustomSelectorProps) {
    const [selection, setSelection] = useState("Select a state");
    const [options, setOptions] = useState(states);
    const [imageOption, setImageOption] = useState([]);

    const [imgsLoaded, setImgsLoaded] = useState(false);

    const loadImage = useMemo(() => {
        return async (imageSrc: string) => {
            const img = document.createElement("img");
            img.src = imageSrc;

            await new Promise((resolve, reject) => {
                img.onload = () => resolve(true);
                img.onerror = () => reject(false);
            });
        };
    }, []);

    useEffect(() => {
        Promise.all(options.map(option => loadImage(option.imageSrc)))
            .then(() => setImgsLoaded(true))
            .catch(err => console.log("Failed to load images", err));
    }, [options, loadImage]);
    
    useEffect(() => {
        if(stateSelected == ""){
            setSelection("Select a state");    
        }else{
            setSelection(stateSelected);
        }
    }, [stateSelected])
    

    const toggle = () => {
        if(openedSelectorCountries){
            setOpenedSelectorCountries(false);
        }
        setOpenedSelectorStates(prev => !prev);
    };

    const handleSelection = (option: string) => {
        setSelection(option);
        setOpenedSelectorStates(false);
        setStateSelected(option);
    };
    const handleMouseLeave = () => {
        setOpenedSelectorStates(false);
    }
    return (
        <>
            <div className="z-[999] w-full">
                <div  className="rectangle_46 grid p-2">
                    <button
                        type="button"
                        onClick={toggle}
                        className="relative w-full"
                        aria-haspopup="listbox"
                        aria-expanded="true"
                        aria-labelledby="listbox-label"
                    >
                        <div className="grid  grid-cols-3 text-center place-items-center">
                            <Image src={states.find((option) => option.name === selection)?.roundedImageSrc ?? "./RoundedUSAmapsAndFlags/USA.svg"} alt="flag" width={20} height={20} className="cover mr-7 "/>
                            <span className="block vtextmin-1-5 font-bold truncate">{selection}</span>
                            <span className="absolute inset-y-0 right-0 flex items-center pointer-events-none">
                                <Image src={DownArrow} alt="downArrow" className={`fill-current w-[10px] ${openedSelectorStates ? "rotate-180 " : ""}`} />
                            </span>
                        </div>
                    </button>
                </div>

                <div onMouseLeave={handleMouseLeave} className={`${imgsLoaded && openedSelectorStates ? "block" : "hidden"}`}>
                    <div className="absolute w-fit customBackgorundStateSelector -translate-x-1/2 sm:-translate-x-0 bg-white rounded-[30px]">
                        <ul
                            tabIndex={-1}
                            role="listbox"
                            aria-labelledby="listbox-label"
                            aria-activedescendant="listbox-option-3"
                            className="no-scrollbar rounded-[30px] grid grid-cols-2 lg:grid-cols-6 py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
                        >
                            {options.map((option, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleSelection(option.name)}
                                    className="text-gray-900 cursor-pointer select-none relative p-2"
                                >
                                    <div className={`${
                                                option.name === selection
                                                    ? "font-semibold rounded-[20px] px-2 bg-[#E3E3E3] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
                                                    : "font-normal"
                                            } truncate flex items-center rounded-full w-fit`}>
                                        <Image src={option.roundedImageSrc} alt="flag" width={30} height={30} className="mr-2 cover"/>
                                        <span
                                        className="px-1"
                                        >
                                            {option.name}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )

};