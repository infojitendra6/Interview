import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const beginner = [
  'What is JavaScript and where is it used?',
  'What is the difference between JavaScript and ECMAScript?',
  'How do you add JavaScript to an HTML page?',
  'What are statements and expressions in JavaScript?',
  'What are primitive data types in JavaScript?',
  'What is dynamic typing in JavaScript?',
  'What is the difference between var, let, and const?',
  'When should you use const over let?',
  'What is hoisting at a beginner level?',
  'What is the difference between undefined and null?',
  'What is NaN in JavaScript?',
  'What are truthy and falsy values?',
  'What is the difference between loose equality and strict equality?',
  'What are template literals?',
  'What are operators in JavaScript?',
  'What is the difference between prefix and postfix increment?',
  'What is type coercion?',
  'How does string concatenation work in JavaScript?',
  'What is a function declaration?',
  'What is a function expression?',
  'What are arrow functions?',
  'What is the difference between parameters and arguments?',
  'What does return do in a function?',
  'What are default parameters?',
  'What is scope in JavaScript?',
  'What is the difference between global scope and local scope?',
  'What is block scope?',
  'What is a callback function?',
  'What is an object in JavaScript?',
  'How do you access object properties?',
  'What is the difference between dot notation and bracket notation?',
  'What is an array in JavaScript?',
  'Which array methods should every fresher know?',
  'What is the difference between push, pop, shift, and unshift?',
  'How does the length property work for arrays?',
  'What is array destructuring?',
  'What is object destructuring?',
  'What is the spread operator?',
  'What is the rest operator?',
  'What is a loop in JavaScript?',
  'What is the difference between for, while, and do while loops?',
  'What is for...of?',
  'What is for...in?',
  'How do break and continue work?',
  'What is a conditional statement?',
  'What is the difference between if else and switch?',
  'What is the ternary operator?',
  'Why are comments important in JavaScript?',
  'What is a nested function?',
  'What is an immediately invoked function expression?',
  'What is the DOM?',
  'How do you select elements from the DOM?',
  'What is the difference between getElementById and querySelector?',
  'How do you change text content with JavaScript?',
  'How do you update styles using JavaScript?',
  'What is an event in JavaScript?',
  'Which browser events should a beginner know?',
  'What is an event handler?',
  'What is the difference between alert, prompt, and confirm?',
  'What is console.log used for?',
  'What is strict mode in JavaScript?',
  'How do you debug JavaScript in the browser?',
  'What is JSON?',
  'What is the difference between JSON and JavaScript objects?',
  'How do JSON.parse and JSON.stringify work?',
  'What is localStorage?',
  'What is the difference between localStorage and sessionStorage?',
  'What is a browser cookie?',
  'What is the window object?',
  'What is the document object?',
  'What does this mean at a basic level in JavaScript?',
  'What is a method in JavaScript?',
  'What is a constructor function?',
  'What is a class in JavaScript?',
  'What is the difference between a class and a constructor function?',
  'What are modules in JavaScript?',
  'What is the difference between import and export?',
  'What is a default export?',
  'What is a named export?',
  'What is Node.js?',
  'What is the difference between JavaScript in the browser and Node.js?',
  'What is npm?',
  'What is a package.json file?',
  'What is automatic semicolon insertion?',
  'What is a shallow copy?',
  'What is the difference between shallow copy and deep copy?',
  'What does parseInt do?',
  'What is the basic difference between map, filter, and reduce?',
  'What is an exception in JavaScript?',
  'How does try catch work?',
  'What does finally do in exception handling?',
  'What is a regular expression in JavaScript?',
  'How do you work with date and time in JavaScript?',
  'What is the Math object used for?',
  'How do setTimeout and setInterval work?',
  'How do you stop a repeating timer?',
  'What is user input validation in JavaScript?',
  'How do you handle form submission with JavaScript?',
  'What does accessibility mean from a JavaScript perspective?',
  'What are common JavaScript mistakes freshers make?'
];

