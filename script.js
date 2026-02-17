let password = "Ejike_0808";
let score = 0;

// length check
if(password.length >= 8){
  score++
}

// uppercase
for(let i =0; i < password.length; i++){
  if(password[i] >= "A" && password[i] <= "Z"){
    score++
    break;
  }
}

// lowercase
for(let i=0; i<password.length; i++){
  if(password[i] >= "a" && password[i] <= "z"){
    score++
    break;
  }
}

// Number
for(let i=0; i<password.length; i++){
  if(password[i] >= "0" && password[i] <= "9"){
    score++
    break;
  }
}

// special character
if(password.includes("@")===true || password.includes("_")===true || password.includes("&")===true || password.includes("#")===true){
  score ++;
}
/*for(let i=0; i<password.length; i++){
  if(password[i] >= "@" && password[i] <= ""){
    score++
    break;
  }
}*/

let strength = "";

if(score <= 2){
  strength = "Weak";
}else if(score <= 4){
  strength = "Medium";
}else{
  strength = "Strong";
}

console.log(strength);



// password length
/*if (password === "") {
  message = "Please enter your password";
  console.log(message);
} else if (password.length < 5) {
  message = "Password length must be at least 8 characters";
  strength = "Weak";
  console.log(message);
  console.log(strength);
} else if (password.length < 8) {
  message = "Password length must be at least 8 characters";
  strength = "Medium";
  console.log(message);
  console.log(strength);
} else if (password.length > 8) {
  strength = "Strong";
  console.log(strength);
}*/

/*// Uppercase, lowercase, special character and number

let hasUpperCase = false;
let haslowerCase = false;
let hasNumber = false;


for (let i = 0; i < password.length; i++) {
  let char = password[i];

  if(char >= "A" && password <= "Z" ){
    hasUpperCase = true;
  }else if(char >= "a" && password <= "z" ){
    haslowerCase = true;
  }else if(char >= "0" && password <= "9" ){
    hasNumber = true;
  }
}

if (password.length < 5) {
  message = "Password length must be at least 8 characters";
  strength = "Weak";
  console.log(message);
}else if (!hasUpperCase && !haslowerCase && !hasNumber) {
  strength = "Weak";
  console.log(strength);
}else if (password.length > 8) {
  strength = "Strong";
  console.log(strength);
} else if (hasUpperCase && haslowerCase && hasNumber) {
  strength = "Strong";
  console.log(strength);
} else {
  strength = "Medium";
  console.log(strength);
} */

