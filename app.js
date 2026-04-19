const imageContainer = document.querySelector(".img-container");
const btn = document.querySelector("button");

let imageNum = 10;

btn.addEventListener("click", ()=>{
    ImageGenerate();
});

function ImageGenerate(){
    console.log("hello");
    for(let index = 0; index <imageNum; index++){
        let newImage = document.createElement("img");
        newImage.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*2000)}`;

       imageContainer.appendChild(newImage);
    }
}

