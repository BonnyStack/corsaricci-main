const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event, context) => {
  const { httpMethod, queryStringParameters } = event;

  if (httpMethod === "GET" && queryStringParameters) {
    const { session_id, success } = queryStringParameters;

    if (success === "true" && session_id) {
      try {
        // Ottieni i dettagli del pagamento dalla sessione di Stripe
        const paymentIntent = await stripe.checkout.sessions.retrieve(session_id);

        // Verifica lo stato del pagamento
        if (paymentIntent && paymentIntent.payment_status === "paid") {
          // Pagamento completato con successo
          return {
            statusCode: 200,
            body: "Pagamento completato con successo. Grazie per l'acquisto!"
            // Puoi anche aggiungere qui ulteriori azioni da eseguire dopo il pagamento
          };
        } else {
          // Pagamento non completato
          return {
            statusCode: 400,
            body: "Pagamento non completato. Si prega di contattare il supporto."
            // Puoi gestire qui le azioni per un pagamento non completato
          };
        }
      } catch (error) {
        console.error("Errore durante la verifica del pagamento:", error);
        return {
          statusCode: 500,
          body: "Errore durante la verifica del pagamento. Si prega di riprovare più tardi."
        };
      }
    }
  }

  // Se la richiesta non ha successo o non è stata completata, restituisci un errore
  return {
    statusCode: 400,
    body: "Errore nella richiesta di pagamento."
  };
};
