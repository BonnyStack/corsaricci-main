import { SetStateAction, useEffect } from "react";
import { IPostList } from "../../interfaces/IPost";
import { set } from "firebase/database";
import Image from "next/image";
import Fire from "../../../../public/fire.svg";
import LeftArrow from "../../../../public/leftArrow.svg";

interface LoadingPostPlaceholderProps {
    posts: IPostList;
    setProgressBarValue: (event: SetStateAction<number>) => void;
}

export default function LoadingPostPlaceholder({posts, setProgressBarValue}: LoadingPostPlaceholderProps){

   

    return(
        <div className="animate-pulse h-full flex flex-col">
            <div className='sm:grid sm:grid-cols-3 place-items-center w-full h-fit sm:pt-5 invisible'>
                <button className='w-fit m-auto hidden sm:block'>
                    <Image src={LeftArrow} alt="left arrow" className='m-auto w-[2vh] lg:w-[4vh] sm:block hidden'/>
                </button>
                {/* <div className='w-fit h-fit m-auto'>

                    <div className="vtextmin-7 stateSelected text-center font-['Lalezar'] leading-[normal] w-fit m-auto ">TOLO</div>
                    
                    <div className='grid grid-flow-col w-fit sm:mb-5 m-auto place-items-center '>
                    <Image src={Fire} alt="fire" className='m-auto w-[2vh]'/>
                    <div className="freeForAll text-white text-center font-bold font-['Lalezar'] leading-[normal] ">FREE-FOR-ALL</div>
                    <Image src={Fire} alt="fire" className='m-auto w-[2vh]'/>
                    </div>

                </div> */}
                <button className='w-fit m-auto hidden sm:block'>
                    <Image src={LeftArrow} alt="right arrow" className='m-auto w-[2vh] lg:w-[4vh] rotate-180  sm:block hidden'/>
                </button>
            </div>
            <div className="shadow-lg grow rounded-lg w-full p-4">
                <div className="grid grid-cols-2 gap-5 sm:flex sm:space-x-4 h-full">
                    {posts.posts.map((post) => (
                        <div key={post.index + post.country} className="sm:grow space-y-4 py-1 border p-1 rounded">
                            <div className="sm:h-48 h-16 bg-slate-700 rounded"></div>
                            <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                            <div className="space-y-2">
                                <div className="h-4 bg-slate-700 rounded"></div>
                                <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                            </div>
                        </div>
                    ))           
                    }
                </div>
            </div>
        </div>
    )
}