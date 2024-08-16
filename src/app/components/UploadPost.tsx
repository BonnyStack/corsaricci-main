import Image from "next/image";
import { SetStateAction, useEffect, useState } from "react";
import BackArrow from "../../../public/backArrow.svg";
import { IPost } from "../interfaces/IPost";
import FullLogoForUploadPhoto from "../utils/fullLogoForUploadPhoto";
import PhotoUpload from "./PhotoUpload";
import CreateCheckoutSession from "../stripe/create-checkout-session";
import {stripeFunctions} from "../utils/stripeFunctions";
import {states} from "./DBstates";
import xButton from "../../../public/xButton.svg";
import "../utils/firebaseFunctions";
import { firebaseFunctions } from "../utils/firebaseFunctions";
import { FiPlusCircle } from "react-icons/fi";


interface uploadPostProps {
    post: IPost;
    countrySelected: string;
    stateSelected: string;
    setOpenModal: (event: SetStateAction<IPost | undefined>) => void;
    setCurrentPageOnPost: (event: SetStateAction<number>) => void;
    setCurrentPostIndexHovered: (event: SetStateAction<number>) => void;
}

export default function UploadPost({post,stateSelected,countrySelected, setCurrentPageOnPost, setCurrentPostIndexHovered, setOpenModal}: uploadPostProps) {

    const [currentPageIndex, setCurrentPageIndex] = useState<number>(1);
    const [newPost, setNewPost] = useState<IPost>();    
    const [checkedTermOfService, setCheckedTermOfService] = useState<boolean>(false);

    useEffect(() => {
        if(newPost != undefined)
            console.log("new post: " + newPost.image);
    }, [newPost])

    const handleClickBack = () => {
        setCurrentPageIndex(prev => prev - 1);
        setCurrentPostIndexHovered(-1);
    }

    useEffect(() => {
        if(currentPageIndex === 1){
            setCurrentPageOnPost(0);
        }
    }, [currentPageIndex])

    const handleClickPostHere = () => {
        if(window.innerWidth < 1024){
            setOpenModal(post);
            return;
        }
        setCurrentPageOnPost(2);
        setCurrentPageIndex(2);
    }

    /* Check nickname, image of the post  
    and fetch the client secret from the server
    */

    const handleStripeCheckout = () => {
        firebaseFunctions.checkAllInputFromUser(newPost)
        .then(() => {
            toPostWithJsonImage(newPost)
            .then(post => {
                stripeFunctions.fetchClientSecret()
                .then(urlCheckout => {
                    // Redirect to Stripe checkout page
                    localStorage.setItem("post", JSON.stringify(post));
                    window.location.href = urlCheckout;
                })
                .catch(err => {
                    console.log(err);  
                });
            }
            ).catch(err => {
                console.log(err);    
            });
        })
    }

    return ( 
        <>
        {/* First click on post -> POST HERE  */}
        { currentPageIndex === 1 && 
            <div className="w-full absolute bottom-0 vtextmin-1 postTextShadow">
                {/* output post here + falg current state, name current state and username  */}
                <div className='py-2 grid grid-rows-2 text-white '>
                    <div className="flex gap-1 w-fit m-auto items-center mb-2 vtextmin-2">
                        <Image src={states.find((state) => state.name === stateSelected)?.imageSrc ?? "/USAmapsAndFlags/USA.svg"} alt="flag" width={40} height={40} className="rounded-none shadow-lg cover"/>
                        <span className="hidden md:block ">{stateSelected ? stateSelected : countrySelected}</span>
                        <span className="">|</span>
                        <span className='inline-block font-bold'>{post.user.nickname ? post.user.nickname : "Be the first to post"}</span>
                    </div>
                    <button 
                        onClick={() => handleClickPostHere()}
                        className='postButtonShadow rounded-lg px-3 cursor-pointer m-auto font-bold vtextmin-2 flex items-center gap-3'> 
                        POST HERE 
                        <FiPlusCircle />

                    </button>  
                </div>
            </div>
        }

        { currentPageIndex === 2 && 
            <div className="bg-white rounded-[40px] h-full w-full">
                <div className="w-10/12 m-auto vtextmin-1-5 h-full flex flex-col ">
                    {/* Logo and back arrow */}
                    <div className="grid grid-cols-3 place-items-center flex-1">
                        <button className="col-span-1" onClick={() => handleClickBack()}>
                            <Image src={BackArrow} alt="post" width={40} height={40} />
                        </button>
                        <FullLogoForUploadPhoto></FullLogoForUploadPhoto>
                        <button className='z-10 text-black p-2 rounded-full bg-white' onClick={() => setCurrentPageIndex(1)}>
                            <Image src={xButton} alt="post" width={40} height={40} />
                        </button>
                    </div>
                    
                    <div className="text-start font-bold text-[2vh] flex-1">
                        <div className="">
                            <div className="flex-shrink-0  text-black font-bold leading-[normal]">Replace <span className="text-[#4A4646] font-semibold"> @{post.user.nickname}</span>  </div>
                            <div className="flex-shrink-0  text-[#0c0a75] font-bold leading-[normal]">with Your Post</div>
                            <div className="flex-shrink-0 w-1/2 h-[0.0625rem] bg-black" />
                        </div>
                    </div>
                    <ul className="mt-2 text-start block list-disc flex-1">
                        <li className="mb-2 font-bold ">
                            <p>Be immediately displayed 
                                <span className="font-normal"> on the 
                                    <span className="text-[#FF0000] underline uppercase font-bold"> {post.state}</span> <span className="text-[#0C0A75] font-bold"> front-page. </span></span>
                            </p>
                        </li> 
                        <li>
                            <p><span className="font-bold">No guarantees on display duration.</span> Your post remain visible on the front page until someone posts over it. </p>
                            <small>*Only photos with faces or people are accepted</small>
                        </li>
                    </ul>
                    <div className="my-2 font-bold text-start flex-1">
                        <big>How long will your throne last?</big>
                    </div>
                    <div className="grid grid-rows-2 w-fit m-start mb-4 flex-1">
                        <span className="font-bold">
                            {post.state ? post.state : post.country} - Free for all - Slot <span className="border border-black rounded-sm px-1">{post.index + 1}</span>
                        </span>
                        <div className="flex w-fit gap-2">
                            <p className="line-through text-[#7C7C7C]"><span className="">10$</span></p><p>1$ + tax</p>
                        </div>
                            
                    </div>
                    <button  
                        onClick={() => setCurrentPageIndex(3)}
                        className='mb-10 border font-[Inter] text-white cursor-pointer w-fit m-auto px-4 py-2 font-bold rounded-lg bg-[#0C0A75] flex items-center gap-3'> 
                        <big className="w-full">Upload Post</big>
                        <FiPlusCircle />

                    </button> 
                </div>
            </div>
        }

        {/* Upload image and nickname field */}
        { currentPageIndex === 3 && 
            <div className="bg-white rounded-[40px] h-full w-full vtextmin-1-5">
                {<div className="w-10/12 m-auto h-full flex flex-col">
                    <div className="grid grid-cols-3 place-items-center">
                        <button className="col-span-1" onClick={() => handleClickBack()}>
                            <Image src={BackArrow} alt="post" width={40} height={40} />
                        </button>
                        <FullLogoForUploadPhoto></FullLogoForUploadPhoto>
                        <button className='z-10 text-black p-2 rounded-full bg-white' onClick={() => setCurrentPageIndex(1)}>
                            <Image src={xButton} alt="post" width={40} height={40} />
                        </button>
                    </div>
                    <div className=" font-bold leading-[normal]">
                        <div><p className="text-lg">Upload Your Post</p></div>
                    </div>
                    <p className="">Only photos with faces or people are accepted</p>
                    <PhotoUpload setNewPost={setNewPost} setCurrentPageIndex={setCurrentPageIndex} post={post}></PhotoUpload>
                </div>}
            </div>
        }

        { currentPageIndex === 4 &&
            <div className="bg-white rounded-[40px] h-full w-full pb-3 vtextmin-1-5 relative">
                <div className="w-10/12 m-auto flex flex-col h-full">
                    <div className="grid grid-cols-3 place-items-center flex-1">
                        <button className="col-span-1" onClick={() => handleClickBack()}>
                            <Image src={BackArrow} alt="post" width={40} height={40} />
                        </button>
                        <FullLogoForUploadPhoto></FullLogoForUploadPhoto>
                        <button className='z-10 text-black p-2 rounded-full bg-white' onClick={() => setCurrentPageIndex(1)}>
                            <Image src={xButton} alt="post" width={40} height={40} />
                        </button>
                    </div>
                    <div className="text-start font-bold flex-1">
                        <div className="vtextmin-2">
                            <div className="flex-shrink-0  text-black font-bold leading-[normal]"> {newPost.user.nickname} here is </div>
                            <div className="flex-shrink-0  text-[#0c0a75]  font-bold leading-[normal]">Your recap:</div>
                        </div>
                    </div>
                    <div className="grid grid-rows-2 w-fit my-2 flex-1">
                        <div className="font-bold">
                            {post.state ? post.state : post.country} - Free for all
                        </div>
                        <div className="flex w-fit gap-2">
                            <p className="line-through text-[#7C7C7C]"><span className="">10$</span></p><p>1$ + tax</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 flex-grow">
                        <div className="border rounded-[20px] max-w-lg m-auto h-full">
                            <img
                            style={{ aspectRatio: 4/3, objectFit: "cover", width: "100%", height: "100%", borderRadius: "20px" }}
                            src={URL.createObjectURL(newPost.image as unknown as Blob)}
                            alt="Selected Image"
                            />
                        </div>
                        <div className="my-auto mx-2 text-start">
                            <div className="font-bold">@{newPost.user.nickname}</div>
                            <div className="flex">
                            <Image src={states.find((state) => state.name === stateSelected)?.imageSrc ?? "/USAmapsAndFlags/USA.svg"} alt="flag" width={10} height={10} className="rounded-none shadow-lg mr-1 cover"/>
                                {newPost.state ? newPost.state : newPost.country}
                            </div>
                        </div>
                    </div>
                    <div className="my-2 vtextmin-1">
                        <p className="font-bold">By proceeding, you understand your post may be removed at any moment by someone else, just as you can remove theirs. No post is permanent. If you re not comfortable with this, please <span className="uppercase underline"> DO NOT PROCEED. </span></p>
                    </div>
                    <div className="flex w-fit gap-1 m-auto justify-between place-items-center vtextmin-1 flex-1">
                        <p className="text-[#828282] font-medium">I understand and agree with the
                            <span className="text-blue-500"> Terms of Service</span>
                        </p>
                        <input onClick={() => setCheckedTermOfService(prev => !prev)} type="checkbox" className="col-span-1"></input>
                    </div>
                    <div className="relative place-items-center items-center grid">
                        <button disabled={!checkedTermOfService} onClick={()=> handleStripeCheckout()} 
                        className={`py-2 px-7 rounded-xl text-white flex-1
                        ${!checkedTermOfService ? "bg-[#b5b5b5]" : "bg-[#000000]"} }`}>Checkout
                        </button>
                    </div>
                </div>
            </div>
        }

        { currentPageIndex === 5 && 
            <CreateCheckoutSession post={newPost}></CreateCheckoutSession>
        }
        </>
    )

};

export function toPostWithJsonImage(post: IPost): Promise<IPost> {
    return new Promise(async (resolve, reject) => {
      try {
        // Converte l'immagine in base64 se è presente
        if (post.image) {
          post.image = await convertImageOfPostToJson(post.image);
        }
        // Restituisce un oggetto con le proprietà desiderate
        resolve({
          index: post.index,
          image: post.image,
          user: post.user,
          state: post.state,
          country: post.country,
        });
      } catch (error) {
        reject(error);
      }
    });
  }
  
  function convertImageOfPostToJson(image: any): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(image);
      reader.onload = () => {
        resolve(reader.result as string);
      };
      reader.onerror = (error) => {
        reject(error);
      };
    });
  }