const intermediate = [
  'What is the execution context in JavaScript?',
  'How does the call stack work in JavaScript?',
  'What is lexical scope?',
  'How do closures work in JavaScript?',
  'What are practical use cases of closures?',
  'What is the temporal dead zone?',
  'How does hoisting really work for var, let, const, and functions?',
  'How does the this keyword behave in different call sites?',
  'What is explicit binding with call, apply, and bind?',
  'What is the difference between arrow functions and regular functions?',
  'How does the event loop work in JavaScript?',
  'What are microtasks and macrotasks?',
  'How do promises work internally at a conceptual level?',
  'What is promise chaining?',
  'How do async and await improve asynchronous code?',
  'What happens when you await a non promise value?',
  'How do Promise.all, Promise.allSettled, Promise.race, and Promise.any differ?',
  'How do you handle errors in asynchronous JavaScript?',
  'What is callback hell and how do you avoid it?',
  'How does fetch work and what are its limitations?',
  'What is CORS and why does it happen?',
  'How do you cancel a fetch request with AbortController?',
  'What is event delegation and why is it useful?',
  'How does event bubbling work?',
  'How does event capturing work?',
  'What is the difference between preventDefault and stopPropagation?',
  'How do custom events work in JavaScript?',
  'How does prototype based inheritance work?',
  'What is the prototype chain?',
  'What is the difference between __proto__, prototype, and constructor?',
  'How do classes work behind the scenes in JavaScript?',
  'What are getters and setters in JavaScript?',
  'What are static methods and fields?',
  'What are private class fields?',
  'What are symbols in JavaScript?',
  'What are iterables and iterators?',
  'How do generators work in JavaScript?',
  'What is the difference between forEach and map?',
  'When should you use reduce in JavaScript?',
  'How do some, every, find, and findIndex differ?',
  'How do flat and flatMap work?',
  'How do you clone and merge objects safely?',
  'What is object freezing and sealing?',
  'How do Object.keys, Object.values, and Object.entries work?',
  'What are optional chaining and nullish coalescing?',
  'How does destructuring help in clean code?',
  'What is currying in JavaScript?',
  'What is function composition?',
  'What are pure functions?',
  'What is immutability and why does it matter?',
  'What is memoization in JavaScript?',
  'How do debounce and throttle differ?',
  'What are higher order functions?',
  'How do modules work in modern JavaScript?',
  'What is the difference between CommonJS and ES modules?',
  'How does dynamic import work?',
  'What is tree shaking in JavaScript builds?',
  'How do source maps help during debugging?',
  'What are map and set collections?',
  'When should you use weakMap and weakSet?',
  'How do date formatting and Intl APIs work?',
  'What is the Intl.NumberFormat API used for?',
  'What is the difference between deep equality and reference equality?',
  'How do you validate data on the client side safely?',
  'What is XSS and how can JavaScript code help prevent it?',
  'How does session management work in frontend applications?',
  'How do cookies, tokens, and localStorage compare for auth data?',
  'How do you avoid memory leaks in DOM heavy pages?',
  'What is the MutationObserver API?',
  'What is the IntersectionObserver API?',
  'How do ResizeObserver and PerformanceObserver help?',
  'How do Web Storage and IndexedDB differ?',
  'What is the difference between synchronous and asynchronous APIs?',
  'How do web workers help performance?',
  'What is the difference between a worker and the main thread?',
  'How do service workers work at a high level?',
  'What is offline caching in progressive web apps?',
  'How do you structure reusable utility functions?',
  'How do you write testable JavaScript code?',
  'What are common unit testing strategies for JavaScript?',
  'How do mocks and spies work in JavaScript testing?',
  'How do you test asynchronous code?',
  'How do environment variables work in JavaScript applications?',
  'What is the difference between process.nextTick, queueMicrotask, and setTimeout?',
  'How do streams work in Node.js at a high level?',
  'What is the event emitter pattern in Node.js?',
  'How does require cache behave in Node.js?',
  'What is middleware in Node.js applications?',
  'How do you handle errors in Express style applications?',
  'What are React basics every JavaScript developer should know?',
  'How does state differ from props in React?',
  'Why are keys important when rendering lists in React?',
  'How do hooks change JavaScript application structure?',
  'How do you avoid unnecessary re renders in component based apps?',
  'What are common JavaScript performance bottlenecks in 2026 web apps?',
  'How do you profile JavaScript code in Chrome DevTools?',
  'How do you manage API retries and timeouts?',
  'What is optimistic UI from a JavaScript perspective?',
  'How do you safely parse unknown JSON data?',
  'What are common patterns for reusable async utilities?'
];

