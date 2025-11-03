import React from 'react';
import type { Topic } from '../types';
import { CodeBlock } from '../components/CodeBlock';
import { InteractivePlayground } from '../components/InteractivePlayground';

const introContent = (
  <>
    <p className="mb-4 text-slate-300">
      Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It's the most popular framework for Node.js and is a key part of the MERN, MEVN, and MEAN stacks.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Why Use Express?</h3>
    <ul className="list-disc list-inside space-y-2 text-slate-300">
      <li><strong className="text-slate-100">Fast and Minimalist:</strong> Express provides a thin layer of fundamental web application features, without obscuring Node.js features that you know and love.</li>
      <li><strong className="text-slate-100">Robust Routing:</strong> It provides a powerful routing system to handle requests to different URLs.</li>
      <li><strong className="text-slate-100">Middleware:</strong> Express is built on the concept of middleware, functions that have access to the request and response objects, allowing for modular and scalable code.</li>
      <li><strong className="text-slate-100">Large Ecosystem:</strong> Being the most popular Node.js framework, it has a vast ecosystem of compatible middleware and extensions.</li>
    </ul>
  </>
);

const serverContent = (
  <>
    <p className="mb-4 text-slate-300">
      Setting up a basic Express server is straightforward. First, initialize a new Node.js project and install Express.
    </p>
    <CodeBlock language="bash" code={`npm init -y\nnpm install express`} />
    <p className="my-4 text-slate-300">
      Next, create a file (e.g., `index.js`) and add the following code to create a server that listens on port 3000.
    </p>
    <CodeBlock language="javascript" code={`const express = require('express');\nconst app = express();\nconst port = 3000;\n\napp.get('/', (req, res) => {\n  res.send('Hello World!');\n});\n\napp.listen(port, () => {\n  console.log(\`Example app listening at http://localhost:\${port}\`);\n});`} />
    <p className="mt-4 text-slate-300">
      Run your server with `node index.js` and visit `http://localhost:3000` in your browser.
    </p>
  </>
);

