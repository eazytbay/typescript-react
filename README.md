# React Code Conversion to TypeScript

This project demonstrates the conversion of two React components from JavaScript to TypeScript.

The goal of the assignment is to take existing React code and make it type-safe by introducing TypeScript types for props, state, class components, and methods.

## Project Objective

The checkpoint focuses on:

- converting React functional and class components from JavaScript to TypeScript
- understanding how to type component props
- understanding how to type state in class components
- learning when to use `.tsx` files
- making React code safer and easier to maintain through static typing

---

## Original Code Provided

The assignment provided two pieces of React code:

### Code 01
A functional component called `Greeting` that receives a `name` prop and displays a greeting.

### Code 02
A class component called `Counter` that maintains a `count` state and increments it when a button is clicked.

---

## Steps Taken to Convert the Code to TypeScript

### Step 1: Create a React + TypeScript environment

A React project was created using Vite with the TypeScript variant. This ensures the project includes the correct React, TypeScript, and type definition setup needed to run `.tsx` files.

```bash
npm create vite@latest typescript-react-checkpoint