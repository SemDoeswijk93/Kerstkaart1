
const c = document.getElementById("Kerstboom");
const g = c.getContext("2d");

function drawHuis(x, y, size){
    g.beginPath();
    g.rect(x, y, size, size); 
    g.fillStyle = "red"; 
    g.fill();

    g.beginPath();
    g.lineTo(x + 30,y + -20);
    g.lineTo(x + 50,y + 0);
    g.lineTo(x + 0, y + 0);
    g.fillStyle = "brown";
    g.fill();
    g.stroke();

    g.beginPath();
    g.rect(x + 17, y + 15, 20, 20)
    g.fillStyle = "lightblue"
    g.fill();
    g.stroke();
}
// Lucht
g.rect(0, 0, 800, 310);
g.fillStyle = "lightblue";
g.fill();
// Kerstboom Bladeren
g.beginPath();
g.moveTo(500, 400);
g.lineTo(550, 450);
g.lineTo(500, 450);
g.lineTo(300, 450);
g.lineTo(350, 400);
g.lineTo(300, 400);
g.lineTo(375, 350);
g.lineTo(325, 350);
g.lineTo(400, 300);
g.lineTo(350, 300);
g.lineTo(425, 250);
g.lineTo(475, 300);
g.lineTo(450, 300);
g.lineTo(500, 350);
g.lineTo(475, 350);
g.lineTo(525, 400);
g.lineTo(500, 400);
g.fillStyle = "green";
g.fill();
g.stroke();
// Kerstboom Stam  
g.beginPath();
g.moveTo(450, 450);
g.lineTo(450, 525);
g.lineTo(400, 525);
g.lineTo(400, 450);
g.fillStyle = "brown";
g.fill();
g.stroke();
g.beginPath();
// Kerstballen
g.arc(405,310, 10, 0, 2 * Math.PI);
g.fillStyle = "red";
g.fill();
g.stroke();
g.beginPath();
g.arc(390,375, 10, 0, 2 * Math.PI);
g.fillStyle = "blue";
g.fill();
g.stroke();
g.beginPath();
g.arc(460,385, 10, 0, 2 * Math.PI);
g.fillStyle = "purple";
g.fill();
g.stroke();
g.beginPath();
g.arc(483,415, 10, 0, 2 * Math.PI);
g.fillStyle = "red";
g.fill();
g.stroke();
g.beginPath();
g.arc(363,415, 10, 0, 2 * Math.PI);
g.fillStyle = "purple";
g.fill();
g.stroke();
g.beginPath();
g.arc(463,343, 10, 0, 2 * Math.PI);
g.fillStyle = "blue";
g.fill();
g.stroke();

//huis function
drawHuis(600, 280, 50);
drawHuis(100, 280, 50);
drawHuis(0, 280, 50);
drawHuis(700, 280, 50);