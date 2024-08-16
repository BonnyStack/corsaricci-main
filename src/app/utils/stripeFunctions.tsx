import { IPost } from "../interfaces/IPost";
import { loadStripe } from '@stripe/stripe-js';
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

export module stripeFunctions {
    export async function fetchClientSecret() {
        // Create a Checkout Session
        const res = await fetch("/api/checkoutSession", {
            method: "POST",
            body: ''
        });
        
        if (res.ok) {
            const data = await res.json();
            console.log(data);
            return data.url;
        } else {
            throw new Error("Failed to fetch client secret");
        }
    }

    export async function confirmCardPayment(clientSecret: string) {
        // Call stripe.confirmCardPayment() with the client secret.
        stripePromise.then(stripe => {
            stripe.confirmCardPayment(clientSecret).then(result => {
                if (result.error) {
                    console.error(result.error.message);
                } else {
                    console.log(result.paymentIntent);
                    return result.paymentIntent;
                }
            });
        });
    }

}