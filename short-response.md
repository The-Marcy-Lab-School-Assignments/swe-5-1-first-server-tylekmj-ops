# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:
A server listening means that its waiting for http requests on a port. Port being like an id number to seperate different applications in the server being ran by the host or more specifically the device that's running the server which also has its own address. Localhost just means that the host the server being ran locally on your own device and will always have the address of 127.0.0.1.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:
req and res are both objects used for handling the server. req stands for request which is the message sent to the server. For example, req has a property called methods that checks for which HTTP method (GET, POST, PATCH, DELETE) is being requested and this could be used inside if statements for if you want to handle what happens when data gets created or updated with POST and PATCH. res stands for response and that handles the type of data that the client should receive. For example, res has a method called end() which takes in a body and sends the response to the client before closing the connection which can be used as a message for the host to send to the clients.
---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:
Routing is how a server decides what response to send based on which URL and HTTP method a request comes in on, so /pokemon and /pokemon/pikachu can trigger totally different logic. With node:http, you don't get built-in routing like you would with Express, so you have to check req.url and req.method manually, usually with a bunch of if statements, to figure out which handler should run for each route. return matters after res.end() because without it, the code keeps running and can potentially hit another res.end() further down if a later condition also matches, which throws an error since you can only send one response per request. Using return stops the function right there so none of the other route checks accidentally run.