const routingContent = (
  <>
    <p className="mb-4 text-slate-300">
      Routing refers to how an application’s endpoints (URIs) respond to client requests. You define routing using methods of the Express `app` object that correspond to HTTP methods.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Basic Routes</h3>
    <CodeBlock language="javascript" code={`// Respond with 'hello world' when a GET request is made to the homepage\napp.get('/', (req, res) => {\n  res.send('hello world');\n});\n\n// Handle a POST request\napp.post('/api/users', (req, res) => {\n  // Logic to create a new user\n  res.send('User created');\n});`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Route Parameters</h3>
    <p className="mb-4 text-slate-300">
      Route parameters are named URL segments used to capture values. The captured values are populated in the `req.params` object.
    </p>
    <CodeBlock language="javascript" code={`app.get('/users/:userId/books/:bookId', (req, res) => {\n  res.send(req.params);\n});\n// Visiting /users/34/books/8989 will return: { "userId": "34", "bookId": "8989" }`} />
  </>
);

const middlewareContent = (
  <>
    <p className="mb-4 text-slate-300">
      Middleware functions are functions that have access to the request object (`req`), the response object (`res`), and the `next` function in the application’s request-response cycle. The `next` function is a function in the Express router which, when invoked, executes the middleware succeeding the current middleware.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Custom Logger Middleware</h3>
    <p className="mb-4 text-slate-300">
      Here's an example of a simple middleware that logs the request method and path.
    </p>
    <CodeBlock language="javascript" code={`const logger = (req, res, next) => {\n  console.log(\`\${req.method} \${req.path}\`);\n  next(); // Pass control to the next middleware\n}\n\napp.use(logger);\n\napp.get('/', (req, res) => {\n  res.send('Homepage');\n});`} />
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Built-in Middleware</h3>
    <p className="mb-4 text-slate-300">
      Express has built-in middleware functions, like `express.json()` to parse JSON-formatted request bodies.
    </p>
    <CodeBlock language="javascript" code={`app.use(express.json()); // For parsing application/json\n\napp.post('/api/data', (req, res) => {\n  console.log(req.body); // The parsed JSON object\n  res.json({ received: true, data: req.body });\n});`} />
  </>
);

const reqResContent = (
    <>
      <p className="mb-4 text-slate-300">
        The `req` (request) and `res` (response) objects are the foundation of handling HTTP in Express.
      </p>
      <h3 className="text-xl font-semibold text-sky-400 mb-2">Request Object (`req`)</h3>
      <p className="mb-4 text-slate-300">
        The `req` object represents the HTTP request and has properties for the request query string, parameters, body, HTTP headers, and so on.
      </p>
      <ul className="list-disc list-inside space-y-2 mb-4 text-slate-300">
        <li>`req.params`: An object containing properties mapped to the named route "parameters".</li>
        <li>`req.query`: An object containing a property for each query string parameter in the route.</li>
        <li>`req.body`: Contains key-value pairs of data submitted in the request body. Usually requires middleware like `express.json()`.</li>
      </ul>
      <h3 className="text-xl font-semibold text-sky-400 mb-2">Response Object (`res`)</h3>
      <p className="mb-4 text-slate-300">
        The `res` object represents the HTTP response that an Express app sends when it gets an HTTP request.
      </p>
       <ul className="list-disc list-inside space-y-2 text-slate-300">
        <li>`res.send()`: Sends the HTTP response. Can be a string, object, array, or Buffer.</li>
        <li>`res.json()`: Sends a JSON response.</li>
        <li>`res.status()`: Sets the HTTP status for the response.</li>
        <li>`res.render()`: Renders a view template.</li>
      </ul>
      <CodeBlock language="javascript" code={`app.get('/search', (req, res) => {\n  // e.g., /search?q=express\n  const query = req.query.q;\n  if (!query) {\n    return res.status(400).json({ error: 'Missing search query' });\n  }\n  res.send(\`Searching for: \${query}\`);\n});`} />
    </>
);

const staticFilesContent = (
  <>
    <p className="mb-4 text-slate-300">
      To serve static files such as images, CSS files, and JavaScript files, use the `express.static` built-in middleware function in Express.
    </p>
    <p className="mb-4 text-slate-300">
      For example, if you have a directory named `public` with your static assets, you can serve them like this:
    </p>
    <CodeBlock language="javascript" code={`app.use(express.static('public'));`} />
    <p className="my-4 text-slate-300">
      Now, files in the `public` directory can be accessed directly from the root URL. For example, a file at `public/css/style.css` can be accessed at `http://localhost:3000/css/style.css`.
    </p>
  </>
);

const routerContent = (
  <>
    <p className="mb-4 text-slate-300">
      As your application grows, defining all your routes in a single file becomes unmanageable. The `express.Router` class can be used to create modular, mountable route handlers. A router is like a "mini-application," capable only of performing middleware and routing functions.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Creating a Router</h3>
    <p className="mb-4 text-slate-300">
      Let's create a separate router for user-related routes in a file named `routes/users.js`.
    </p>
    <CodeBlock language="javascript" code={`// routes/users.js\nconst express = require('express');\nconst router = express.Router();\n\n// Middleware specific to this router\nrouter.use((req, res, next) => {\n  console.log('Time: ', Date.now());\n  next();\n});\n\n// Define user routes\nrouter.get('/', (req, res) => {\n  res.send('All users');\n});\n\nrouter.get('/:id', (req, res) => {\n  res.send(\`User with ID: \${req.params.id}\`);\n});\n\nmodule.exports = router;`} />
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Using the Router</h3>
    <p className="mb-4 text-slate-300">
      Now, you can use this router in your main application file. This keeps your code organized.
    </p>
    <CodeBlock language="javascript" code={`// index.js\nconst express = require('express');\nconst app = express();\nconst userRoutes = require('./routes/users');\n\n// Mount the router on the /users path\napp.use('/users', userRoutes);\n\napp.listen(3000);`} />
    <p className="mt-4 text-slate-300">
      A request to `/users` will now be handled by the user router and will respond with "All users".
    </p>
  </>
);

const templateEngineContent = (
  <>
    <p className="mb-4 text-slate-300">
      Template engines allow you to use static template files in your application. At runtime, the template engine replaces variables in a template file with actual values, and transforms the template into an HTML file sent to the client. This is useful for rendering dynamic web pages.
    </p>
    <p className="mb-4 text-slate-300">
      A popular template engine is EJS (Embedded JavaScript). First, install it:
    </p>
    <CodeBlock language="bash" code={`npm install ejs`} />
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Configuration</h3>
    <p className="mb-4 text-slate-300">
      Set EJS as your view engine in your main app file. Express will look for templates in a `views` directory by default.
    </p>
    <CodeBlock language="javascript" code={`// Set the directory for template files\napp.set('views', './views');\n\n// Set the template engine to use\napp.set('view engine', 'ejs');`} />
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Creating and Rendering a View</h3>
    <p className="mb-4 text-slate-300">
      Create a file at `views/profile.ejs` with a variable.
    </p>
    <CodeBlock language="html" code={`<!-- views/profile.ejs -->\n<h1>Hello, <%= username %>!</h1>\n<p>Welcome to your profile.</p>`} />
    <p className="my-4 text-slate-300">
      Use `res.render()` to render the view and pass data to it.
    </p>
    <CodeBlock language="javascript" code={`app.get('/profile/:name', (req, res) => {\n  const username = req.params.name;\n  // The second argument is an object with data for the template\n  res.render('profile', { username: username });\n});`} />
  </>
);

const restApiContent = (
  <>
    <p className="mb-4 text-slate-300">
      REST (Representational State Transfer) is an architectural style for designing networked applications. A RESTful API is one that adheres to these principles, making it predictable, scalable, and easy to use.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Key Principles</h3>
    <ul className="list-disc list-inside space-y-2 text-slate-300 mb-4">
      <li><strong className="text-slate-100">Use HTTP Verbs Correctly:</strong> Use verbs to describe the action being performed on a resource (e.g., `GET` to retrieve, `POST` to create, `PUT`/`PATCH` to update, `DELETE` to remove).</li>
      <li><strong className="text-slate-100">Use Nouns for URLs:</strong> URLs should represent resources, not actions (e.g., `/posts`, not `/getPosts`).</li>
      <li><strong className="text-slate-100">Use HTTP Status Codes:</strong> Send appropriate status codes to indicate the outcome of a request (e.g., `200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).</li>
    </ul>
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Example: A Simple Blog API</h3>
    <CodeBlock language="javascript" code={`const express = require('express');\nconst app = express();\napp.use(express.json());\n\nlet posts = [{ id: 1, title: 'First Post' }];\n\n// GET all posts\napp.get('/api/posts', (req, res) => {\n  res.status(200).json(posts);\n});\n\n// POST a new post\napp.post('/api/posts', (req, res) => {\n  const newPost = { id: Date.now(), title: req.body.title };\n  posts.push(newPost);\n  res.status(201).json(newPost);\n});\n\n// DELETE a post\napp.delete('/api/posts/:id', (req, res) => {\n  posts = posts.filter(p => p.id !== parseInt(req.params.id));\n  res.status(204).send(); // No content\n});`} />
  </>
);

const databaseContent = (
  <>
    <p className="mb-4 text-slate-300">
      Express is unopinionated about databases. You can integrate it with any database of your choice. A popular combination for Node.js applications is MongoDB, a NoSQL database, with Mongoose, an Object Data Modeling (ODM) library.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Connecting with Mongoose</h3>
    <p className="mb-4 text-slate-300">First, install Mongoose:</p>
    <CodeBlock language="bash" code={`npm install mongoose`} />
    <p className="my-4 text-slate-300">Next, connect to your MongoDB database. This is typically done once when your application starts.</p>
    <CodeBlock language="javascript" code={`const mongoose = require('mongoose');\n\nasync function connectDb() {\n  try {\n    await mongoose.connect('mongodb://localhost:27017/mydatabase');\n    console.log('MongoDB connected...');\n  } catch (err) {\n    console.error(err.message);\n    process.exit(1);\n  }\n}\n\nconnectDb();`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Creating a Schema and Model</h3>
    <p className="mb-4 text-slate-300">Mongoose works with schemas and models. A schema defines the structure of the documents within a collection, and a model provides an interface to the database for creating, querying, updating, and deleting records.</p>
    <CodeBlock language="javascript" code={`const userSchema = new mongoose.Schema({\n  name: String,\n  email: { type: String, required: true, unique: true },\n  createdAt: { type: Date, default: Date.now }\n});\n\nconst User = mongoose.model('User', userSchema);`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Using the Model in a Route</h3>
    <p className="mb-4 text-slate-300">Once you have a model, you can use it inside your route handlers to interact with the database.</p>
    <CodeBlock language="javascript" code={`app.get('/users', async (req, res) => {\n  try {\n    const users = await User.find();\n    res.json(users);\n  } catch (err) {\n    res.status(500).send('Server Error');\n  }\n});`} />
  </>
);

const asyncExpressContent = (
  <>
    <p className="mb-4 text-slate-300">
      Most real-world applications involve asynchronous operations, like querying a database or calling an external API. Modern JavaScript uses `async/await` to handle these operations cleanly.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Handling Errors in Async Routes</h3>
    <p className="mb-4 text-slate-300">
      In Express 4, if an error is thrown inside an `async` route handler, it will not be caught by Express's error handling middleware by default, and your server will crash. You must catch the error and pass it to the `next()` function.
    </p>
    <CodeBlock language="javascript" code={`app.get('/data', async (req, res, next) => {\n  try {\n    const data = await someAsyncOperation(); // This might throw an error\n    res.json(data);\n  } catch (error) {\n    // Pass the error to the Express error handler\n    next(error);\n  }\n});`} />
    <p className="my-4 text-slate-300">
      Note: The upcoming Express 5 handles this automatically, but for now, `try...catch` is the standard pattern.
    </p>
    
    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Pro Tip: Async Wrapper Middleware</h3>
    <p className="mb-4 text-slate-300">
      To avoid writing `try...catch` in every async route, you can create a simple higher-order function that wraps your route handlers.
    </p>
    <CodeBlock language="javascript" code={`const asyncHandler = fn => (req, res, next) => {\n  Promise.resolve(fn(req, res, next)).catch(next);\n};\n\n// Now you can use it like this:\napp.get('/users', asyncHandler(async (req, res) => {\n  const users = await User.find();\n  res.json(users);\n}));\n\n// If User.find() throws an error, it will be caught and passed to next()`} />
  </>
);

const formDataContent = (
  <>
    <p className="mb-4 text-slate-300">
      Besides JSON, Express can handle other request body formats, such as `application/x-www-form-urlencoded` (standard form submissions) and `multipart/form-data` (used for file uploads).
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">URL-encoded Form Data</h3>
    <p className="mb-4 text-slate-300">
      Use the `express.urlencoded()` middleware to parse incoming requests with URL-encoded payloads.
    </p>
    <CodeBlock language="javascript" code={`// This middleware is required to parse form data\napp.use(express.urlencoded({ extended: true }));\n\napp.post('/login', (req, res) => {\n  const { username, password } = req.body;\n  // ... login logic\n  res.send(\`Welcome, \${username}\`);\n});`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">File Uploads with Multer</h3>
    <p className="mb-4 text-slate-300">
      For handling `multipart/form-data`, which is primarily used for uploading files, the most popular middleware is `multer`.
    </p>
    <CodeBlock language="bash" code={`npm install multer`} />
    <p className="my-4 text-slate-300">
      You can configure `multer` and then use it as middleware on specific routes that need to handle file uploads.
    </p>
    <CodeBlock language="javascript" code={`const multer = require('multer');\nconst upload = multer({ dest: 'uploads/' }); // Configure destination for uploaded files\n\n// The 'avatar' string must match the name attribute of the file input in your HTML form\napp.post('/profile/avatar', upload.single('avatar'), (req, res) => {\n  // req.file contains information about the uploaded file\n  console.log(req.file);\n  res.send('Avatar uploaded successfully!');\n});`} />
  </>
);

const securityContent = (
  <>
    <p className="mb-4 text-slate-300">
      Securing your Express application is critical. Here are some fundamental best practices using common middleware libraries.
    </p>
    <h3 className="text-xl font-semibold text-sky-400 mb-2">Set Secure HTTP Headers with Helmet</h3>
    <p className="mb-4 text-slate-300">
      Helmet helps secure your Express apps by setting various HTTP headers. It's a collection of 15 smaller middleware functions.
    </p>
    <CodeBlock language="bash" code={`npm install helmet`} />
    <CodeBlock language="javascript" code={`const helmet = require('helmet');\napp.use(helmet());`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Enable CORS</h3>
    <p className="mb-4 text-slate-300">
      CORS (Cross-Origin Resource Sharing) is a mechanism that allows resources to be requested from another domain. Use the `cors` middleware to enable it.
    </p>
    <CodeBlock language="bash" code={`npm install cors`} />
    <CodeBlock language="javascript" code={`const cors = require('cors');\napp.use(cors()); // Allows all origins\n\n// For production, you should restrict origins:\n// app.use(cors({ origin: 'https://your-frontend-domain.com' }));`} />

    <h3 className="text-xl font-semibold text-sky-400 mt-6 mb-2">Rate Limiting</h3>
    <p className="mb-4 text-slate-300">
      Protect your application from brute-force attacks by limiting the number of requests a user can make in a given time frame.
    </p>
    <CodeBlock language="bash" code={`npm install express-rate-limit`} />
    <CodeBlock language="javascript" code={`const rateLimit = require('express-rate-limit');\n\nconst limiter = rateLimit({\n  windowMs: 15 * 60 * 1000, // 15 minutes\n  max: 100, // Limit each IP to 100 requests per windowMs\n  standardHeaders: true,\n  legacyHeaders: false,\n});\n\napp.use(limiter);`} />
  </>
);


const errorHandlingContent = (
  <>
    <p className="mb-4 text-slate-300">
      Express comes with a default error handler. However, it's best practice to define your own custom error-handling middleware.
    </p>
    <p className="mb-4 text-slate-300">
      Error-handling middleware functions are defined in the same way as other middleware functions, except they have four arguments instead of three: `(err, req, res, next)`.
    </p>
    <CodeBlock language="javascript" code={`app.get('/error', (req, res, next) => {\n  const err = new Error('Something went wrong!');\n  err.status = 500;\n  next(err);\n});\n\n// Custom error handler - must be defined last\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  res.status(err.status || 500).send(err.message || 'Something broke!');\n});`} />
  </>
);


export const TOPICS: Topic[] = [
  { id: 'introduction', title: 'Introduction to Express.js', content: introContent },
  { id: 'basic-server', title: 'Setting Up a Basic Server', content: serverContent },
  { id: 'routing', title: 'Routing', content: routingContent },
  { id: 'middleware', title: 'Middleware', content: middlewareContent },
  { id: 'req-res', title: 'Request & Response Objects', content: reqResContent },
  { id: 'static-files', title: 'Serving Static Files', content: staticFilesContent },
  { id: 'express-router', title: 'Express Router', content: routerContent },
  { id: 'template-engines', title: 'Template Engines (EJS)', content: templateEngineContent },
  { id: 'rest-api', title: 'RESTful API Design', content: restApiContent },
  { id: 'database', title: 'Connecting to a Database', content: databaseContent },
  { id: 'async', title: 'Asynchronous Express', content: asyncExpressContent },
  { id: 'form-data', title: 'Form Data & File Uploads', content: formDataContent },
  { id: 'security', title: 'Security Best Practices', content: securityContent },
  { id: 'error-handling', title: 'Error Handling', content: errorHandlingContent },
  { id: 'playground', title: 'AI Explainer', content: <InteractivePlayground /> },
];
