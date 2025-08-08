# TypeScript Fundamentals Project

This project contains the tasks I completed while learning core TypeScript concepts.  
It is part of my ALX Front-End JavaScript training and focuses on practical application of TypeScript features in a real project environment.

## Objectives

By the end of this project, I am expected to demonstrate the ability to:

- Use basic types in TypeScript
- Define and use **Interfaces**, **Classes**, and **Functions**
- Manipulate the **DOM** using TypeScript
- Use **Generic types**
- Create and use **Namespaces**
- Merge declarations
- Use **Ambient Namespaces** to import external libraries
- Understand and apply **Basic Nominal Typing** in TypeScript

## Project Requirements

- Allowed editors: `vi`, `vim`, `emacs`, `Visual Studio Code`
- All files end with a new line
- TypeScript files are compiled using the TypeScript compiler without warnings or errors
- Testing is done with Jest v24.9.\*
- The `.ts` file extension is used wherever applicable
- A `README.md` file at the root of the project directory is required (this file)

## Setup Summary

1. Copied provided configuration files into the project:
   - `.eslintrc`
   - `package.json`
   - `tsconfig.json`
   - `webpack.config.js`

2. Installed all dependencies using:
   ```
   npm install
3. Resolved TypeScript compilation issues by:
    * Updating tsconfig.json to compile only files in the js/ folder
    * Excluding node_modules and disabling automatic @types loading
    * Confirming npx tsc compiles without errors
4. Addressed compatibility issues between the project’s Webpack/Chokidar dependencies and my local Node.js version by:
    * Installing and configuring Node Version Manager (nvm)
    * Pinning Node 14 for this project using .nvmrc
    * Keeping Node 22 for my personal projects
5. Verified development server runs with:   
```
npm run start-dev
```
## Task 0 — Interfaces and DOM Manipulation
* **Goal**: Create a Student interface, define two student objects, store them in an array, and render them in an HTML table showing only first name and location.

* **Implementation**: Used TypeScript DOM APIs (document.createElement) to generate and append table rows dynamically.

* **Outcome**: The table renders successfully in the browser when running the development server.

## Notes
This README will be updated as I progress through each task, summarising the implementation details, challenges faced, and lessons learned.

