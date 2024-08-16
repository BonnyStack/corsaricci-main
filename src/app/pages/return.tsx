import React, { useEffect, useState } from 'react';
import { redirect } from 'next/navigation';
import { IPost } from '../interfaces/IPost';
import Image from 'next/image';
import { firebaseFunctions } from '../utils/firebaseFunctions';

interface IReturnProps {
    paymentStatus: Response;
    post: string;
}
export default function ReturnPage({ paymentStatus, post }: IReturnProps) {
  const [status, setStatus] = useState(paymentStatus);
  const [postUploaded, setPostUploaded] = useState<IPost>();

  useEffect(() => {
    try{
      const postObject: IPost = JSON.parse(post);
      setPostUploaded(postObject);
      if(postObject){
        localStorage.removeItem('post');
        firebaseFunctions.setNewPostInRTD(postObject)
        .then((res) => {
          console.log(res);
          if(res){
            console.log(res);
            window.location.href = `/?country=${postObject.country}&state=${postObject.state}`;
          }else{
            console.log(res);
          }
        });
      }
    }catch(err){
      console.log(err);
      window.location.href = '/';
    }
  }, [])

  if (status.ok) {
    return (
      <section className='m-auto text-center grid place-items-center' id="success">
        <p className='p-5 border bg-white shadow-lg'>
          Your payment was successful! 
          <br/>
          You will be redirected to the homepage in a few seconds.
        </p>
      
      </section>
    )
  }else{
    return (
      <section id="failure">
        <p>
          There was an error with your payment.
          If you have any questions, please email <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    )
  }

  return null;
}