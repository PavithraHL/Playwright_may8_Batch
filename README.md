# Playwright May 8 Batch — JavaScript & TypeScript

A day-by-day collection of beginner-friendly examples and practice files from the Playwright May 8 training batch. The repository currently focuses on JavaScript fundamentals and TypeScript concepts, including variables, operators, control flow, arrays, strings, objects, asynchronous code, types, overloading, and inheritance.

## Prerequisites

- [Node.js](https://nodejs.org/) (includes npm) to run the JavaScript examples.
- Git to clone the repository.
- TypeScript is optional and is needed only for the `.ts` examples. Install it globally with `npm install --global typescript`, or use `npx` in a project that has TypeScript installed.

## Setup and installation

1. Clone the repository and enter its folder:

   ```sh
   git clone https://github.com/PavithraHL/Playwright_may8_Batch.git
   cd Playwright_may8_Batch
   ```

2. There are no project dependencies to install for the JavaScript examples. Confirm Node.js is available with `node --version`.
3. To work with TypeScript examples, install the TypeScript compiler if it is not already available:

   ```sh
   npm install --global typescript
   ```

## Usage

Run a JavaScript example from the repository root with Node.js. For example:

```sh
node day1/01_first.js
```

Each day folder contains standalone exercises. Open a file, review or modify the example, and run it individually. The `.ts` files can be compiled with the TypeScript compiler; for example:

```sh
tsc --target ES2020 --module commonjs day24/01_inheritance.ts
node day24/01_inheritance.js
```

Compilation writes JavaScript output beside the TypeScript source. Avoid committing generated output unless it is intentionally part of an exercise.

## Topics covered

- JavaScript syntax, comments, identifiers, naming, variables, and data types
- Operators, increment/decrement, conditional expressions, and truthy/falsy values
- Arrays and array transformations
- String creation and methods
- Object creation, properties, nested objects, and object operations
- Synchronous and asynchronous execution, and promises
- TypeScript annotations, type inference, data types, type aliases, and interfaces
- Function, constructor, and method overloading; inheritance

## Notes

- Examples are organized by training day; some folders contain JavaScript files without a file extension. Check the contents before choosing how to execute those exercises.
- This is a learning repository of independent examples, not a packaged application. No automated test suite or Playwright test configuration is included at present.
- Filenames and spelling reflect the original exercise materials.
