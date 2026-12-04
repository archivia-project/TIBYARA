import {auth} from "./firebase-config.js";
import {onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
onAuthStateChanged(auth,user=>{
 const area=document.getElementById("accountActions");if(!area)return;
 const bn=localStorage.getItem("tibyara-language")==="bn";
 if(user){area.innerHTML='<a class="account-link primary" href="./account.html">'+(bn?"আমার অ্যাকাউন্ট":"My Account")+'</a>';}
 else{area.innerHTML='<a class="account-link" href="./login.html">'+(bn?"লগইন":"Sign in")+'</a><a class="account-link primary" href="./signup.html">'+(bn?"যোগ দিন":"Join TIBYARA")+'</a>';}
});