function sayHello() {
    console.log("Hello from JavaScript!");
    alert("Check your browser console (Ctrl+Shift+J)!");
}


function showMessage() {
//     let message = `<section>
//     <h2>3. User Input</h2>
//     <p>Type your name and click the button.</p>
//     <input type="text" id="nameInput" placeholder="Enter your name" />
//     <button onclick="greetUser()">Greet Me</button>
//     <div id="greeting"></div>
//   </section>`;
    let message  = "Hello";
    document.getElementById("output").innerHTML = message;
    // document.getElementById("output").addEventListener('click', showFruits())
    // document.getElementById("fruitList").removeChild(document.getElementById("da"))

}

function greetUser() {
    const name = document.getElementById("nameInput").value;
    const greeting = `Hello, ${name || "friend"}!`;
    document.getElementById("greeting").textContent = greeting;
}

function showFruits() {
    // const colors = ["red", "yellow", "blue", "royalblue", "orange", "green"];
    // randIndex = Math.floor(Math.random() * colors.length)
    // document.body.style.backgroundColor = colors[randIndex]

    const fruits = ["apple", "banana", "orange"];
    const list = document.querySelector("#fruitList");
    fruits.forEach((fruit) => {
        const l = document.createElement("li");
        l.textContent = fruit
        list.appendChild(l);
    })
}

console.log(document.getElementsByClassName("ouput"))

document.getElementById('da').addEventListener("click", showMessage)

let name = "D"

// let x = `Hello, ${name}`
// let y = "Hello, " + name







