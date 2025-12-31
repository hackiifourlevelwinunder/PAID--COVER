(function(){
 let key = prompt("Enter Access Key:");
 if(key !== "VIP001@"){
   document.write("<h2 style='color:red;text-align:center;'>ACCESS DENIED</h2>");
   throw new Error("Blocked");
 }
})();