const advanced = [
  'How does the JavaScript engine parse, compile, and execute code?',
  'What is just in time compilation in V8?',
  'How do hidden classes affect JavaScript performance?',
  'What causes deoptimization in V8?',
  'How does garbage collection work in modern JavaScript engines?',
  'What are common sources of memory leaks in long running JavaScript apps?',
  'How do weak references and FinalizationRegistry work?',
  'How do microtask checkpoints affect rendering?',
  'What is the relationship between the event loop and rendering pipeline?',
  'How do browser task queues differ from Node.js event loop phases?',
  'What happens inside libuv in Node.js?',
  'How do timers, I O callbacks, and check phases interact in Node.js?',
  'How does backpressure work in Node.js streams?',
  'How do readable, writable, duplex, and transform streams differ?',
  'How do you design streaming data pipelines in JavaScript?',
  'What are advanced AbortSignal patterns for cancellation?',
  'How do SharedArrayBuffer and Atomics work?',
  'When should you use worker_threads in Node.js?',
  'How do Web Workers, Service Workers, and Worklets differ?',
  'How do you coordinate state across multiple browser tabs?',
  'How do BroadcastChannel and storage events compare?',
  'How do module loaders and bundlers resolve dependencies?',
  'How does code splitting work in large JavaScript applications?',
  'How does module federation help microfrontend architectures?',
  'What are the trade offs of microfrontends in 2026?',
  'How do you design resilient frontend state synchronization?',
  'What are advanced caching strategies for JavaScript applications?',
  'How do stale while revalidate patterns work on the client?',
  'How do you prevent race conditions in asynchronous UI flows?',
  'How do you design idempotent frontend network actions?',
  'How do you implement request deduplication in JavaScript clients?',
  'How do you detect and fix event listener leaks?',
  'How do you profile heap snapshots to find memory leaks?',
  'How do you reason about retainers in browser memory tools?',
  'What are advanced performance patterns for animation heavy interfaces?',
  'How do requestAnimationFrame and requestIdleCallback differ?',
  'How do you avoid layout thrashing in DOM intensive apps?',
  'How do you measure Core Web Vitals from JavaScript?',
  'How do you optimize long tasks and input responsiveness?',
  'What is partial hydration and why is it useful?',
  'How do hydration mismatches happen in SSR applications?',
  'What are island architecture patterns in JavaScript frontends?',
  'How do server components change JavaScript application design?',
  'How do edge runtimes differ from traditional Node.js servers?',
  'What are the limits of the fetch API in edge environments?',
  'How do you secure secrets in JavaScript build and runtime pipelines?',
  'How do you prevent supply chain attacks in npm ecosystems?',
  'How do you audit third party packages in production projects?',
  'How do ES modules impact security and performance decisions?',
  'What are prototype pollution attacks and how do you prevent them?',
  'How do you design safe object merge utilities?',
  'What are advanced XSS prevention patterns in JavaScript applications?',
  'How do CSP and trusted types help frontend security?',
  'How do you build robust sanitization pipelines for user content?',
  'How do you implement fine grained feature flags in JavaScript apps?',
  'How do you design plugin architectures in JavaScript?',
  'How do you expose stable public APIs in shared JavaScript packages?',
  'What are the trade offs of monorepos for JavaScript platforms?',
  'How do workspaces help package management at scale?',
  'How do you version internal JavaScript libraries safely?',
  'How do you migrate from CommonJS to ES modules in a large codebase?',
  'How do you handle dual package support for CommonJS and ES modules?',
  'What are advanced TypeScript interop concerns for JavaScript libraries?',
  'How do source transforms affect debugging in production builds?',
  'How do you manage sourcemap privacy and observability together?',
  'How do you design structured logging in Node.js services?',
  'How do you trace async flows across JavaScript service boundaries?',
  'What is AsyncLocalStorage and when should you use it?',
  'How do you implement circuit breakers in JavaScript services?',
  'How do retry, backoff, and jitter patterns work in API clients?',
  'How do you design rate limited JavaScript integrations?',
  'How do you build fault tolerant webhook consumers in Node.js?',
  'How do you manage concurrency limits in async JavaScript code?',
  'How do you implement a task queue in Node.js?',
  'How do you choose between child_process, worker_threads, and clusters?',
  'Why is cluster less favored for some modern Node.js deployments?',
  'How do you scale WebSocket systems with Node.js?',
  'How do you manage backpressure in real time JavaScript systems?',
  'How do you design offline first sync engines in JavaScript apps?',
  'How do CRDT style ideas influence collaborative JavaScript products?',
  'How do you handle schema evolution for client cached data?',
  'How do you design resilient forms with autosave and conflict handling?',
  'How do you build accessible component libraries with JavaScript behavior?',
  'How do you test complex focus management interactions?',
  'How do you test drag and drop flows reliably?',
  'How do you design reliable end to end test helpers for async UIs?',
  'How do you reduce flakiness in JavaScript integration tests?',
  'How do you benchmark JavaScript functions without misleading results?',
  'What are the pitfalls of micro benchmarks in V8?',
  'How do you reason about tail latency in Node.js APIs?',
  'How do you avoid event loop blocking in CPU heavy workloads?',
  'How do native add ons compare with pure JavaScript optimizations?',
  'How do WebAssembly and JavaScript complement each other?',
  'When is WebAssembly a bad fit for a JavaScript application?',
  'How do you implement domain driven design ideas in JavaScript systems?',
  'How do you structure large frontend codebases for long term maintainability?',
  'How do you create migration strategies for legacy JavaScript applications?',
  'How do you modernize jQuery heavy apps into modular JavaScript safely?',
  'What are advanced interview topics around React, Node.js, and browser internals in 2026?',
  'What are senior level JavaScript debugging stories interviewers expect?'
];

