'use client';
import { useEffect, useState } from "react";
import Dashboard from "./pages/dashboard";
/* const auth = getAuth(); */
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import ReturnPage from "./pages/return";
import { countries } from "./components/DBstates";
import { remove, set } from "firebase/database";

const stripePromise = loadStripe(`${process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY}`);

function getParameterByName(name: string, url: string) {
  if (!url) url = window.location.href;
  name = name.replace(/[\[\]]/g, "\\$&");
  const regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
      results = regex.exec(url);
  if (!results) return null;
  if (!results[2]) return "";
  return decodeURIComponent(results[2].replace(/\+/g, " "));
}

export default function Home() {
  const [countrySelected, setCountrySelected] = useState("USA");
  const [stateSelected, setStateSelected] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<Response>();
  const [PhotoUpload, setPhotoUpload] = useState<string>();

  useEffect(() => {
    const sessionId = getParameterByName('session_id', window.location.href);
    const success = getParameterByName('success', window.location.href);
    const canceled = getParameterByName('canceled', window.location.href);
    const post = localStorage.getItem('post');

    if(canceled){
      window.location.href = "/";
      localStorage.removeItem('post');
      return;
    }

    if(post){
      setPhotoUpload(post);
    }

    if(sessionId){
      console.log("ottengo lo status del pagamento");
      fetch(`/api/checkPaymentStatus?session_id=${sessionId}&success=${success}`, {
        method: "GET",
      })
        .then((res) => setPaymentStatus(res)) // Fix: Return the JSON promise
        .catch((error) => console.error("Error:", error))
    }else{
      localStorage.removeItem('post');
    }

    //const countryParam = getParameterByName('country', window.location.href);

    const stateParam = getParameterByName('state', window.location.href);
    console.log("stateParam", stateParam);
    stateParam && setStateSelected(stateParam);
    removeURLParameter('country');
    removeURLParameter('state');
    /* if(stateParam){
    } */
    /* if(countryParam == "USA"){

      if(!stateParam){
        setCountrySelected(countryParam);
        setStateSelected("");
        
        }
      else{
        setCountrySelected(countryParam);
        setStateSelected(stateParam);
      }
    } */

  },[]);

  // Funzione per cancellare i parametri dall'URL
  function removeURLParameter(parameter) {
    let url = window.location.href;
    let urlParts = url.split('?');

    if (urlParts.length >= 2) {
        let prefix = encodeURIComponent(parameter) + '=';
        let pars = urlParts[1].split(/[&;]/g);

        // Costruisce l'URL senza il parametro specificato
        for (let i = pars.length; i-- > 0;) {
            if (pars[i].lastIndexOf(prefix, 0) !== -1) {
                pars.splice(i, 1);
            }
        }

        url = urlParts[0] + (pars.length > 0 ? '?' + pars.join('&') : '');
        window.history.pushState(null, null, url);
    }
  }

  
  
  return (
    <Elements stripe={stripePromise}>
      <main className="h-svh flex flex-col min-w-[320px]">
          <Navbar 
            countrySelected={countrySelected} 
            stateSelected={stateSelected} 
            setStateSelected={setStateSelected}
            setCountrySelected={setCountrySelected}>
          </Navbar>
          { !paymentStatus && 
          <>
            <div className="flex flex-grow overflow-auto min-w-[320px]">
              <Dashboard 
              countrySelected={countrySelected} 
              stateSelected={stateSelected} 
              setStateSelected={setStateSelected}
              ></Dashboard>
              
            </div>
          </>}

          {paymentStatus && 
            <div className="flex flex-grow overflow-auto">
              <ReturnPage post={PhotoUpload} paymentStatus={paymentStatus} />
            </div>
          }
          <div className="hidden lg:block">
            <Footer></Footer>
          </div>
      </main>
      <div className="block lg:hidden ">
        <Footer></Footer>
      </div>
    </Elements>
  );
}