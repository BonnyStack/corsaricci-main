import { useState } from "react";
import {combinedData} from "../DBstates";
import Image from "next/image";
import DownArrow from "../../../../public/downArrow.svg";

interface SelectorStateForPostProps {
    handleNicknameChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function SelectorStateForPost ({handleNicknameChange}: SelectorStateForPostProps) {
    const [open, setOpen] = useState(false);

    const [stateSelected, setStateSelected] = useState(combinedData[0].name);

    const toggle = () => setOpen(!open);


    const handleSelectStateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setStateSelected(e.target.value);
    }

    const handleSelection = (option: string) => {
        setStateSelected(option);
        setOpen(false);
        setStateSelected(option);
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
        }
      };

    return(
        <>
            <div className="flex border py-2 rounded-lg">
                <div className="z-10 w-full border-r-2 flex-auto">
                    <button
                        type="button"
                        onClick={toggle}
                        aria-haspopup="listbox"
                        aria-expanded="true"
                        aria-labelledby="listbox-label"
                        className="px-2 h-full "
                    >
                        <div className="flex space-x-2  place-items-center">
                            <Image 
                                src={combinedData.find((option) => option.name === stateSelected)?.imageSrc ?? ""} 
                                alt="flag" 
                                width={30} 
                                height={30} 
                                className="col-span-1"
                            />
                            <span className="block uppercase vtextmin-1-5 m-auto col-span-1">
                                {combinedData.find((option) => option.name === stateSelected)?.acronym}
                            </span>
                            <Image src={DownArrow} alt="downArrow" width={10} height={10} className="col-span-1 m-auto" />
                        </div>
                    </button>


                    <div className={`${open ? "block" : "hidden"} absolute -translate-y-1/2 bg-white shadow-lg rounded-[30px]`}>
                        <ul
                            tabIndex={-1}
                            role="listbox"
                            aria-labelledby="listbox-label"
                            aria-activedescendant="listbox-option-3"
                            className="max-h-[20vh] rounded-[30px] grid grid-cols-2 py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm"
                        >
                            {combinedData.map((option, index) => (
                                <li
                                    key={index}
                                    onClick={() => handleSelection(option.name)}
                                    className="text-gray-900 cursor-default select-none relative p-2"
                                >
                                    <div className="flex items-center">
                                        <Image src={combinedData[index].imageSrc ?? ""} alt="flag" width={30} height={30} className="mr-2 cover"/>
                                        <span
                                            className={`${
                                                option.name === stateSelected
                                                    ? "font-semibold"
                                                    : "font-normal"
                                            } block truncate`}
                                        >
                                            {option.name}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
                <textarea 
                    className='m-auto rounded-md w-full resize-none text-start ml-2'
                    required 
                    onKeyPress={handleKeyPress} 
                    onChange={(e) => handleNicknameChange(e)}  
                    name="nickname" 
                    maxLength={12} 
                    minLength={3}
                    rows={1} 
                    placeholder="Your username">    
                </textarea>
            </div>
      </>
    )
  }