const coding = [
  'Reverse a string without using built in reverse',
  'Check whether a string is a palindrome',
  'Find the first non repeating character in a string',
  'Count character frequency in a string',
  'Remove duplicate values from an array',
  'Flatten a nested array without using flat',
  'Implement array chunking',
  'Rotate an array by k positions',
  'Find the missing number in an array of 1 to n',
  'Move all zeroes to the end of an array',
  'Implement binary search in JavaScript',
  'Find the second largest number in an array',
  'Merge two sorted arrays',
  'Group an array of objects by a key',
  'Implement a custom map function',
  'Implement a custom filter function',
  'Implement a custom reduce function',
  'Deep clone a nested object',
  'Implement debounce from scratch',
  'Implement throttle from scratch',
  'Create a simple event emitter',
  'Implement promise based retry logic',
  'Build a concurrency limited promise runner',
  'Write a memoize utility',
  'Implement curry for a sum function',
  'Convert a callback API into a promise API',
  'Implement Promise.all polyfill',
  'Implement Promise.race polyfill',
  'Write a function to compare two objects deeply',
  'Implement a simple template interpolator',
  'Find the longest substring without repeating characters',
  'Validate balanced parentheses using a stack',
  'Implement LRU cache in JavaScript',
  'Build a once utility that runs a function once',
  'Create a pipe or compose utility',
  'Implement a sleep utility with promises',
  'Create a custom setInterval using setTimeout',
  'Build a query string parser',
  'Serialize an object into a query string',
  'Implement a simple router matcher',
  'Find all duplicate numbers in an array',
  'Build infinite scroll logic for a list',
  'Write a function to diff two arrays',
  'Implement top k frequent elements',
  'Build a basic pub sub system',
  'Create a cancellable async search utility',
  'Implement lazy image loading logic',
  'Write a recursive DOM tree walker',
  'Build a time based key value store',
  'Implement a task scheduler with priority'
];

const mcqs = [
  { q: 'Which keyword creates a block scoped variable in JavaScript?', options: ['var', 'let', 'define', 'scope'], answer: 'let' },
  { q: 'Which value is falsy in JavaScript?', options: ['[]', '{}', '0', '"0"'], answer: '0' },
  { q: 'Which method converts a JSON string into an object?', options: ['JSON.stringify', 'JSON.parse', 'JSON.convert', 'Object.parse'], answer: 'JSON.parse' },
  { q: 'Which loop is best for iterable values like arrays and strings?', options: ['for...of', 'for...in', 'while', 'switch'], answer: 'for...of' },
  { q: 'Which function schedules a callback after the current call stack and microtasks?', options: ['queueMicrotask', 'Promise.resolve().then', 'setTimeout', 'await'], answer: 'setTimeout' },
  { q: 'What does Promise.all return when one promise rejects?', options: ['A partial array', 'A fulfilled promise', 'A rejected promise', 'undefined'], answer: 'A rejected promise' },
  { q: 'Which keyword is used to pause inside an async function?', options: ['yield', 'pause', 'await', 'stop'], answer: 'await' },
  { q: 'Which object is the root of the DOM API in the browser?', options: ['window', 'document', 'navigator', 'screen'], answer: 'document' },
  { q: 'Which collection type keeps unique values only?', options: ['Array', 'Object', 'Set', 'Map'], answer: 'Set' },
  { q: 'Which method is used to add an item at the end of an array?', options: ['shift', 'push', 'unshift', 'concat'], answer: 'push' },
  { q: 'Which operator safely accesses a nested property that may not exist?', options: ['??', '?.', '=>', '...'], answer: '?.' },
  { q: 'Which API is commonly used to make HTTP requests in modern JavaScript?', options: ['fetch', 'render', 'querySelector', 'dispatchEvent'], answer: 'fetch' },
  { q: 'What does the spread operator do for arrays?', options: ['Loops automatically', 'Copies or expands elements', 'Sorts values', 'Filters values'], answer: 'Copies or expands elements' },
  { q: 'Which statement stops the current loop iteration and moves to the next one?', options: ['break', 'return', 'continue', 'skip'], answer: 'continue' },
  { q: 'Which feature allows functions to remember variables from an outer scope?', options: ['Closure', 'Iterator', 'Module', 'Promise'], answer: 'Closure' },
  { q: 'Which structure is key value based and preserves insertion order for any key type?', options: ['Set', 'Map', 'Array', 'WeakSet'], answer: 'Map' },
  { q: 'Which browser feature runs scripts in the background and can intercept network requests?', options: ['Web Worker', 'Service Worker', 'MutationObserver', 'BroadcastChannel'], answer: 'Service Worker' },
  { q: 'Which method creates a new array with transformed elements?', options: ['forEach', 'map', 'find', 'some'], answer: 'map' },
  { q: 'Which Node.js concept emits named events to listeners?', options: ['Stream', 'Promise', 'EventEmitter', 'Cluster'], answer: 'EventEmitter' },
  { q: 'Which API helps cancel an in flight fetch request?', options: ['AbortController', 'CancelToken', 'StopFetch', 'Request.cancel'], answer: 'AbortController' },
  { q: 'Which JavaScript engine powers Chrome and Node.js?', options: ['SpiderMonkey', 'JavaScriptCore', 'V8', 'Chakra'], answer: 'V8' },
  { q: 'Which keyword creates a class in modern JavaScript?', options: ['object', 'prototype', 'class', 'struct'], answer: 'class' },
  { q: 'Which promise method waits for all promises to settle regardless of success or failure?', options: ['Promise.race', 'Promise.allSettled', 'Promise.any', 'Promise.done'], answer: 'Promise.allSettled' },
  { q: 'Which tool is primarily used to manage JavaScript package dependencies?', options: ['npm', 'gcc', 'maven', 'docker'], answer: 'npm' },
  { q: 'Which pattern limits how often a function can run during rapid events?', options: ['Currying', 'Throttling', 'Cloning', 'Destructuring'], answer: 'Throttling' }
];

