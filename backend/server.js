import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import examRoutes from "./src/routes/exam.routes.js";
import Exam from "./src/models/Exam.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "*", // later change to your frontend URL
}));app.use(express.json());

app.use("/api/exams", examRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    // Create sample exams if they don't exist
    const existingExams = await Exam.countDocuments();
    if (existingExams === 0) {
      const sampleExams = [
        {
          title: "HTML",
          questions: [
            {
              question: "Which HTML tag is used to create a hyperlink?",
              type: "MCQ",
              options: ["<link>", "<a>", "<href>", "<url>"],
              correctAnswers: ["<a>"],
            },
            {
              question: "Which HTML element defines the largest heading?",
              type: "MCQ",
              options: ["<h1>", "<h6>", "<header>", "<title>"],
              correctAnswers: ["<h1>"],
            },
            {
              question: "Which HTML tag is used to embed an image?",
              type: "MCQ",
              options: ["<src>", "<image>", "<img>", "<picture>"],
              correctAnswers: ["<img>"],
            },
            {
              question: "How do you make a list with bullets in HTML?",
              type: "MCQ",
              options: ["<ol>", "<ul>", "<li>", "<list>"],
              correctAnswers: ["<ul>"],
            },
            {
              question:
                "Which HTML attribute provides alternate text for images?",
              type: "MCQ",
              options: ["alt", "title", "src", "href"],
              correctAnswers: ["alt"],
            },
            {
              question: "Which tag defines a table row?",
              type: "MCQ",
              options: ["<td>", "<tr>", "<th>", "<table>"],
              correctAnswers: ["<tr>"],
            },
            {
              question:
                "Which element should you use for page navigation links?",
              type: "MCQ",
              options: ["<nav>", "<header>", "<section>", "<aside>"],
              correctAnswers: ["<nav>"],
            },
            {
              question: "Which HTML element is used for page metadata?",
              type: "MCQ",
              options: ["<meta>", "<head>", "<title>", "<body>"],
              correctAnswers: ["<meta>"],
            },
            {
              question: "How do you create a text input field in HTML?",
              type: "MCQ",
              options: [
                '<input type="text">',
                "<textfield>",
                "<textbox>",
                "<input-text>",
              ],
              correctAnswers: ['<input type="text">'],
            },
            {
              question:
                "Which attribute is used to open a link in a new window?",
              type: "MCQ",
              options: [
                'target="_new"',
                'target="_blank"',
                'rel="noopener"',
                'href="new"',
              ],
              correctAnswers: ['target="_blank"'],
            },
            {
              question: "Which element groups form controls together?",
              type: "MCQ",
              options: ["<fieldset>", "<group>", "<form>", "<label>"],
              correctAnswers: ["<fieldset>"],
            },
            {
              question:
                "Which HTML tag is used for bold text that has strong importance?",
              type: "MCQ",
              options: ["<b>", "<strong>", "<em>", "<bold>"],
              correctAnswers: ["<strong>"],
            },
            {
              question: "Which of these are semantic HTML elements?",
              type: "MSQ",
              options: [
                "<div>",
                "<article>",
                "<section>",
                "<span>",
                "<footer>",
              ],
              correctAnswers: ["<article>", "<section>", "<footer>"],
            },
            {
              question: "Which attribute associates a label with a form field?",
              type: "MCQ",
              options: ["for", "id", "name", "value"],
              correctAnswers: ["for"],
            },
            {
              question: "Which tag defines the root of an HTML document?",
              type: "MCQ",
              options: ["<body>", "<html>", "<head>", "<doctype>"],
              correctAnswers: ["<html>"],
            },
          ],
        },
        {
          title: "CSS",
          questions: [
            {
              question: "Which CSS property changes the text color?",
              type: "MCQ",
              options: ["font-color", "text-color", "color", "text-style"],
              correctAnswers: ["color"],
            },
            {
              question: "Which property controls the space inside an element?",
              type: "MCQ",
              options: ["margin", "padding", "border", "gap"],
              correctAnswers: ["padding"],
            },
            {
              question:
                "Which CSS selector targets elements with class 'card'?",
              type: "MCQ",
              options: ["#card", ".card", "card", "*card"],
              correctAnswers: [".card"],
            },
            {
              question: "Which CSS property adds a background image?",
              type: "MCQ",
              options: ["background-image", "image", "bg-image", "background"],
              correctAnswers: ["background-image"],
            },
            {
              question: "Which of these are valid CSS display values?",
              type: "MSQ",
              options: ["block", "inline", "flex", "grid", "hidden"],
              correctAnswers: ["block", "inline", "flex", "grid"],
            },
            {
              question:
                "Which CSS pseudo-class applies when the mouse is over an element?",
              type: "MCQ",
              options: [":click", ":hover", ":active", ":focus"],
              correctAnswers: [":hover"],
            },
            {
              question: "How do you center a block element horizontally?",
              type: "MCQ",
              options: [
                "margin: 0 auto",
                "text-align: center",
                "center: true",
                "display: center",
              ],
              correctAnswers: ["margin: 0 auto"],
            },
            {
              question: "Which property sets the spacing between flex items?",
              type: "MCQ",
              options: ["space", "gap", "padding", "margin"],
              correctAnswers: ["gap"],
            },
            {
              question: "Which CSS property is used to change the font size?",
              type: "MCQ",
              options: ["font-size", "text-size", "font-style", "size"],
              correctAnswers: ["font-size"],
            },
            {
              question: "Which of these are CSS positioning values?",
              type: "MSQ",
              options: ["static", "relative", "absolute", "float", "sticky"],
              correctAnswers: ["static", "relative", "absolute", "sticky"],
            },
            {
              question: "Which syntax defines a CSS custom property?",
              type: "MCQ",
              options: [
                "--main-color: red;",
                "main-color: red;",
                "var(main-color): red;",
                "$main-color: red;",
              ],
              correctAnswers: ["--main-color: red;"],
            },
            {
              question: "Which property hides an element from layout?",
              type: "MCQ",
              options: [
                "visibility: hidden",
                "display: none",
                "opacity: 0",
                "height: 0",
              ],
              correctAnswers: ["display: none"],
            },
            {
              question: "Which unit is relative to the root font size?",
              type: "MCQ",
              options: ["px", "em", "rem", "%"],
              correctAnswers: ["rem"],
            },
            {
              question:
                "Which rule is used to make a responsive layout for small screens?",
              type: "MCQ",
              options: ["@media", "@screen", "@responsive", "@query"],
              correctAnswers: ["@media"],
            },
            {
              question: "Which property controls the element border thickness?",
              type: "MCQ",
              options: [
                "border-style",
                "border-width",
                "border-color",
                "border-size",
              ],
              correctAnswers: ["border-width"],
            },
          ],
        },
        {
          title: "JavaScript",
          questions: [
            {
              question:
                "Which keyword declares a block-scoped variable in JavaScript?",
              type: "MCQ",
              options: ["var", "let", "const", "def"],
              correctAnswers: ["let"],
            },
            {
              question: "Which of these are primitive JavaScript types?",
              type: "MSQ",
              options: ["String", "Object", "Boolean", "Number", "Array"],
              correctAnswers: ["String", "Boolean", "Number"],
            },
            {
              question:
                "Which operator is used for strict equality in JavaScript?",
              type: "MCQ",
              options: ["=", "==", "===", "!=="],
              correctAnswers: ["==="],
            },
            {
              question:
                "How do you add an event listener for clicks on a button element?",
              type: "MCQ",
              options: [
                "button.onClick = ...",
                "button.addEventListener('click', ...)",
                "button.click = ...",
                "button.listen('click', ... )",
              ],
              correctAnswers: ["button.addEventListener('click', ...)"],
            },
            {
              question:
                "Which method converts a JavaScript object to a JSON string?",
              type: "MCQ",
              options: [
                "JSON.parse",
                "JSON.stringify",
                "Object.toString",
                "Stringify()",
              ],
              correctAnswers: ["JSON.stringify"],
            },
            {
              question:
                "Which of these methods adds an item to the end of an array?",
              type: "MCQ",
              options: ["push", "pop", "shift", "unshift"],
              correctAnswers: ["push"],
            },
            {
              question: "What does typeof null return in JavaScript?",
              type: "MCQ",
              options: ["object", "null", "undefined", "boolean"],
              correctAnswers: ["object"],
            },
            {
              question: "How do you select the first element matching a class?",
              type: "MCQ",
              options: [
                "getElementById()",
                "querySelector('.class')",
                "getElementsByClassName()",
                "querySelectorAll('.class')",
              ],
              correctAnswers: ["querySelector('.class')"],
            },
            {
              question: "Which of these are valid ways to define a function?",
              type: "MSQ",
              options: [
                "function foo() {}",
                "const foo = () => {}",
                "def foo() {}",
                "let foo = function() {}",
                "function: foo() {}",
              ],
              correctAnswers: [
                "function foo() {}",
                "const foo = () => {}",
                "let foo = function() {}",
              ],
            },
            {
              question: "Which symbol is used to create a template literal?",
              type: "MCQ",
              options: ['""', "''", "` `", "<>"],
              correctAnswers: ["` `"],
            },
            {
              question:
                "Which array method creates a new array by transforming each item?",
              type: "MCQ",
              options: ["map", "filter", "reduce", "forEach"],
              correctAnswers: ["map"],
            },
            {
              question: "Which statement stops a loop and exits it?",
              type: "MCQ",
              options: ["continue", "break", "return", "exit"],
              correctAnswers: ["break"],
            },
            {
              question: "Which keyword is used to define a constant?",
              type: "MCQ",
              options: ["var", "const", "let", "static"],
              correctAnswers: ["const"],
            },
            {
              question: "Which of these values are falsy in JavaScript?",
              type: "MSQ",
              options: ["0", "''", "null", "undefined", "[]"],
              correctAnswers: ["0", "''", "null", "undefined"],
            },
            {
              question:
                "Which method adds one or more elements to the beginning of an array?",
              type: "MCQ",
              options: ["push", "unshift", "shift", "concat"],
              correctAnswers: ["unshift"],
            },
          ],
        },
        {
          title: "Java",
          questions: [
            {
              question: "Which keyword is used to define a class in Java?",
              type: "MCQ",
              options: ["class", "struct", "object", "define"],
              correctAnswers: ["class"],
            },
            {
              question: "Which of these are primitive data types in Java?",
              type: "MSQ",
              options: ["int", "String", "boolean", "double", "ArrayList"],
              correctAnswers: ["int", "boolean", "double"],
            },
            {
              question: "What does JVM stand for?",
              type: "MCQ",
              options: [
                "Java Variable Machine",
                "Java Virtual Machine",
                "Java Version Manager",
                "Java Visual Module",
              ],
              correctAnswers: ["Java Virtual Machine"],
            },
            {
              question: "Which keyword is used to inherit a class in Java?",
              type: "MCQ",
              options: ["extends", "implements", "inherits", "uses"],
              correctAnswers: ["extends"],
            },
            {
              question:
                "Which method signature is the entry point for a Java program?",
              type: "MCQ",
              options: [
                "public void main(String[] args)",
                "public static void main(String[] args)",
                "static public void main(String args)",
                "void main(String[] args)",
              ],
              correctAnswers: ["public static void main(String[] args)"],
            },
            {
              question: "Which of these are Java collection interfaces?",
              type: "MSQ",
              options: ["List", "Map", "Set", "Queue", "Array"],
              correctAnswers: ["List", "Map", "Set", "Queue"],
            },
            {
              question: "What value does a boolean variable store?",
              type: "MCQ",
              options: ["true or false", "0 or 1", "Yes or No", "On or Off"],
              correctAnswers: ["true or false"],
            },
            {
              question:
                "Which exception is thrown when a null reference is used?",
              type: "MCQ",
              options: [
                "NullPointerException",
                "IndexOutOfBoundsException",
                "IOException",
                "ClassNotFoundException",
              ],
              correctAnswers: ["NullPointerException"],
            },
            {
              question: "Which keyword declares a constant in Java?",
              type: "MCQ",
              options: ["constant", "final", "static", "immutable"],
              correctAnswers: ["final"],
            },
            {
              question: "Which of these access modifiers are valid in Java?",
              type: "MSQ",
              options: ["public", "private", "protected", "package", "hidden"],
              correctAnswers: ["public", "private", "protected"],
            },
            {
              question:
                "What is the default value of an instance variable of type int?",
              type: "MCQ",
              options: ["0", "null", "undefined", "1"],
              correctAnswers: ["0"],
            },
            {
              question:
                "Which statement is used to terminate a loop immediately?",
              type: "MCQ",
              options: ["break", "continue", "return", "stop"],
              correctAnswers: ["break"],
            },
            {
              question: "Which of these are valid loop constructs in Java?",
              type: "MSQ",
              options: ["for", "foreach", "while", "do-while", "until"],
              correctAnswers: ["for", "while", "do-while"],
            },
            {
              question:
                "In Java, which keyword is used to create a new object?",
              type: "MCQ",
              options: ["new", "create", "instance", "make"],
              correctAnswers: ["new"],
            },
            {
              question: "Which of these classes is part of java.lang package?",
              type: "MSQ",
              options: ["String", "Scanner", "Math", "Arrays", "ArrayList"],
              correctAnswers: ["String", "Math"],
            },
          ],
        },
      ];

      await Exam.insertMany(sampleExams);
      console.log("Sample exams created successfully");
    }
  })
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () =>
  console.log("Server running on ", process.env.PORT),
);
