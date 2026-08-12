const days=document.querySelector(".days");
const hours=document.querySelector(".hours");
const minutes=document.querySelector(".minutes");
const seconds=document.querySelector(".seconds");
//-------------------------------------------------
let date = new Date("Dec 31 ,2026 23:59:59").getTime();
//------------------------------------------------


let count=setInterval(function(){

//--------------------------------------------------
let date_now= new Date().getTime();
let dif = date-date_now;
//-------------------------------------------------

//days
//----------------
let day = Math.floor(dif/(1000*60*60*24));
days.textContent= day;
//----------------

//hours
//----------------
let hour = Math.floor(dif%(1000*60*60*24)/(1000*60*60))
hours.textContent= hour;
//----------------

// minutes
//----------------
let minute= Math.floor(dif%(1000*60*60)/(1000*60))
minutes.textContent= minute;
//----------------

// seconds
//----------------
let second= Math.floor(dif%(1000*60)/(1000))
seconds.textContent= second;
//----------------

},1000)
    
