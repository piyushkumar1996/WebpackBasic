import React from "react";
import { createRoot } from "react-dom/client";
import { Home } from "./src/components/Home.js";
import { sum, mul } from "./src/utils/math.js";
import { getSum } from "./src/utils/utils.ts";
import About from "./src/components/About.jsx";

console.log("Welcome to the project");

// optmised code and remove un used code mul from bundle
console.log(sum(3, 4));

console.log(sum(4, 4));

// adding dom api
const message = Home({ person: "Rohit" });

const h1 = document.createElement("h1");
h1.innerText = message;
document.body.appendChild(h1);

// ts file
console.log(getSum(8, 22));

createRoot(document.body).render(<About />);
