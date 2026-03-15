const http = require('http'); // http module returns an object

const PORT = 3000; // value of the PORT at which our server is listening

/**
 * http object gets access to a createServer function which helps 
 * us to create a brand new http server.
 * 
 * This createServer function expects a callback which takes two arguments
 * request : It contains all the details regarding the request which
 * was raised from the client
 * 
 * response : It consists of all the details about the response which needs to be
 * sent to the client
 */
const server = http.createServer((request , response) => {
    /**
     * request and response are of object types.
     * 
     * request gets access to a method property using which we 
     * can determine what type of request is being made from the client
     * 
     * Now , based on the request which was made from the client , inorder
     * to send the response back to the client we can use response.end()
     * end() is a property which is accessible to response object
     */
    if(request.method == "GET") {
        response.end("Hello , GET");
    } else if(request.method == "POST") {
        response.end("Hai , POST");
    } else if(request.method == "PATCH") {
        response.end("Hey , PATCH");
    } else {
        response.end("Welcome");
    }
});

/**
 * server is an object , which gets access to the listen function this 
 * function takes two arguments namely PORT and a callback and this
 * callback function will be called if the server has started successfully
 * for the corresponding PORT ( the function is a async function we are 
 * supposed to use the await syntax for the promises and do proper
 * error handling ).
 */
server.listen(PORT , async () => {
    console.log(`Server started at PORT ${PORT}`);
});