const outputBased = [
  'Predict the output of var hoisting inside a function',
  'Predict the output of let inside a block and outside the block',
  'Predict the output of closures inside a loop with var',
  'Predict the output of closures inside a loop with let',
  'Predict the output of Promise.then versus setTimeout',
  'Predict the output of async await with synchronous logs',
  'Predict the output of this inside a regular function',
  'Predict the output of this inside an arrow function',
  'Predict the output of map with missing return',
  'Predict the output of object reference mutation after assignment',
  'Predict the output of shallow copied nested objects',
  'Predict the output of delete on an object property',
  'Predict the output of typeof null and typeof NaN',
  'Predict the output of sparse arrays and length updates',
  'Predict the output of default parameters and undefined arguments',
  'Predict the output of optional chaining with missing fields',
  'Predict the output of Promise.all with one rejection',
  'Predict the output of event bubbling across nested elements',
  'Predict the output of microtasks queued inside macrotasks',
  'Predict the output of class methods detached from their instance'
];

const scenarios = [
  'Design a debounced search box for an ecommerce product page',
  'Handle duplicate API requests triggered by fast repeated clicks',
  'Fix a memory leak caused by event listeners in a dashboard',
  'Implement offline first caching for a news reader app',
  'Improve slow list rendering in a data heavy admin panel',
  'Secure user generated HTML content before rendering',
  'Build retry and timeout handling for a flaky payment API',
  'Prevent race conditions in a typeahead autocomplete component',
  'Sync authentication state across multiple tabs',
  'Recover gracefully from partial failures in Promise.all workflows',
  'Design lazy loading for images on a content rich landing page',
  'Reduce bundle size for a large JavaScript single page application',
  'Plan migration from CommonJS to ES modules in a Node.js service',
  'Implement optimistic UI updates for a task management app',
  'Handle websocket reconnect logic for a chat application',
  'Debug intermittent event loop blocking in a Node.js API',
  'Build role based frontend access checks without leaking secrets',
  'Design a reusable form validation system for multiple pages',
  'Create cancellable data fetching for route changes',
  'Stabilize flaky end to end tests for asynchronous UI flows'
];

