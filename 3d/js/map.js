let myMap = [
    {
        name: "front",
        opacity: 0.7,
        bgColor: "blueviolet", 
        xPos: 200, 
        yPos: 300,
        zPos: 0, 
        xRot: 0, 
        width: 200, 
        height: 200,
        bgImage: "url('/3d/assets/bricks_red.jpg')",
        bgSize: "200% 200%"
    }, 
    {
        name: "back",
        opacity: 0.7,
        bgColor: "black", 
        xPos: 200, 
        yPos: 300,
        zPos: -200, 
        xRot: 0, 
        width: 200, 
        height: 200,
        bgImage: "url('/3d/assets/bricks_red.jpg')",
        bgSize: "200% 200%"
    }, 
    {
        name: "top",
        opacity: 0.7, 
        bgColor: "rgb(243, 26, 11)", 
        xPos: 200, 
        yPos: 200,
        zPos: -100, 
        xRot: 90, 
        width: 200, 
        height: 200
    }, 
    {
        name: "bottom",
        opacity: 0.7,
        bgColor: "rgb(241, 198, 4)", 
        xPos: 200, 
        yPos: 400,
        zPos: -100, 
        xRot: 90, 
        width: 200, 
        height: 200
    }
];

myMap2 = [
    {
        name: "floor",
        opacity: 1,
        bgColor: "rgba(9, 134, 5, 1)", 
        xPos: 0, 
        yPos: 100,
        zPos: 0, 
        xRot: 90, 
        yRot: 0, 
        zRot: 0, 
        width: 2000, 
        height: 2000,
        bgImage: "url('/3d/assets/sandy_floor.jpg')",
        bgSize: "5% 5%"
    }, 
    {
        name: "wall_front",
        opacity: 1,
        bgColor: "rgba(9, 134, 5, 1)", 
        xPos: 0, 
        yPos: 0,
        zPos: -1000, 
        xRot: 0, 
        yRot: 0, 
        zRot: 0, 
        width: 2000, 
        height: 200,
        bgImage: "url('/3d/assets/bricks_red.jpg')",
        bgSize: "50% 300%"
    }
];