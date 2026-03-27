var random_Var_1 = Math.ceil(Math.random()*6);
var random_Var_2 = Math.ceil(Math.random()*6);
var my_Path_1 ="images/dice"+random_Var_1+".png" ;
var my_Path_2 ="images/dice"+random_Var_2+".png" ;
document.querySelector(".img1").setAttribute("src",my_Path_1);
document.querySelector(".img2").setAttribute("src",my_Path_2 );


if(random_Var_1>random_Var_2){
   document.querySelector(".para").innerHTML="<h3> Player 1 is winner<h3>";
}
else if (random_Var_1<random_Var_2){
   document.querySelector(".para").innerHTML="<h3> Player 2 is winner<h3>"

}
else {
   document.querySelector(".para").innerHTML="<h3> TIE among player. Rematch<h3>"
}
document.querySelector(".para")