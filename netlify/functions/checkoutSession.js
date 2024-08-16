const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event, context, callback) => {
  const { httpMethod} = event;

  if (httpMethod === 'POST') {
    try {
      // Creazione della sessione di pagamento con Stripe
      const session = await stripe.checkout.sessions.create({
        line_items: [
          {
            price: 'price_1Ozdu5HuzJe1WykPcpByXz7a', // ID del prodotto
            quantity: 1,
          },
        ],
        mode: 'payment',
        success_url: `${event.headers.origin}/?session_id={CHECKOUT_SESSION_ID}&success=true`,
        cancel_url: `${event.headers.origin}/?canceled=true`,
      });

      // Reindirizzamento dell'utente alla pagina di checkout di Stripe
      const response = {
        statusCode: 200,
        body: JSON.stringify({ url: session.url}) // Return the URL in the response
      };


      callback(null, response);
    } catch (err) {
      // Gestione degli errori
      console.error(err);
      const errorResponse = {
        statusCode: 500,
        body: JSON.stringify({ error: 'Internal Server Error' })
      };

      callback(null, errorResponse);
    }
  } else {
    // Gestione di altri metodi di richiesta, se necessario
    const methodNotAllowedResponse = {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };

    callback(null, methodNotAllowedResponse);
  }
};
