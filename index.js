const characters =["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
const pswd = {
  len: 16,
  pswd1: document.getElementById("ps1"),
  pswd2: document.getElementById("ps2")
}
function randchar(){
    return characters[Math.floor(Math.random() * characters.length)];
}
function genpass(){
    pswd.pswd1.textContent = ""
    pswd.pswd2.textContent = ""
    for (let i = 0;i<pswd.len;i++){
        pswd.pswd1.textContent+=randchar()
        pswd.pswd2.textContent+=randchar()
    }
}
const pass = document.getElementById("gp");
pass.addEventListener("click", genpass);

function copy(){
    
}

if (pswd.pswd1) {
  pswd.pswd1.addEventListener("click", () => {
    const text = pswd.pswd1.textContent || "";
    navigator.clipboard.writeText(text);
  });
}
if (pswd.pswd2) {
  pswd.pswd2.addEventListener("click", () => {
    const text = pswd.pswd2.textContent || "";
    navigator.clipboard.writeText(text);
  });
}