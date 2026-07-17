function omikujishow(){
var array = new Array("大吉","中吉","小吉");
var x = Math.random();
var y = 3*x;
var z = Math.floor(y);
var omikujiview = array[z];
var object = document.getElementById("omikuji");
object.innerText = omikujiview;
if(omikujiview == array[0]){object.style.color = "red";}
else if(omikujiview == array[1]){object.style.color = "blue";}
else if(omikujiview == array[2]){object.style.color = "green";}

}