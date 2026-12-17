let world = document.getElementById("world");
let myNewElement;

drawWorld(myMap2);
// drawWorld(myMap);

let dz = 0, velZ = 0, dx = 0, velX = 0;

document.addEventListener("keydown", (e) => {
    // console.log(e.code);
    if(e.code === "KeyW"){
        velZ = 15;
    }
    if(e.code === "KeyS"){
        velZ = -15;
    }
    
});

document.addEventListener("keyup", (e) => {
    velZ = 0;
});

function update(){
    dz += velZ;
    world.style.transform = `translate3d(${0}px, ${0}px, ${0+dz}px)`;
}

game = setInterval(update, 100);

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

        rotateY(${
            map[i].yRot
        }deg)

        rotateZ(${
            map[i].zRot
        }deg)
        `;
        world.appendChild(myNewElement);
    }
}

