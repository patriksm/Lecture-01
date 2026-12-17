const DEG = Math.PI / 180;

let world = document.getElementById("world");
let myNewElement;

function player(x, y, z, rx, ry, rz){
    this.x = x;
    this.y = y; 
    this.z = z;
    this.rx = rx;
    this.ry = ry;
    this.rz = rz;
}

drawWorld(myMap2);
// drawWorld(myMap);

let dz = 0, velZ = 0, dx = 0, velX = 0, velRy = 0;

let pawn = new player(0, 0, 0, 0, 0, 0);

document.addEventListener("keydown", (e) => {
    // console.log(e.code);
    if(e.code === "KeyW"){
        velZ = 5;
    }
    if(e.code === "KeyS"){
        velZ = -5;
    }

    if(e.code === "KeyD"){
        velX = -5;
    }
    if(e.code === "KeyA"){
        velX = +5;
    }
    if(e.code === "ArrowRight"){
        velRy = 1;
    }
    if(e.code === "ArrowLeft"){
        velRy = -1;
    }
});

document.addEventListener("keyup", (e) => {
    if(e.code === "KeyW"){
        velZ = 0;
    }
    if(e.code === "KeyS"){
        velZ = 0;
    }

    if(e.code === "KeyD"){
        velX = 0;
    }
    if(e.code === "KeyA"){
        velX = 0;
    }
    if(e.code === "ArrowRight"){
        velRy = 0;
    }
    if(e.code === "ArrowLeft"){
        velRy = 0;
    }
});

function update(){
    pawn.x += -(velX * Math.cos(pawn.ry * DEG) - velZ * Math.sin(pawn.ry * DEG));
    pawn.z += velX * Math.sin(pawn.ry * DEG) + velZ * Math.cos(pawn.ry * DEG);
    // pawn.z += velZ;
    // pawn.x += velX;
    pawn.ry += velRy;
    world.style.transform = `translateZ(${600 - 0}px) 
    rotateX(${pawn.rx}deg) rotateY(${pawn.ry}deg) rotateZ(${pawn.rz}deg)
    translate3d(${-pawn.x}px, ${pawn.y}px, ${pawn.z}px)`;
}

game = setInterval(update, 10);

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

