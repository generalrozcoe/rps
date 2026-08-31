// your JavaScript file
const container = document.querySelector("#container");

const content = document.createElement("div");
content.classList.add("content");
content.textContent = "This is the glorious text-content!";

container.appendChild(content);


const red = document.createElement("p");
red.setAttribute("style", "color: red");
red.textContent = "Hey I’m red!";

content.appendChild(red);

const blue = document.createElement("h3");
blue.setAttribute("style", "color: blue");
blue.textContent = "I’m a blue h3!";


content.appendChild(blue);

const blackPink = document.createElement('div');
blackPink.setAttribute("style", "border: 5px solid black; background: pink")

const inDiv = document.createElement('h1');
inDiv.textContent = "I'm in a div";
blackPink.appendChild(inDiv);

const meToo = document.createElement('p');
meToo.textContent = "Me Too"
blackPink.appendChild(meToo);

content.appendChild(blackPink);


