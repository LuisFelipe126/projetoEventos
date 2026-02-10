const btn = document.getElementById("btn");

btn.addEventListener("click",() =>{
    confirm("parabéns, você apertou o botão!")
})


let valor = 0;
let valor2 = 0;

document.addEventListener("keydown", (e) => {

    console.log(e.key);
    const quad = document.getElementById("quad");

    if (e.key === "ArrowRight") {
        valor += 10;
        quad.style.left = valor + "px";
    }

    if (e.key === "ArrowLeft") {
        valor -= 10;
        quad.style.left = valor + "px";
    }

    if (e.key === "ArrowUp") {
        valor2 -= 10; 
        quad.style.top = valor2 + "px";
    }

    if (e.key === "ArrowDown") {
        valor2 += 10; 
        quad.style.top = valor2 + "px";
    }
});