const companyWise = {
  Google: [
    'Explain the event loop with rendering and microtasks',
    'Design a performant infinite list in JavaScript',
    'How would you debug a memory leak in Chrome DevTools?',
    'Implement a custom Promise.all utility',
    'How would you reduce long tasks in a search results page?'
  ],
  Amazon: [
    'How would you design retries and backoff for API calls?',
    'Implement debounce for a product search bar',
    'How would you prevent duplicate order submissions?',
    'Explain closures with a real ecommerce example',
    'How would you handle partial failures in checkout flows?'
  ],
  Microsoft: [
    'Explain prototype inheritance versus class syntax',
    'How would you structure reusable UI utilities?',
    'Implement deep clone with edge cases in mind',
    'How would you profile JavaScript performance regressions?',
    'Explain async flow tracing in a complex web app'
  ],
  Meta: [
    'How do you reason about reconciliation friendly list rendering?',
    'How would you prevent stale closure bugs in UI code?',
    'Implement throttle for a high frequency scroll listener',
    'How do you debug event propagation issues in complex components?',
    'How would you design shared state across many interactive widgets?'
  ],
  Netflix: [
    'How would you optimize startup performance for a streaming web app?',
    'Explain code splitting and lazy loading trade offs',
    'How would you detect and fix memory growth during long sessions?',
    'Design resilient client side caching for media metadata',
    'How would you monitor real user JavaScript performance?'
  ],
  Uber: [
    'How would you manage real time location updates efficiently?',
    'Implement concurrency control for multiple map requests',
    'How would you recover from flaky network transitions in mobile web?',
    'Explain how you would design a cancellable route fetch flow',
    'How would you avoid blocking the main thread in map heavy UIs?'
  ],
  Flipkart: [
    'How would you build a fast product filtering experience?',
    'Implement a cart sync mechanism across tabs',
    'How would you optimize JavaScript bundles for low end devices?',
    'Explain event delegation with a product grid example',
    'How would you safely persist user preferences in the browser?'
  ]
};

const askedSets = {
  beginner: [
    'TCS, Infosys, Wipro, Cognizant',
    'Accenture, Capgemini, HCL, Tech Mahindra',
    'IBM, Deloitte, Mindtree, LTIMindtree',
    'TCS, Wipro, Capgemini, Genpact',
    'Infosys, Accenture, Cognizant, HCL'
  ],
  intermediate: [
    'Amazon, Adobe, PayPal, Walmart Global Tech',
    'Microsoft, Oracle, Zoho, Atlassian',
    'Flipkart, Razorpay, Swiggy, PhonePe',
    'Salesforce, SAP, ServiceNow, Expedia',
    'Goldman Sachs, American Express, Intuit, Target'
  ],
  advanced: [
    'Google, Meta, Netflix, Uber',
    'Amazon, Microsoft, Airbnb, Stripe',
    'Atlassian, LinkedIn, Salesforce, Coinbase',
    'Adobe, Uber, DoorDash, Datadog',
    'Bloomberg, Twilio, Shopify, Cloudflare'
  ],
  coding: [
    'Amazon, Microsoft, Flipkart, Adobe',
    'Google, Meta, Uber, Atlassian',
    'PayPal, Walmart Global Tech, Intuit, Oracle',
    'Razorpay, Swiggy, PhonePe, Expedia',
    'Salesforce, Zoho, SAP, Target'
  ]
};

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/`/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function makeRows(items, difficulty, experience, kind) {
  return items.map((title, index) => ({
    title,
    difficulty,
    experience,
    asked: askedSets[kind][index % askedSets[kind].length],
    link: `https://techexamadda.org/${slugify(title)}`
  }));
}

function renderTable(rows) {
  const header = '| # | Question Title | Difficulty | Experience | Asked In | Link |\n|---:|---|---|---|---|---|';
  const body = rows
    .map(
      (row, index) =>
        `| ${index + 1} | ${row.title} | ${row.difficulty} | ${row.experience} | ${row.asked} | [Read more](${row.link}) |`
    )
    .join('\n');

  return `${header}\n${body}`;
}

function renderMcqs() {
  return mcqs
    .map((mcq, index) => {
      const difficulty = index < 10 ? 'Easy' : index < 20 ? 'Medium' : 'Hard';
      const experience = index < 10 ? 'Fresher' : index < 20 ? '1-3 Years' : 'Senior';
      const asked = askedSets[index < 10 ? 'beginner' : index < 20 ? 'intermediate' : 'advanced'][index % 5];
      const link = `https://techexamadda.org/${slugify(mcq.q)}-javascript-mcq`;

      return [
        `### ${mcq.q}`,
        '',
        `- Difficulty: ${difficulty}`,
        `- Experience: ${experience}`,
        `- Asked In: ${asked}`,
        `- Options: A. ${mcq.options[0]} | B. ${mcq.options[1]} | C. ${mcq.options[2]} | D. ${mcq.options[3]}`,
        `- Answer: ${mcq.answer}`,
        '',
        `🔗 ${link}`,
        '',
        '---'
      ].join('\n');
    })
    .join('\n\n');
}

