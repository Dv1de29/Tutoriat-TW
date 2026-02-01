const temp = document.querySelector("#temp");
const container = document.querySelector(".card-container"); // Optimization: Find this once, outside the loop

for ( let i = 0; i < 10; i++ ){
    const clone = temp.content.cloneNode(true);
    
    container.appendChild(clone);
}