let homeScreen=document.getElementById("home-screen");
let guestScreen=document.getElementById("guest-screen");
let totalHome=0;
let totalGuest=0;

function pointOneHome(){
  totalHome++;
  homeScreen.textContent=totalHome;
}

function pointTwoHome(){
  totalHome += 2;
  homeScreen.textContent=totalHome;
}

function pointThreeHome(){
  totalHome += 3;
  homeScreen.textContent=totalHome;
}


function pointOneGuest(){
  totalGuest++;
  guestScreen.textContent=totalGuest;
}

function pointTwoGuest(){
  totalGuest += 2;
  guestScreen.textContent=totalGuest;
}

function pointThreeGuest(){
  totalGuest += 3;
  guestScreen.textContent=totalGuest;
}

