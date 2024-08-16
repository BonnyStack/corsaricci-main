const AWS = require('aws-sdk');


const rekognition = new AWS.Rekognition({
    // Detect moderation labels is available on AWS region us-east-1, us-west-2 and eu-west-1
    accessKeyId: 'AKIAYFX32KIJXRW4QIZM',
    secretAccessKey: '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',
    region: 'eu-west-1',
  });

exports.handler = async (event, context) => {
    try {

        /* RECEIVED BY FRONT-end */

        const imageBuffer = Buffer.from(JSON.parse(event.body), 'base64');
       
        // Utilizza Amazon Rekognition per rilevare etichette di moderazione nell'immagine
        const rekognitionParams = {
            Image: { Bytes: imageBuffer },
            MinConfidence: 50.0
        };

        const rekognitionResponse = await rekognition.detectModerationLabels(rekognitionParams).promise();

        return {
            statusCode: 200,
            body: JSON.stringify(rekognitionResponse),
        };
    } catch (error) {
        console.log(error);
        return {
            statusCode: 500,
            body: JSON.stringify({ error: error }),
        };
    }
};
