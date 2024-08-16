import React, { SetStateAction, useRef } from 'react';
import { useState, useEffect } from 'react';
import ImageUploading from 'react-images-uploading';
import { IPost } from '../interfaces/IPost';
import { IUser }  from '../interfaces/IUser';
import { FileUploader } from "react-drag-drop-files";
import SelectorStateForPost from './UI/SelectorStateForPost';

import '../../firebase/initFirebase';

import { firebaseFunctions } from '../utils/firebaseFunctions';

interface PhotoUploadProps {
    post: IPost;
    setNewPost: (event: SetStateAction<IPost>) => void;
    setCurrentPageIndex: (event: SetStateAction<number>) => void;
}
// props
// indexPostToReplace (index)
// stateSelected (city)

export default function PhotoUpload({post, setNewPost, setCurrentPageIndex}: PhotoUploadProps) {
    
    return (
        <ImageRecognitionInput post={post} setNewPost={setNewPost} setCurrentPageIndex={setCurrentPageIndex}></ImageRecognitionInput>
    );
}

interface ImageRecognitionInputProps {
  post: IPost;
  setNewPost: (event: SetStateAction<IPost>) => void;
  setCurrentPageIndex: (event: SetStateAction<number>) => void;
}

const ImageRecognitionInput = ({post, setCurrentPageIndex, setNewPost} : ImageRecognitionInputProps) => {
  const [selectedImage, setSelectedImage] = useState<File>();
  const [nickname, setNickname] = useState("");

  const [error, setError] = useState(null);

  const handleChange = (event: any) => {
    setSelectedImage(event);
  };

  const handleNicknameChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNickname(event.target.value);
  };

  const handleClickContinue = () => {
    if(nickname === ""){
      return;
    }
    if(firebaseFunctions.checkNicknameForInappropriateWords(nickname) || nickname.length < 3 || nickname.length > 20){
      setError("Inappropriate nickname");
    }else if(!selectedImage){
      setError("Please upload an image");
    }else{

      const user : IUser = {nickname: nickname, state: post.state, country: post.country};
      const newPost: IPost = {
        index: post.index,
        image: selectedImage as undefined as string,
        user: user,
        state: post.state,
        country: post.country
      };

      setNewPost(newPost);

      setCurrentPageIndex(4);
    }
    
  };
  
  const fileTypes = ["JPG", "PNG", "GIF"];

  return (
    <div className='h-full'>
      <div className='w-full h-full flex flex-col relative'>
        
        <div className='grow rounded-[30px] grid place-items-center'> 
          
          {!error ?
            selectedImage ? (
              <div className="h-full w-full border relative rounded-[20px] flex flex-col text-center m-auto">
                <img
                  style={{aspectRatio: 4/3, objectFit: "cover", width: "100%", height: "100%", borderRadius: "20px" }}
                  src={URL.createObjectURL(selectedImage)}
                  alt="Selected Image"
                  className='rounded-[20px]'
                />
              </div>
            ) :
              <div className=''>
                <FileUploader handleChange={handleChange} name="file" multiple={false} label="Upload an image" types={fileTypes} />
              </div>
            : 
            
            <ErrorText setError={setError}></ErrorText>
        }

        {/* <div className='w-fit mt-1 border border-red-600 rounded-xl p-2 whitespace-pre-line m-auto ' >
              <p >{error}</p>
            </div> */}
          
        </div>
        <SelectorStateForPost handleNicknameChange={handleNicknameChange}></SelectorStateForPost>                

        <div className='my-2'>
          <button 
                disabled={selectedImage === undefined || nickname === "" || nickname.length < 3}
                onClick={() => handleClickContinue()}
                className={`bg-[#000000] disabled:bg-slate-600 border  text-white cursor-pointer w-fit m-auto px-4 py-2 font-bold rounded-lg  flex items-center gap-3`}> 
                <big className="w-full">Continue</big>
                <div className="">
                    <svg width="20" height="20" viewBox="0 0 42 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20.2896" cy="22.1021" r="10.6116" stroke="white" strokeWidth="2.35812"/>
                        <path d="M20.2901 17.3878L25.0063 22.1041L20.2901 26.8203" stroke="white" strokeWidth="2.35812"/>
                        <path d="M15.5732 22.1035H25.0057" stroke="white" strokeWidth="2.35812"/>
                    </svg>
                </div>

            </button> 
        </div>
      </div>
      {/*  {error && 
        <div className='w-fit mt-1 border border-red-600 rounded-xl p-2 whitespace-pre-line m-auto ' >
              <p >{error}</p>
        </div>
      } */}
    </div>
  );
}

interface ErrorTextProps{
  setError: (event: SetStateAction<void>) => void;
}

function ErrorText({setError} : ErrorTextProps) {

  const handleCloseError = () => {
    setError(null);
  }

  return (
    <>
      <div className='border rounded-xl p-1 customLinearBg vtextmin-1'>
        <button className='' onClick={() => handleCloseError()}>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 45 45" fill="none">
            <circle cx="22.5" cy="22.5" r="16.875" fill="#7E869E" fill-opacity="0.25"/>
            <path d="M30 15L15 30" stroke="#222222" stroke-width="2.36538" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M15 15L30 30" stroke="#222222" stroke-width="2.36538" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <p className='font-bold'>Hey, it looks like that you tried  posting something against our rules!</p>
        <p className=''>Your post appears to violate our guidelines. We apologize for any inconvenience, but this is to ensure that none of us ends up getting banned. Please post something else. Thanks.</p>
        <p> If you are certain that your post is within decent limits and we have made an error, please contact us at:</p>
        <p className='text-[#0085FF]'><a href="mailto:orders@example.com">whyyoucensorme@corsaricci.com</a></p>
      </div>
    </>
  )
}