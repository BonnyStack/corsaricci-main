"use client";
import Image from "next/image";
import { SetStateAction, use, useEffect, useMemo, useState } from "react";
import Fire from "../../../public/fire.svg";
import LeftArrow from "../../../public/leftArrow.svg";
import RightArrow from "../../../public/rightArrow.svg";
import { states } from "../components/DBstates";
import LoadingPostPlaceholder from "../components/UI/LoadingPostPlaceholder";
import ZoomedClickdPost from "../components/ZoomedClickedPost";
import Post from "../components/post";
import { IPost, IPostList } from "../interfaces/IPost";
import { firebaseFunctions } from "../utils/firebaseFunctions";


interface DashboardProps {0
  countrySelected: string;
  stateSelected: string;
  setStateSelected?: (event: SetStateAction<string>) => void;
}

export default function Dashboard({
  countrySelected,
  stateSelected,
  setStateSelected,
}: DashboardProps) {
  const [posts, setPosts] = useState<IPostList>({ posts: [] });
  const [openModal, setOpenModal] = useState<IPost | undefined>(undefined);
  const [videoBg, setVideoBg] = useState("./BackgroundVideo/USA.mp4");
  const [currentPostIndexHovered, setCurrentPostIndexHovered] =
    useState<number>(-1);
  const [isOnMobile, setIsOnMobile] = useState(false);
  const [progressBarValue, setProgressBarValue] = useState<number>(0);
  const [title, setTitle] = useState("./TitoliStatiSvg/unitedStates.svg")

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsOnMobile(true);
    }
  }, [isOnMobile]);

  useEffect(() => {
    setProgressBarValue(1);
    const selectedState = states.find((state) => state.name === stateSelected);
    if (selectedState) {
      setVideoBg(selectedState.videoSrc);
      setTitle(selectedState.title)
    } else {
      setVideoBg("./BackgroundVideo/USA.mp4");
      setTitle("./TitoliStatiSvg/unitedStates.svg")
    }

    const updatePosts = async () => {
      let param =
        stateSelected === ""
          ? [countrySelected, countrySelected]
          : [countrySelected, stateSelected];
      await firebaseFunctions
        .getPostsFromFb(param[0], param[1])
        .then((res) => {
          setPosts(res);
        })
        .then(() => {
          setProgressBarValue(100);
        });
    };
    updatePosts();
  }, [stateSelected]);

  const handleArrowNext = () => {
    setProgressBarValue(1);
    const nextState =
      states.findIndex((state) => state.name === stateSelected) + 1;
    if (nextState < states.length) {
      setStateSelected(states[nextState].name);
    } else {
      setStateSelected(states[0].name);
    }
  };

  const handleArrowPrevious = () => {
    setProgressBarValue(1);
    const nextState =
      states.findIndex((state) => state.name === stateSelected) - 1;
    if (nextState >= 0) {
      setStateSelected(states[nextState].name);
    } else {
      setStateSelected(states[states.length - 1].name);
    }
  };

  return (
    <main className="w-full h-full relative">
      {progressBarValue == 0 ||
        (progressBarValue == 100 && (
          <>
            <div className="">
              <video
                src={videoBg}
                webkit-playsinline="true"
                playsInline
                autoPlay
                loop
                muted
                className="fade-in-2s absolute overflow-hidden object-cover w-full h-full z-[-1]"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </>
        ))}
      {isOnMobile && (
        <div className="p-5 absolute w-[90vw] h-fit m-auto top-[25%] border center bg-white rounded-[6vw]">
          <h1 className="h1">Open on a desktop device</h1>
          <p className=" text-black p-2">
            Open Corsa Ricci on a larger screen to post on this page and enjoy
            the full experience. <br />
            Mobile version will be available soon.
          </p>
        </div>
      )}
      {!isOnMobile && (
        <>
          <div className="w-full h-full pt-10">
            <div className="flex flex-col sm:m-auto text-center bg-cover w-full h-full">
              {progressBarValue == 100 ? (
                <>
                  {/* TITLE + ARROWS PREVIOUS/NEXT */}
                  <div className="sm:grid sm:grid-cols-7 place-items-center w-full h-fit sm:pt-5 py-1">
                    <button
                      className="w-fit m-auto hidden sm:block col-span-1 hover:scale-125 active:scale-90 transition-transform duration-300"
                      onClick={handleArrowPrevious}
                    >
                      <Image
                        src={LeftArrow}
                        alt="left arrow"
                        className="m-auto w-[3vh] lg:w-[7vh] sm:block hidden larrow"
                      />
                    </button>

                    <div className="h-fit m-auto col-span-5 w-full">
                      <div className="vtextmin-9 px-1  whitespace-nowrap united-states-title text-center leading-[normal] w-fit m-auto ">
                        {/* {stateSelected ? stateSelected : "UNITED STATES"} */}
                        <Image
                        src={title}
                        alt="title"
                        className="m-auto w-[3vh] lg:w-[5vh]"
                        layout="responsive"
                        width={10}
                        height={8}
                        
                      />
                      </div>
                      {/* {!openModal && 
                                <div className='grid grid-flow-col w-fit sm:mb-5 m-auto place-items-center '>
                                  <Image src={Fire} alt="fire" className='m-auto w-[5vh]'/>
                                  <div className="freeForAll text-white text-center vtextmin-4 font-bold font-['Lalezar'] leading-[normal] ">FREE-FOR-ALL</div>
                                  <Image src={Fire} alt="fire" className='m-auto w-[5vh]'/>
                                </div>
                              } */}
                    </div>

                    <button
                      className="w-fit m-auto hidden sm:block col-span-1 hover:scale-125 active:scale-90 transition-transform duration-300"
                      onClick={handleArrowNext}
                    >
                      <Image
                        src={RightArrow}
                        alt="right arrow"
                        className="m-auto w-[3vh] lg:w-[7vh] sm:block hidden rarrow"
                      />
                    </button>
                  </div>

                  <div className="relative boxposts">{showPosts(openModal)}</div>
                </>
              ) : (
                <div className="h-full flex flex-col min-h-screen">
                  {showPostPlaceholder()}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </main>
  );

  function showPosts(openModal: IPost) {
    return (
      <>
        {!openModal ? (
          <div className="w-full h-full m-auto grid place-items-center POSTS">
            <div className="mt-3 gap-10 w-full h-full aspect[12/2] lg:h-[55vh] lg:w-[150vh] overflow-hidden items-center grid grid-cols-2 place-items-center lg:grid-cols-4 grid-flow-row slotsShadows">
              {posts.posts.map((post, index) => (
                <div className="w-full h-full" key={index}>
                  {" "}
                  {/* max-h-[550px] min-h-[200px] */}
                  <Post
                    post={post}
                    countrySelected={countrySelected}
                    stateSelected={stateSelected}
                    currentPostIndexHovered={currentPostIndexHovered}
                    setCurrentPostIndexHovered={setCurrentPostIndexHovered}
                    setOpenModal={setOpenModal}
                  ></Post>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="lg:pb-[200px] flex m-auto w-full h-full">
            <ZoomedClickdPost
              post={openModal as IPost}
              setOpenModal={setOpenModal}
            ></ZoomedClickdPost>
          </div>
        )}
      </>
    );
  }

  function showPostPlaceholder() {
    return (
      <div className="h-full w-full max-w-[90%] m-auto">
        <div className="sm:m-auto text-center bg-cover w-full h-full">
          <LoadingPostPlaceholder
            posts={posts}
            setProgressBarValue={setProgressBarValue}
          ></LoadingPostPlaceholder>
        </div>
      </div>
    );
  }
}