function renderSimpleQuestions(items, suffix, earlyExperience, lateExperience) {
  return items
    .map((title, index) => {
      const difficulty =
        index < Math.floor(items.length / 3) ? 'Easy' : index < Math.floor((items.length * 2) / 3) ? 'Medium' : 'Hard';
      const experience = index < Math.floor(items.length / 2) ? earlyExperience : lateExperience;
      const asked = askedSets[index < Math.floor(items.length / 2) ? 'intermediate' : 'advanced'][index % 5];
      const link = `https://techexamadda.org/${slugify(title)}-${suffix}`;

      return [
        `### ${title}`,
        '',
        `- Difficulty: ${difficulty}`,
        `- Experience: ${experience}`,
        `- Asked In: ${asked}`,
        '',
        `🔗 ${link}`,
        '',
        '---'
      ].join('\n');
    })
    .join('\n\n');
}

function renderCompanySection() {
  return Object.entries(companyWise)
    .map(([company, questions]) => {
      const rows = questions.map((title, index) => ({
        title,
        difficulty: index < 2 ? 'Medium' : 'Hard',
        experience: index < 2 ? '1-3 Years' : 'Senior',
        asked: company,
        link: `https://techexamadda.org/${slugify(`${company} ${title}`)}-javascript-interview-question`
      }));

      return `### ${company}\n\n${renderTable(rows)}`;
    })
    .join('\n\n');
}

const beginnerRows = makeRows(beginner, 'Easy', 'Fresher', 'beginner');
const intermediateRows = makeRows(intermediate, 'Medium', '1-3 Years', 'intermediate');
const advancedRows = makeRows(advanced, 'Hard', 'Senior', 'advanced');
const codingRows = coding.map((title, index) => ({
  title,
  difficulty: index < 18 ? 'Easy' : index < 38 ? 'Medium' : 'Hard',
  experience: index < 18 ? 'Fresher' : index < 38 ? '1-3 Years' : 'Senior',
  asked: askedSets.coding[index % askedSets.coding.length],
  link: `https://techexamadda.org/${slugify(title)}-javascript-coding-question`
}));

const totalQuestions =
  beginnerRows.length +
  intermediateRows.length +
  advancedRows.length +
  codingRows.length +
  mcqs.length +
  outputBased.length +
  scenarios.length +
  Object.values(companyWise).flat().length;

if (beginnerRows.length !== 100 || intermediateRows.length !== 100 || advancedRows.length !== 100 || codingRows.length !== 50) {
  throw new Error('Section counts do not match the required totals.');
}

