let world = document.getElementById("world");
let myNewElement;

for (i = 0; i < myMap.length; i++) {
    myNewElement = document.createElement("div");
    myNewElement.id = myMap[i].name;
    myNewElement.style.position = "absolute";
    myNewElement.style.opacity = myMap[i].opacity;
    myNewElement.style.backgroundColor = myMap[i].bgColor;
    myNewElement.style.width = `${myMap[i].width}px`;
    myNewElement.style.height = `${myMap[i].height}px`;
    if (myMap[i].bgImage) {
        myNewElement.style.backgroundImage = myMap[i].bgImage;
        myNewElement.style.backgroundSize = myMap[i].bgSize;
    }
    myNewElement.style.transform = `translate3d(${myMap[i].xPos}px, ${myMap[i].yPos}px, ${myMap[i].zPos}px) rotateX(${myMap[i].xRot}deg)`;
    world.appendChild(myNewElement);
}

