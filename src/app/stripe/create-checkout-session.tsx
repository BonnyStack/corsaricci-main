import { useEffect, useState, useCallback } from 'react';
import { IPost } from '../interfaces/IPost';
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout
} from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

interface CreateCheckoutSessionProps {
  post: IPost;
}

export default function CreateCheckoutSession({ post }: CreateCheckoutSessionProps) {
  const [isPendingPayment, setIsPendingPayment] = useState(false);
  
  const fetchClientSecret = useCallback(async () => {
    // Create a Checkout Session
    const res = await fetch("/.netlify/functions/checkoutSession", {
      method: "POST",
      body: JSON.stringify(post)
    });
    const data = await res.json();
    console.log(data);
    return data.clientSecret;
  }, []);
  
  useEffect(() => {
    fetchClientSecret().then(clientSecret => {
      // Call stripe.confirmCardPayment() with the client secret.
      stripePromise.then(stripe => {
        stripe.confirmCardPayment(clientSecret).then(result => {
          if (result.error) {
            console.error(result.error.message);
          } else {
            console.log(result.paymentIntent);
            setIsPendingPayment(false);
          }
        });
      });
    });
  }, []);

  return (
      <>
      <form action="/api/checkoutSession" method="POST">
        <section>
          <button type="submit" role="link">
            Checkout
          </button>
        </section>
      </form>
    </>
  )
}

{/* <div id="checkout">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={options}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div> */}


/* if (query.get('success')) {
      console.log('Order placed! You will receive an email confirmation.');
      console.log('carico il post', post);
      firebaseFunctions.setNewPostInRTD(post.image, 1, post.user.nickname, post.country, post.state ? post.state : post.country, post.index);
      firebaseFunctions.uploadImageOnFirestore(post.image, post.country, post.state ? post.state : post.country, post.index);
    } */