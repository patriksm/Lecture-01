let world = document.getElementById("world");
let myNewElement;

drawWorld(myMap2);
// drawWorld(myMap);

function drawWorld(map) {
    for (i = 0; i < map.length; i++) {
        myNewElement = document.createElement("div");
        myNewElement.id = map[i].name;
        myNewElement.style.position = "absolute";
        myNewElement.style.opacity = map[i].opacity;
        myNewElement.style.backgroundColor = map[i].bgColor;
        myNewElement.style.width = `${map[i].width}px`;
        myNewElement.style.height = `${map[i].height}px`;
        if (map[i].bgImage) {
            myNewElement.style.backgroundImage = map[i].bgImage;
            myNewElement.style.backgroundSize = map[i].bgSize;
        }
        myNewElement.style.transform = `
        translate3d(${
            map[i].xPos + world.getBoundingClientRect().width / 2 - map[i].width / 2
        }px, ${
            map[i].yPos + world.getBoundingClientRect().height / 2 - map[i].height / 2
        }px, ${
            map[i].zPos
        }px) 

        rotateX(${
            map[i].xRot
        }deg)
        `;
        world.appendChild(myNewElement);
    }
}