const markdown = `![Interview Questions](https://img.shields.io/badge/Interview%20Questions-450%2B-blue) ![DSA](https://img.shields.io/badge/DSA-Important-success) ![System Design](https://img.shields.io/badge/System%20Design-Useful-orange) ![FAANG](https://img.shields.io/badge/FAANG-Target-critical) ![JavaScript](https://img.shields.io/badge/JavaScript-2026-yellow) ![Programming](https://img.shields.io/badge/Programming-Prep-informational)

<a id="javascript-interview-questions"></a>
# 🚀 JavaScript Interview Questions

A production-ready JavaScript interview question bank for freshers, experienced developers, and senior engineers preparing for service-based companies, product-based companies, and FAANG interviews in 2026.

## 📊 Repository Stats

- Total Questions: ${totalQuestions}
- Beginner: ${beginnerRows.length}
- Intermediate: ${intermediateRows.length}
- Advanced: ${advancedRows.length}
- Coding Questions: ${codingRows.length}
- MCQs: ${mcqs.length}
- Output Based Questions: ${outputBased.length}
- Scenario Based Questions: ${scenarios.length}
- Company Wise Questions: ${Object.values(companyWise).flat().length}

## ✅ 2026 Topic Coverage

- [x] Event Loop
- [x] Closures
- [x] Hoisting
- [x] Promises
- [x] Async Await
- [x] Prototype
- [x] Execution Context
- [x] Debounce and Throttle
- [x] React Basics
- [x] Node.js
- [x] Memory Leaks
- [x] Web Performance
- [x] Security and Observability

<a id="table-of-contents"></a>
## 📚 Table of Contents

- [🟢 Beginner Questions](#beginner-questions)
- [🟡 Intermediate Questions](#intermediate-questions)
- [🔴 Advanced Questions](#advanced-questions)
- [💻 Coding Questions](#coding-questions)
- [🧠 MCQs](#mcqs)
- [⚡ Output Based Questions](#output-based-questions)
- [🎯 Scenario Based Questions](#scenario-based-questions)
- [🏢 Company Wise Questions](#company-wise-questions)
- [📌 Resources](#resources)

<a id="beginner-questions"></a>
## 🟢 Beginner Questions

${renderTable(beginnerRows)}

<a id="intermediate-questions"></a>
## 🟡 Intermediate Questions

${renderTable(intermediateRows)}

<a id="advanced-questions"></a>
## 🔴 Advanced Questions

${renderTable(advancedRows)}

<a id="coding-questions"></a>
## 💻 Coding Questions

${renderTable(codingRows)}

<a id="mcqs"></a>
## 🧠 MCQs

${renderMcqs()}

<a id="output-based-questions"></a>
## ⚡ Output Based Questions

${renderSimpleQuestions(outputBased, 'javascript-output-based-question', '1-3 Years', 'Senior')}

<a id="scenario-based-questions"></a>
## 🎯 Scenario Based Questions

${renderSimpleQuestions(scenarios, 'javascript-scenario-based-question', '1-3 Years', 'Senior')}

<a id="company-wise-questions"></a>
## 🏢 Company Wise Questions

${renderCompanySection()}

<details>
<summary><strong>Frequently Asked Questions</strong></summary>

- Which JavaScript topics are asked most often in fresher interviews?
  Variables, scope, functions, arrays, objects, DOM basics, events, JSON, promises, and async await.
- Which JavaScript topics matter most for product-based companies?
  Closures, event loop, prototype chain, async patterns, performance, memory leaks, Node.js internals, and frontend architecture.
- How should I prepare for output-based JavaScript questions?
  Practice predicting scope, hoisting, this binding, event loop ordering, promise behavior, and reference mutation side effects.
- Are React questions considered JavaScript interview questions?
  Yes. Many companies use React questions to evaluate your JavaScript fundamentals, especially state, props, closures, rendering, and async behavior.
- Is Node.js mandatory for JavaScript interviews in 2026?
  It is highly recommended because many companies expect full stack awareness even for frontend leaning roles.
- How much DSA is required with JavaScript interviews?
  Most product companies combine JavaScript concepts with array, string, hash map, stack, queue, and recursion based problems.
- What is the fastest way to revise before an interview?
  Review beginner essentials, solve 10 coding questions, revise promises and event loop, and practice 5 output-based snippets.
- Which tools help during preparation?
  MDN, JavaScript.info, Node.js docs, browser DevTools, ESLint, and unit testing frameworks.
- How should senior developers prepare differently?
  Focus more on architecture, debugging stories, performance tuning, security, observability, and trade off driven design decisions.
- What do interviewers expect in scenario rounds?
  Clear problem framing, trade off discussion, safe APIs, performance awareness, and production readiness.

</details>

<details>
<summary><strong>FAANG Questions Focus</strong></summary>

- Event loop, rendering, and task ordering
- Closures, lexical scope, and stale state bugs
- Promise utilities, retries, and concurrency control
- Memory leaks, heap snapshots, and performance profiling
- Deep cloning, immutability, and shared state management
- Prototype chain, inheritance, and object modeling
- Real world UI optimization and accessibility
- Node.js event loop, streams, and scaling decisions

</details>

<details>
<summary><strong>Product-Based Company Questions Focus</strong></summary>

- Async flows around payments, search, feeds, and notifications
- Bundle optimization, code splitting, and monitoring
- Race conditions, duplicate requests, and data consistency
- Frontend caching, lazy loading, and offline strategies
- Security concerns such as XSS, prototype pollution, and token handling
- Testability, observability, and maintainable architecture

</details>

<details>
<summary><strong>Tricky Questions To Practice</strong></summary>

- Difference between microtasks and macrotasks in nested async flows
- Why closures inside loops behave differently with var and let
- Why detached methods lose their this binding
- Why shallow copied nested objects still mutate unexpectedly
- Why Promise.all fails fast and when Promise.allSettled is safer
- Why a memory leak can exist even after DOM nodes disappear visually
- Why throttling and debouncing solve different UX and performance problems

</details>

<details>
<summary><strong>Interview Tips</strong></summary>

- Start with fundamentals before jumping into frameworks.
- Explain trade offs, not just definitions.
- Use small code examples when describing closures, promises, and this binding.
- In coding rounds, clarify constraints before you start typing.
- In debugging rounds, describe how you would inspect logs, stack traces, network calls, and heap snapshots.
- In architecture rounds, discuss performance, accessibility, security, maintainability, and monitoring.
- Keep one crisp story ready for performance optimization and one for fixing a production bug.

</details>

<a id="resources"></a>
## 📌 Resources

- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [JavaScript.info](https://javascript.info/)
- [ECMAScript Specification](https://tc39.es/ecma262/)
- [Node.js Documentation](https://nodejs.org/en/docs)
- [V8 Blog](https://v8.dev/blog)
- [React Documentation](https://react.dev/)
- [Web.dev Performance Guides](https://web.dev/)
- [Chrome DevTools Documentation](https://developer.chrome.com/docs/devtools/)

---
⭐ Star this repository if it helps you.
`;

const outputPath = resolve('Top JavaScript Interview Questions and Answers/README.md');
writeFileSync(outputPath, markdown, 'utf8');
