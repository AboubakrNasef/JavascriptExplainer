export const examples = {
  'Primitives': {
    intro: {
      title: 'Primitives - Intro (Basic Types)',
      code: `// Strings
const greeting = "Hello";
console.log(greeting);
console.log(typeof greeting); // "string"

// Numbers
const age = 25;
const price = 19.99;
console.log(age, price);
console.log(typeof age); // "number"

// Booleans
const isActive = true;
const isEmpty = false;
console.log(isActive, isEmpty);
console.log(typeof isActive); // "boolean"`
    },
    advanced: {
      title: 'Primitives - Advanced (All Types)',
      code: `// All primitive types
const str = "JavaScript";
const num = 42;
const decimal = 3.14;
const bool = true;
let nothing = null;
let unknown;
const sym = Symbol('unique');
const bigInt = 123456789012345678901234567890n;

console.log('String:', typeof str);
console.log('Number:', typeof num);
console.log('Boolean:', typeof bool);
console.log('null:', typeof nothing);
console.log('undefined:', typeof unknown);
console.log('Symbol:', typeof sym);
console.log('BigInt:', typeof bigInt);

// Type coercion
console.log('Coercion:', "5" + 3); // "53"
console.log('Coercion:', "5" - 3); // 2`
    }
  },

  'Objects': {
    intro: {
      title: 'Objects - Intro (Basic Objects)',
      code: `// Simple object
const person = {
    name: 'Alice',
    age: 30
};
console.log(person.name); // "Alice"

// Array
const colors = ['red', 'green', 'blue'];
console.log(colors[0]); // "red"
console.log(colors.length); // 3

// Function
function add(a, b) {
    return a + b;
}
console.log(add(5, 3)); // 8`
    },
    advanced: {
      title: 'Objects - Advanced (Methods & Types)',
      code: `// Object with methods
const car = {
    brand: 'Toyota',
    year: 2023,
    start() {
        return this.brand + ' started!';
    }
};
console.log(car.start());

// Nested objects
const user = {
    name: 'John',
    address: {
        city: 'NYC',
        zip: '10001'
    }
};
console.log(user.address.city);

// Object methods
const obj = { a: 1, b: 2 };
console.log(Object.keys(obj)); // ['a', 'b']
console.log(Object.values(obj)); // [1, 2]`
    }
  },

  'var, let, const': {
    intro: {
      title: 'Variables - Intro (Declarations)',
      code: `// var - old way
var x = 10;
x = 20; // Can be reassigned
console.log('var x:', x);

// let - modern way
let y = 10;
y = 20; // Can be reassigned
console.log('let y:', y);

// const - constant
const z = 10;
// z = 20; // Error! Cannot reassign
console.log('const z:', z);

// Best practice: use const by default
const name = 'Alice';
let count = 0;
count = 1;
console.log(name, count);`
    },
    advanced: {
      title: 'Variables - Advanced (Scope & Hoisting)',
      code: `// Block scope
{
    let a = 1;
    const b = 2;
    var c = 3;
}
// a, b are not accessible here
console.log('var c (function scope):', c);

// Hoisting
console.log('Hoisted var:', typeof hoistedVar);
var hoistedVar = 'value';

// let/const have Temporal Dead Zone
try {
    console.log(hoistedLet);
    let hoistedLet = 'value';
} catch(e) {
    console.log('TDZ Error caught');
}

// Object const can be modified
const obj = { name: 'John' };
obj.name = 'Jane'; // OK - modifying property
console.log(obj.name);`
    }
  },

  'Scope & Closure': {
    intro: {
      title: 'Scope & Closure - Intro (Scope Basics)',
      code: `// Global scope
const global = 'I am global';

function myFunction() {
    // Function scope
    const local = 'I am local';
    console.log(global); // Can access global
    console.log(local); // Can access local
}

myFunction();
// console.log(local); // Error!

// Block scope
if (true) {
    const blockVar = 'Block scoped';
    console.log(blockVar);
}
// console.log(blockVar); // Error!`
    },
    advanced: {
      title: 'Scope & Closure - Advanced (Closures)',
      code: `// Closure example
function createCounter() {
    let count = 0; // Private variable

    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// Closure in loop
function createFunctions() {
    const functions = [];
    for (let i = 0; i < 3; i++) {
        functions.push(() => {
            return i; // let creates new binding each iteration
        });
    }
    return functions;
}

const funcs = createFunctions();
console.log(funcs[0]()); // 0
console.log(funcs[1]()); // 1
console.log(funcs[2]()); // 2`
    }
  },

  'Operators': {
    intro: {
      title: 'Operators - Intro (Basic Operations)',
      code: `// Arithmetic
console.log('Addition:', 5 + 3);
console.log('Subtraction:', 5 - 3);
console.log('Multiplication:', 5 * 3);
console.log('Division:', 15 / 3);

// Comparison
console.log('Equal:', 5 == '5');
console.log('Strict equal:', 5 === '5');
console.log('Greater than:', 5 > 3);

// Logical
console.log('AND:', true && false);
console.log('OR:', true || false);
console.log('NOT:', !true);`
    },
    advanced: {
      title: 'Operators - Advanced (All Operators)',
      code: `// Exponentiation
console.log('Power:', 2 ** 3); // 8

// Modulo (remainder)
console.log('Modulo:', 15 % 4); // 3

// Bitwise operators
console.log('Bitwise AND:', 5 & 3); // 1
console.log('Bitwise OR:', 5 | 3); // 7

// Nullish coalescing
const value = null ?? 'default';
console.log(value); // "default"

// Optional chaining
const user = { name: 'John' };
console.log(user?.address?.city); // undefined (no error)

// Ternary operator
const age = 20;
const status = age >= 18 ? 'Adult' : 'Minor';
console.log(status);`
    }
  },

  'Control Flow': {
    intro: {
      title: 'Control Flow - Intro (if/else & loops)',
      code: `// if/else
const score = 85;
if (score >= 90) {
    console.log('Grade: A');
} else if (score >= 80) {
    console.log('Grade: B');
} else {
    console.log('Grade: C');
}

// for loop
for (let i = 0; i < 3; i++) {
    console.log('Loop:', i);
}

// while loop
let count = 0;
while (count < 3) {
    console.log('While:', count);
    count++;
}`
    },
    advanced: {
      title: 'Control Flow - Advanced (All Control Structures)',
      code: `// switch statement
const day = 3;
switch (day) {
    case 1: console.log('Monday'); break;
    case 3: console.log('Wednesday'); break;
    default: console.log('Other day');
}

// do-while
let num = 0;
do {
    console.log('Do-while:', num);
    num++;
} while (num < 2);

// for...in (object keys)
const obj = { a: 1, b: 2 };
for (let key in obj) {
    console.log(key, obj[key]);
}

// for...of (array values)
const arr = ['x', 'y', 'z'];
for (let value of arr) {
    console.log('Value:', value);
}

// break & continue
for (let i = 0; i < 5; i++) {
    if (i === 2) continue;
    if (i === 4) break;
    console.log(i);
}`
    }
  },

  'Function Declarations': {
    intro: {
      title: 'Functions - Intro (Basic Functions)',
      code: `// Function declaration
function greet(name) {
    return 'Hello, ' + name;
}
console.log(greet('Alice'));

// Function expression
const add = function(a, b) {
    return a + b;
};
console.log(add(5, 3));

// Arrow function
const square = x => x * x;
console.log(square(4));

// Arrow with multiple parameters
const multiply = (a, b) => a * b;
console.log(multiply(3, 4));`
    },
    advanced: {
      title: 'Functions - Advanced (Advanced Patterns)',
      code: `// Default parameters
function introduce(name = 'Guest', age = 18) {
    console.log(\`\${name} is \${age}\`);
}
introduce(); // "Guest is 18"
introduce('John', 30);

// Rest parameters
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5));

// Arrow function this binding
const obj = {
    value: 42,
    arrow: () => {
        return this.value; // arrow doesn't have own 'this'
    },
    regular: function() {
        return this.value; // regular has 'this'
    }
};
console.log(obj.arrow());
console.log(obj.regular());

// Function composition
const compose = (f, g) => x => f(g(x));
const addOne = x => x + 1;
const double = x => x * 2;
const addThenDouble = compose(double, addOne);
console.log(addThenDouble(5)); // (5 + 1) * 2 = 12`
    }
  },

  'Parameters & Callbacks': {
    intro: {
      title: 'Parameters & Callbacks - Intro',
      code: `// Callback function
function processArray(arr, callback) {
    for (let i = 0; i < arr.length; i++) {
        callback(arr[i]);
    }
}

processArray([1, 2, 3], (num) => {
    console.log(num * 2);
});

// Another callback example
function fetchData(callback) {
    setTimeout(() => {
        callback('Data loaded!');
    }, 100);
}

fetchData((data) => {
    console.log(data);
});`
    },
    advanced: {
      title: 'Parameters & Callbacks - Advanced',
      code: `// Higher-order function returning function
function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15

// Function currying
function curry(fn) {
    return function(a) {
        return function(b) {
            return fn(a, b);
        };
    };
}

const curriedAdd = curry((a, b) => a + b);
console.log(curriedAdd(3)(4)); // 7

// Callback error handling
function operation(a, b, operation, callback) {
    try {
        const result = operation(a, b);
        callback(null, result);
    } catch (error) {
        callback(error, null);
    }
}

operation(10, 2, (a, b) => a / b, (err, result) => {
    if (err) console.error(err);
    else console.log('Result:', result);
});`
    }
  },

  'Object Creation': {
    intro: {
      title: 'Object Creation - Intro (Literals & Constructors)',
      code: `// Object literal
const person = {
    name: 'John',
    age: 30,
    greet() {
        return 'Hi, I am ' + this.name;
    }
};
console.log(person.name);
console.log(person.greet());

// Constructor function
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
    this.info = function() {
        return this.brand + ' ' + this.model;
    };
}

const myCar = new Car('Toyota', 'Camry');
console.log(myCar.info());`
    },
    advanced: {
      title: 'Object Creation - Advanced (Patterns & Methods)',
      code: `// Object.create() with prototype
const animalProto = {
    type: 'animal',
    describe() {
        return 'This is a ' + this.type;
    }
};

const dog = Object.create(animalProto);
dog.name = 'Buddy';
console.log(dog.name);
console.log(dog.describe());

// Factory function
function createUser(name, email) {
    return {
        name,
        email,
        getInfo() {
            return \`\${this.name} (\${this.email})\`;
        }
    };
}

const user = createUser('Alice', 'alice@example.com');
console.log(user.getInfo());

// Object.assign for copying/merging
const source = { a: 1, b: 2 };
const target = { b: 3, c: 4 };
const merged = Object.assign({}, source, target);
console.log(merged); // { a: 1, b: 3, c: 4 }

// Object freezing
const frozen = Object.freeze({ x: 1 });
// frozen.x = 2; // Error in strict mode
console.log(frozen.x);`
    }
  },

  'Array Methods': {
    intro: {
      title: 'Array Methods - Intro (map, filter, forEach)',
      code: `const arr = [1, 2, 3, 4, 5];

// map - transform array
const doubled = arr.map(x => x * 2);
console.log('map:', doubled);

// filter - keep matching elements
const evens = arr.filter(x => x % 2 === 0);
console.log('filter:', evens);

// forEach - iterate without returning
arr.forEach((num, index) => {
    console.log(\`Index \${index}: \${num}\`);
});`
    },
    advanced: {
      title: 'Array Methods - Advanced (reduce, find, more)',
      code: `const arr = [1, 2, 3, 4, 5];

// reduce - accumulate value
const sum = arr.reduce((acc, x) => acc + x, 0);
console.log('reduce sum:', sum);

// reduce to object
const counts = arr.reduce((acc, x) => {
    acc[x] = (acc[x] || 0) + 1;
    return acc;
}, {});
console.log('counts:', counts);

// find - get first match
const found = arr.find(x => x > 3);
console.log('find:', found);

// findIndex - get index
const index = arr.findIndex(x => x > 3);
console.log('findIndex:', index);

// some & every - test conditions
const hasEven = arr.some(x => x % 2 === 0);
const allPositive = arr.every(x => x > 0);
console.log('some:', hasEven, 'every:', allPositive);

// flat & flatMap - flatten arrays
const nested = [1, [2, 3], [4, [5, 6]]];
console.log('flat:', nested.flat(2));

const flattened = [1, 2, 3].flatMap(x => [x, x * 2]);
console.log('flatMap:', flattened);`
    }
  },

  'Classes': {
    intro: {
      title: 'Classes - Intro (Basic Classes)',
      code: `// Basic class
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return this.name + ' makes a sound';
    }
}

const dog = new Animal('Dog');
console.log(dog.name);
console.log(dog.speak());

// Class with properties
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return \`I am \${this.name}, \${this.age} years old\`;
    }
}

const person = new Person('John', 30);
console.log(person.introduce());`
    },
    advanced: {
      title: 'Classes - Advanced (Getters, Setters, Static)',
      code: `// Class with getters and setters
class Circle {
    constructor(radius) {
        this._radius = radius;
    }

    get radius() {
        return this._radius;
    }

    set radius(r) {
        if (r < 0) throw new Error('Radius must be positive');
        this._radius = r;
    }

    get area() {
        return Math.PI * this._radius ** 2;
    }
}

const circle = new Circle(5);
console.log('Area:', circle.area.toFixed(2));
circle.radius = 10;
console.log('New area:', circle.area.toFixed(2));

// Static methods
class Math2 {
    static add(a, b) {
        return a + b;
    }

    static PI = 3.14159;
}

console.log('Static method:', Math2.add(5, 3));
console.log('Static property:', Math2.PI);

// Private fields
class BankAccount {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount();
account.deposit(100);
console.log('Balance:', account.getBalance());`
    }
  },

  'Inheritance': {
    intro: {
      title: 'Inheritance - Intro (Basic Inheritance)',
      code: `// Parent class
class Vehicle {
    constructor(brand) {
        this.brand = brand;
    }

    start() {
        return this.brand + ' started';
    }
}

// Child class
class Car extends Vehicle {
    constructor(brand, model) {
        super(brand);
        this.model = model;
    }

    info() {
        return this.brand + ' ' + this.model;
    }
}

const myCar = new Car('Toyota', 'Camry');
console.log(myCar.info());
console.log(myCar.start());`
    },
    advanced: {
      title: 'Inheritance - Advanced (Method Override, instanceof)',
      code: `// Parent class
class Animal {
    constructor(name) {
        this.name = name;
    }

    speak() {
        return this.name + ' makes a sound';
    }

    move() {
        return this.name + ' is moving';
    }
}

// Child class with method override
class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    speak() {
        // Override parent method
        return this.name + ' barks';
    }

    // super keyword
    fullInfo() {
        return super.speak() + ' (I am a ' + this.breed + ')';
    }
}

const dog = new Dog('Buddy', 'Labrador');
console.log(dog.speak());
console.log(dog.fullInfo());
console.log(dog.move()); // Inherited

// Type checking
console.log('dog instanceof Dog:', dog instanceof Dog);
console.log('dog instanceof Animal:', dog instanceof Animal);

// Multiple level inheritance
class Husky extends Dog {
    constructor(name) {
        super(name, 'Husky');
    }
}

const husky = new Husky('Max');
console.log(husky.speak());
console.log('husky instanceof Dog:', husky instanceof Dog);
console.log('husky instanceof Animal:', husky instanceof Animal);`
    }
  },

  'try/catch/finally': {
    intro: {
      title: 'Error Handling - Intro (try/catch/finally)',
      code: `// Basic try/catch
try {
    const result = riskyFunction();
    console.log(result);
} catch (error) {
    console.log('Error caught:', error.message);
}

// With finally
try {
    throw new Error('Something went wrong');
} catch (error) {
    console.log('Caught:', error.message);
} finally {
    console.log('Cleanup done');
}

function riskyFunction() {
    return 42; // Safe operation
}`
    },
    advanced: {
      title: 'Error Handling - Advanced (Error Types & Throwing)',
      code: `// Different error types
try {
    // Throw different errors
    throw new TypeError('Expected a number');
} catch (error) {
    if (error instanceof TypeError) {
        console.log('Type error:', error.message);
    }
}

// Validation with error throwing
function validateAge(age) {
    if (typeof age !== 'number') {
        throw new TypeError('Age must be a number');
    }
    if (age < 0) {
        throw new RangeError('Age cannot be negative');
    }
    return age;
}

try {
    validateAge(-5);
} catch (error) {
    console.log(error.constructor.name + ':', error.message);
} finally {
    console.log('Validation complete');
}

// Error re-throwing
try {
    try {
        throw new Error('Inner error');
    } catch (e) {
        console.log('Caught inner:', e.message);
        throw e; // Re-throw
    }
} catch (error) {
    console.log('Caught outer:', error.message);
}`
    }
  },

  'Custom Errors': {
    intro: {
      title: 'Custom Errors - Intro (Custom Error Classes)',
      code: `// Custom error class
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
    }
}

// Using custom error
function createUser(email) {
    if (!email.includes('@')) {
        throw new ValidationError('Invalid email format');
    }
    return { email };
}

try {
    createUser('invalid-email');
} catch (error) {
    if (error instanceof ValidationError) {
        console.log('Validation Error:', error.message);
    }
}`
    },
    advanced: {
      title: 'Custom Errors - Advanced (Multiple Error Types)',
      code: `// Multiple custom error classes
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
        this.code = 'VALIDATION_ERROR';
    }
}

class DatabaseError extends Error {
    constructor(message) {
        super(message);
        this.name = 'DatabaseError';
        this.code = 'DB_ERROR';
    }
}

class AuthenticationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'AuthenticationError';
        this.code = 'AUTH_ERROR';
    }
}

// Using different error types
function authenticateUser(username, password) {
    if (!username || !password) {
        throw new ValidationError('Username and password required');
    }
    if (password.length < 8) {
        throw new ValidationError('Password too short');
    }
    if (username !== 'admin') {
        throw new AuthenticationError('Invalid credentials');
    }
    return { username, authenticated: true };
}

// Error handling with error codes
try {
    authenticateUser('user', 'pass');
} catch (error) {
    console.log('Error:', error.name);
    console.log('Message:', error.message);
    console.log('Code:', error.code);

    // Handle different errors differently
    switch (error.code) {
        case 'VALIDATION_ERROR':
            console.log('Fix validation');
            break;
        case 'AUTH_ERROR':
            console.log('Login failed');
            break;
        case 'DB_ERROR':
            console.log('Database issue');
            break;
    }
}`
    }
  },

  'Callbacks & Event Loop': {
    intro: {
      title: 'Event Loop - Intro (setTimeout vs Promise)',
      code: `console.log('Start');

// setTimeout - macrotask
setTimeout(() => {
    console.log('setTimeout (macrotask)');
}, 0);

// Promise - microtask
Promise.resolve()
    .then(() => console.log('Promise (microtask)'));

console.log('End');

console.log('--- Execution Order: Start → End → Promise → setTimeout ---');`
    },
    advanced: {
      title: 'Event Loop - Advanced (Nested & Complex)',
      code: `console.log('1. Start');

setTimeout(() => {
    console.log('2. setTimeout 1');
    Promise.resolve().then(() => {
        console.log('3. Promise in setTimeout');
    });
}, 0);

Promise.resolve()
    .then(() => {
        console.log('4. Promise 1');
        setTimeout(() => {
            console.log('5. setTimeout in Promise');
        }, 0);
    })
    .then(() => {
        console.log('6. Promise 2');
    });

setTimeout(() => {
    console.log('7. setTimeout 2');
}, 0);

console.log('8. End');

// Nested setTimeout (Callback Hell)
setTimeout(() => {
    console.log('Step 1');
    setTimeout(() => {
        console.log('Step 2');
        setTimeout(() => {
            console.log('Step 3');
        }, 100);
    }, 100);
}, 100);`
    }
  },

  'Promises & Async/Await': {
    intro: {
      title: 'Promises & Async/Await - Intro (Basic Promises)',
      code: `// Creating a Promise
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('Success!');
    }, 100);
});

// Using then/catch
promise
    .then(result => {
        console.log('Result:', result);
    })
    .catch(error => {
        console.error('Error:', error);
    });

// Promise that rejects
const failedPromise = Promise.reject('Error message');
failedPromise.catch(error => {
    console.log('Caught rejection:', error);
});`
    },
    advanced: {
      title: 'Promises & Async/Await - Advanced (async/await)',
      code: `// async/await syntax
async function fetchData() {
    try {
        const response = await new Promise(resolve => {
            setTimeout(() => resolve('Data loaded'), 100);
        });
        console.log('Data:', response);
    } catch (error) {
        console.error('Error:', error);
    }
}

fetchData();

// Multiple awaits in sequence
async function processSequential() {
    const step1 = await new Promise(r =>
        setTimeout(() => r('Step 1'), 100)
    );
    const step2 = await new Promise(r =>
        setTimeout(() => r('Step 2'), 100)
    );
    const step3 = await new Promise(r =>
        setTimeout(() => r('Step 3'), 100)
    );
    console.log(step1, step2, step3);
}

// Multiple awaits in parallel
async function processParallel() {
    const [r1, r2, r3] = await Promise.all([
        new Promise(r => setTimeout(() => r('A'), 100)),
        new Promise(r => setTimeout(() => r('B'), 100)),
        new Promise(r => setTimeout(() => r('C'), 100))
    ]);
    console.log('Parallel:', r1, r2, r3);
}

processParallel();`
    }
  },

  'DOM Manipulation': {
    intro: {
      title: 'DOM Manipulation - Intro (Selectors & Properties)',
      code: `// Selectors
// const element = document.getElementById('myId');
// const elements = document.querySelectorAll('.myClass');

// Properties
// element.textContent = 'New text';
// element.innerHTML = '<strong>Bold</strong>';
// element.className = 'active';

console.log('Selector methods:');
console.log('- getElementById(id)');
console.log('- querySelector(selector)');
console.log('- querySelectorAll(selector)');

console.log('\\nProperties to modify:');
console.log('- textContent');
console.log('- innerHTML');
console.log('- className');
console.log('- id, style');`
    },
    advanced: {
      title: 'DOM Manipulation - Advanced (Methods & Attributes)',
      code: `// Creating elements
// const newDiv = document.createElement('div');
// newDiv.textContent = 'Hello';
// document.body.appendChild(newDiv);

// Attributes
// element.setAttribute('data-id', '123');
// const id = element.getAttribute('data-id');

// Classes
// element.classList.add('highlight');
// element.classList.remove('old');
// element.classList.toggle('active');
// element.classList.contains('active');

console.log('Element creation:');
console.log('- createElement(tag)');
console.log('- appendChild(child)');
console.log('- insertBefore(new, ref)');
console.log('- removeChild(child)');

console.log('\\nAttribute methods:');
console.log('- setAttribute(name, value)');
console.log('- getAttribute(name)');
console.log('- removeAttribute(name)');
console.log('- hasAttribute(name)');

console.log('\\nClass manipulation:');
console.log('- classList.add()');
console.log('- classList.remove()');
console.log('- classList.toggle()');
console.log('- classList.contains()');`
    }
  },

  'Event Handling': {
    intro: {
      title: 'Event Handling - Intro (Basic Events)',
      code: `// Basic event listener
// element.addEventListener('click', (event) => {
//     console.log('Clicked!', event.type);
// });

// Removing listener
// element.removeEventListener('click', handler);

console.log('Common events:');
console.log('- click');
console.log('- dblclick');
console.log('- mouseover, mouseout');
console.log('- focus, blur');
console.log('- change, input');
console.log('- submit, reset');

console.log('\\nEvent object properties:');
console.log('- event.type');
console.log('- event.target');
console.log('- event.currentTarget');
console.log('- event.preventDefault()');`
    },
    advanced: {
      title: 'Event Handling - Advanced (Delegation & Propagation)',
      code: `// Event delegation
// const list = document.querySelector('ul');
// list.addEventListener('click', (e) => {
//     if (e.target.tagName === 'LI') {
//         console.log('Item clicked:', e.target.textContent);
//     }
// });

console.log('Event delegation:');
console.log('- Attach listener to parent');
console.log('- Check e.target in handler');
console.log('- Handle events on child elements');

console.log('\\nEvent propagation:');
console.log('- event.stopPropagation() - stop bubbling');
console.log('- event.preventDefault() - prevent default');
console.log('- event.stopImmediatePropagation() - stop all');

console.log('\\nEvent phases:');
console.log('- Capturing phase (down)');
console.log('- Target phase');
console.log('- Bubbling phase (up)');

// Example with event properties
const exampleEvent = new MouseEvent('click', {
    bubbles: true,
    cancelable: true,
    view: window
});

console.log('\\nEvent options:');
console.log('- { once: true } - listener fires once');
console.log('- { capture: true } - capture phase');
console.log('- { passive: true } - improve performance');`
    }
  },

  'Destructuring & Spread': {
    intro: {
      title: 'Destructuring & Spread - Intro (Basic Syntax)',
      code: `// Array destructuring
const [first, second] = [1, 2, 3];
console.log(first, second); // 1, 2

// Object destructuring
const { name, age } = { name: 'John', age: 30 };
console.log(name, age); // "John", 30

// Spread in arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2); // [1, 2, 3, 4, 5]

// Spread in objects
const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };
console.log(obj2); // { a: 1, b: 2, c: 3 }

// Template literals
const greeting = \`Hello, \${name}!\`;
console.log(greeting);`
    },
    advanced: {
      title: 'Destructuring & Spread - Advanced (Complex Patterns)',
      code: `// Array destructuring with rest
const [first, ...rest] = [1, 2, 3, 4, 5];
console.log(first); // 1
console.log(rest); // [2, 3, 4, 5]

// Object destructuring with rename
const { name: personName, age: personAge } = { name: 'Alice', age: 25 };
console.log(personName); // "Alice"

// Nested destructuring
const { user: { name, address: { city } } } = {
    user: {
        name: 'Bob',
        address: { city: 'NYC', zip: '10001' }
    }
};
console.log(name, city);

// Default values in destructuring
const { color = 'red', size = 'M' } = { color: 'blue' };
console.log(color, size); // "blue", "M"

// Spread in function parameters
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4, 5));

// Spread for function arguments
const numbers = [2, 4, 6];
console.log(Math.max(...numbers)); // 6

// Object spreading with override
const defaults = { a: 1, b: 2, c: 3 };
const custom = { b: 20, d: 4 };
const merged = { ...defaults, ...custom };
console.log(merged); // { a: 1, b: 20, c: 3, d: 4 }`
    }
  },

  'Modules & Generators': {
    intro: {
      title: 'Modules & Generators - Intro (Generator Basics)',
      code: `// Generator function
function* numberGen() {
    yield 1;
    yield 2;
    yield 3;
}

// Using generator
const gen = numberGen();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }

// Using for...of with generator
function* letters() {
    yield 'a';
    yield 'b';
    yield 'c';
}

for (let letter of letters()) {
    console.log(letter);
}`
    },
    advanced: {
      title: 'Modules & Generators - Advanced (Complex Generators)',
      code: `// Generator with send()
function* interactive() {
    const result = yield 'Enter value:';
    console.log('Received:', result);
    yield 'Done';
}

const gen = interactive();
console.log(gen.next()); // { value: 'Enter value:', done: false }
console.log(gen.next(42)); // logs "Received: 42"

// Infinite generator
function* infiniteIds() {
    let id = 0;
    while (true) {
        yield ++id;
    }
}

const ids = infiniteIds();
console.log(ids.next().value); // 1
console.log(ids.next().value); // 2
console.log(ids.next().value); // 3

// Generator delegation
function* delegated() {
    yield* [1, 2, 3];
    yield 4;
}

for (let value of delegated()) {
    console.log(value); // 1, 2, 3, 4
}

// Modules (ES6 modules)
console.log('Module pattern:');
console.log('- export const func = () => {}');
console.log('- export default SomeClass');
console.log('- import { func } from "./module"');
console.log('- import DefaultClass, { func } from "./module"');
console.log('- import * as all from "./module"');`
    }
  }
}
