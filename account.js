import {auth,googleProvider} from "./firebase-config.js";
import {onAuthStateChanged,updateProfile,sendEmailVerification,updatePassword,EmailAuthProvider,reauthenticateWithCredential,reauthenticateWithPopup,deleteUser,signOut} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
(()=>{
 const $=id=>document.getElementById(id);let currentUser=null;
 let lang=localStorage.getItem("tibyara-language")==="bn"?"bn":"en";
 const say=(en,bn,error=false)=>{const el=$("mainStatus");if(!el)return;el.textContent=lang==="bn"?bn:en;el.classList.add("show");el.classList.toggle("error",error);};
 const providers=()=>currentUser?.providerData?.map(p=>p.providerId)||[];
 const hasPassword=()=>providers().includes("password");
 const theme=()=>{const dark=localStorage.getItem("tibyara-theme")==="dark";document.body.classList.toggle("dark",dark);const b=$("themeBtn");if(b)b.textContent=dark?"☀":"☾";};
 const applyLanguage=()=>{document.documentElement.lang=lang;document.querySelectorAll("[data-en][data-bn]").forEach(el=>el.textContent=el.dataset[lang]);$("langBtn").textContent=lang==="en"?"বাংলা":"English";};
 $("themeBtn")?.addEventListener("click",()=>{localStorage.setItem("tibyara-theme",document.body.classList.contains("dark")?"light":"dark");theme();});theme();applyLanguage();
 $("langBtn")?.addEventListener("click",()=>{lang=lang==="bn"?"en":"bn";applyLanguage();localStorage.setItem("tibyara-language",lang);});
 onAuthStateChanged(auth,user=>{
  if(!user){location.replace("./login.html");return;}
  currentUser=user;
  const name=user.displayName||user.email?.split("@")[0]||"TIBYARA Member";
  $("displayName").textContent=name;$("emailText").textContent=user.email||"";$("fullName").value=user.displayName||"";
  $("verifyState").textContent=user.emailVerified?"Verified":"Not verified";
  $("memberSince").textContent=user.metadata?.creationTime?new Date(user.metadata.creationTime).toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}):"—";
  $("resendVerification").hidden=user.emailVerified||!hasPassword();$("verificationActions").hidden=user.emailVerified||!hasPassword();$("profileEmail").value=user.email||"";
  $("passwordPanel").hidden=!hasPassword();
  $("passwordNote").hidden=hasPassword();
 });
 $("profileForm").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser)return;const displayName=$("fullName").value.trim();if(displayName.length<2){say("Please enter a name with at least 2 characters.","কমপক্ষে ২ অক্ষরের নাম লিখুন।",true);return;}try{await updateProfile(currentUser,{displayName});$("displayName").textContent=displayName;say("Your profile has been updated.","আপনার প্রোফাইল আপডেট হয়েছে।");}catch(err){say("Could not update your profile. Please sign in again and retry.","প্রোফাইল আপডেট করা যায়নি। আবার লগইন করে চেষ্টা করুন।",true);console.error(err);}});
 $("resendVerification").addEventListener("click",async()=>{try{await sendEmailVerification(currentUser);say("Verification email sent. Check your inbox and spam folder.","ভেরিফিকেশন ইমেইল পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।");}catch(err){say("Could not send the email. Please wait a little and try again.","ইমেইল পাঠানো যায়নি। কিছুক্ষণ পর আবার চেষ্টা করুন।",true);console.error(err);}});
 $("passwordForm").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser||!hasPassword())return;const oldPass=$("currentPassword").value,newPass=$("newPassword").value;if(newPass.length<6){say("New password must contain at least 6 characters.","নতুন পাসওয়ার্ডে কমপক্ষে ৬টি অক্ষর থাকতে হবে।",true);return;}try{await reauthenticateWithCredential(currentUser,EmailAuthProvider.credential(currentUser.email,oldPass));await updatePassword(currentUser,newPass);$("passwordForm").reset();say("Your password has been changed.","আপনার পাসওয়ার্ড পরিবর্তন হয়েছে।");}catch(err){say(err.code==="auth/wrong-password"||err.code==="auth/invalid-credential"?"Current password is incorrect.":"Could not change password. Please sign in again and retry.","বর্তমান পাসওয়ার্ড ভুল অথবা পুনরায় লগইন প্রয়োজন।",true);console.error(err);}});
 $("logoutBtn").addEventListener("click",async()=>{try{await signOut(auth);location.replace("./index.html");}catch(err){say("Sign out failed. Please try again.","লগআউট করা যায়নি। আবার চেষ্টা করুন।",true);}});
 $("deleteAccountBtn").addEventListener("click",async()=>{if(!currentUser)return;const confirmed=confirm("Permanently delete your TIBYARA account? This cannot be undone.");if(!confirmed)return;try{if(hasPassword()){const password=prompt("Enter your current password to confirm:");if(!password)return;await reauthenticateWithCredential(currentUser,EmailAuthProvider.credential(currentUser.email,password));}else if(providers().includes("google.com")){await reauthenticateWithPopup(currentUser,googleProvider);}else{say("Please sign in again before deleting your account.","অ্যাকাউন্ট মুছতে আবার লগইন করুন।",true);return;}await deleteUser(currentUser);location.replace("./index.html");}catch(err){say("Account could not be deleted. You may need to sign in again.","অ্যাকাউন্ট মুছে ফেলা যায়নি। আবার লগইন করে চেষ্টা করুন।",true);console.error(err);}});
})();