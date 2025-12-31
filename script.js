const historyBox = document.getElementById("history");
const periodBox = document.getElementById("period");
const dateBox = document.getElementById("gameDate");
const resultBox = document.getElementById("result");
const timerBox = document.getElementById("timer");

// Get Correct Game Day (5:30 Reset Rule)
function getGameDateObject(){
 let now = new Date();

 if(now.getHours() < 5 || (now.getHours() === 5 && now.getMinutes() < 30)){
   now.setDate(now.getDate() - 1);
 }

 return now;
}

// Game Date Text
function getGameDateText(){
 let d = getGameDateObject();
 let y = d.getFullYear();
 let m = String(d.getMonth()+1).padStart(2,"0");
 let day = String(d.getDate()).padStart(2,"0");
 return `${y}-${m}-${day}`;
}

// Minutes Since Reset
function getMinutesSinceReset(){
 let now = new Date();
 let reset = new Date(now);

 if(now.getHours() < 5 || (now.getHours() === 5 && now.getMinutes() < 30)){
   reset.setDate(reset.getDate() - 1);
 }

 reset.setHours(5,30,0,0);
 return Math.floor((now - reset)/60000) + 1;
}

// Full Period Format
function getPeriodNumber(){
 let d = getGameDateObject();
 let y = d.getFullYear();
 let m = String(d.getMonth()+1).padStart(2,"0");
 let day = String(d.getDate()).padStart(2,"0");
 let period = getMinutesSinceReset();
 return `${y}${m}${day}10001${period}`;
}

// Random 0–9
function generateNumber(){
 return Math.floor(Math.random()*10);
}

// Color Mapping
function colorDefine(num){
 if([1,3,7,9].includes(num)) return `<span class='green'>${num} GREEN</span>`;
 if([2,4,6,8].includes(num)) return `<span class='red'>${num} RED</span>`;
 if(num===5) return `<span class='green'>5 GREEN</span> + <span class='violet'>VIOLET</span>`;
 if(num===0) return `<span class='red'>0 RED</span> + <span class='violet'>VIOLET</span>`;
}

let finalResult = null;

setInterval(()=>{
 let gameDate = getGameDateText();
 dateBox.innerText = gameDate;
 periodBox.innerText = getPeriodNumber();

 let sec = new Date().getSeconds();
 let remaining = 60 - sec;
 timerBox.innerText = remaining + "s";

 // 30 sec pehle result dikhana
 if(remaining === 30){
   finalResult = generateNumber();
   resultBox.innerHTML = "Coming: " + colorDefine(finalResult);
 }

 // Round finish -> Final save to history
 if(remaining === 1 && finalResult !== null){
   let li = document.createElement("li");
   li.innerHTML = colorDefine(finalResult);
   historyBox.prepend(li);
   if(historyBox.children.length > 50)
     historyBox.removeChild(historyBox.lastChild);
 }

},1000);