import React, { SetStateAction, useState } from 'react';
import Image from 'next/image';
import xButton from '../../../public/xButtonMobile.svg';
import { IPost } from '../interfaces/IPost';

interface ZoomedClickedPostProps {
    post: IPost;
    setOpenModal: (event: SetStateAction<IPost | undefined>) => void;
}
export default function ZoomedClickdPost({post, setOpenModal}: ZoomedClickedPostProps){

    const [postSection, setPostSection] = useState(false);

    const handlePostHereClick = () => {
        setPostSection(prev => !prev);
    }
    
    return(
        <>
            
            <div className="border-4 mx-5 w-full rounded-xl">
                <div
                    className="m-auto rounded-xl h-full w-full relative"
                    style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundImage: `url(${post.image})`,
                    }}
                >
                    <button onClick={() => setOpenModal(undefined)} className='absolute text-white top-0 right-0 mx-5 text-[2rem]'>
                        <Image src={xButton} alt="xButton" width={60} height={60} className='cursor-pointer' />
                    </button>
                    {postSection ?
                        <div className='p-5 absolute top-[25%]'>
                            <p className='border w-full h-fit rounded-xl bg-white text-black p-2'>
                                Open Corsa Ricci on a larger screen to post on this page and enjoy the full experience
                            </p>
                        </div>
                    :""}
                    <div className='py-2 grid grid-rows-2 rounded-b-xl text-white'>
                        <span className='inline-block'>{post.user.nickname ? post.user.nickname : "Be the first to post"}</span>
                        <button 
                            onClick={() => handlePostHereClick()}
                            className='border cursor-pointer w-fit m-auto px-4 font-bold text-[1.2rem] rounded-lg bg-[#EA0808] flex items-center gap-3'> 
                            POST HERE 
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="8" y="5" width="2" height="10" rx="0.663979" fill="white"/>
                                <path d="M18.5412 10.3342C18.5412 14.9337 14.7466 18.6927 10.028 18.6927C5.30935 18.6927 1.51474 14.9337 1.51474 10.3342C1.51474 5.73469 5.30935 1.97568 10.028 1.97568C14.7466 1.97568 18.5412 5.73469 18.5412 10.3342Z" stroke="white" strokeWidth="2.20136"/>
                                <path d="M5.5546 11.2422C5.1879 11.2422 4.89062 10.9449 4.89062 10.5782V9.74024C4.89062 9.37353 5.1879 9.07626 5.5546 9.07626H14.4996C14.8663 9.07626 15.1636 9.37353 15.1636 9.74024V10.5782C15.1636 10.9449 14.8663 11.2422 14.4996 11.2422H5.5546Z" fill="white"/>
                            </svg>

                            </button>    
                    </div>
                    
                </div>
            </div>
        </>
    )
}