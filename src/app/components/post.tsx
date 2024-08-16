/**
 * Represents a Post component.
 * @param post - The post object.
 * @param countrySelected - The selected country.
 * @param stateSelected - The selected state.
 * @param currentPostIndexHovered - The index of the currently hovered post.
 * @param setOpenModal - A function to set the open modal state.
 * @param setCurrentPostIndexHovered - A function to set the current post index hovered state.
 */

import Image from 'next/image';
import { SetStateAction, useEffect, useState } from 'react';
import { IPost } from "../interfaces/IPost";
import { states } from "./DBstates";
import UploadPost from './UploadPost';
import {combinedData} from "./DBstates";


interface PostProps {
  post: IPost;
  countrySelected: string;
  stateSelected: string;
  currentPostIndexHovered: number;
  setOpenModal: (event: SetStateAction<IPost | undefined>) => void;
  setCurrentPostIndexHovered: (event: SetStateAction<number>) => void;
}



export default function Post ({post,countrySelected,stateSelected, currentPostIndexHovered, setCurrentPostIndexHovered, setOpenModal}: PostProps) {
  const [showuploadPost, setShowuploadPost] = useState(false);
  const [currentPageOnPost, setCurrentPageOnPost] = useState<number>(0);
  const [userNickname, setUserNickname] = useState<string>('');
 
  /* DESKTOP */
  const handleHoverIn = () => {
    if(currentPostIndexHovered == -1){
      setCurrentPostIndexHovered(post.index);
      setShowuploadPost(true);
    }
  }

  const handleHoverOut = () => {
    if(currentPageOnPost <= 1) {
      setCurrentPostIndexHovered(-1);
      setShowuploadPost(false);
    }
  }

  useEffect(() => {
    setUserNickname(post.user.nickname);
  }, [post.user.nickname]);

    return (
    <>
    <div className='h-full w-full'>
      <div className='w-full cursor-pointer h-full bg-white rounded-[40px] border-4 border-white postBoxShadow' onClick={() => handleHoverIn()} >
        <div 
          className={`relative w-full h-full transition-transform flex flex-col  ${currentPostIndexHovered == post.index ? 'scale-105 z-10' : ''} }`} 
          onMouseLeave={() => handleHoverOut()}>
            {currentPageOnPost <= 1 &&
              <div className="relative w-full flex flex-grow rounded-[40px] overflow-hidden fade-in-2s ">
                <Image
                  src={post.image}
                  alt="post"
                  fill
                  sizes="auto"
                  className=''
                  style={{ objectFit: 'cover'}}
                />
              </div>
            }
            {showuploadPost ? 
                <UploadPost 
                  post={post} 
                  stateSelected={stateSelected} 
                  countrySelected={countrySelected} 
                  setOpenModal={setOpenModal} 
                  setCurrentPostIndexHovered ={setCurrentPostIndexHovered}
                  setCurrentPageOnPost={setCurrentPageOnPost}></UploadPost>
                : 
                <div className=' py-2 rounded-b-[40px] w-full bottom-0'>

                  {/* footer post component, img state  username */}
                  <div className="flex gap-2 place-items-center mx-2 pl-3 ">
                    <Image src={states.find((option) => option.name === stateSelected)?.imageSrc ?? "./USAmapsAndFlags/USA.svg"}
                      alt="flag" width={80} height={80} 
                      className="w-[35px] cover col-span-1"/>
                    <span className='hidden md:block vtextmin-2 col-span-1'>{combinedData.find((option) => option.name === stateSelected)?.acronym ?? "USA"}</span>
                    <span  className='hidden md:block col-span-1' >|</span>
                    <span className=" font-bold vtextmin-2 col-span-3 whitespace-nowrap" >{userNickname}</span>
                  </div>
                </div>
            }
        </div>
      </div>
    </div>
    

    </>);
}

/* W: 1454px H: 911px
 */
