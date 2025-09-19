window.onload=function(){
  alert("Welcome to Al-Nabeel Store for Perfumes, Accessories, and Gifts 🌸");
}
document.addEventListener("DOMContentLoaded",function(){
  const form=document.querySelector("form");
  form.addEventListener("submit",function(e){
    const name=document.getElementById("Name").value.trim();
    const email=document.getElementById("email").value.trim();
    const subject=document.getElementById("subject").value.trim();
    const message=document.getElementById("Message").value.trim();
    if(name===""||email===""||subject===""||message===""){
      e.preventDefault();
      alert("Please fill in all fields.");
    }else{
      alert("Your message has been sent successfully!");
    }
  });
});

const backToTopBtn=document.createElement("button");
backToTopBtn.innerText="⬆";
backToTopBtn.id="backToTop";
document.body.appendChild(backToTopBtn);
backToTopBtn.style.position="fixed";
backToTopBtn.style.bottom="20px";
backToTopBtn.style.right="20px";
backToTopBtn.style.padding="10px 15px";
backToTopBtn.style.background="purple";
backToTopBtn.style.color="white";
backToTopBtn.style.border="none";
backToTopBtn.style.borderRadius="50%";
backToTopBtn.style.cursor="pointer";
backToTopBtn.style.display="none";

window.onscroll=function(){
  if(document.body.scrollTop>200||document.documentElement.scrollTop>200){
    backToTopBtn.style.display="block";
  }else{
    backToTopBtn.style.display="none";
  }
};

backToTopBtn.onclick=function(){
  window.scrollTo({top:0,behavior:"smooth"});
};

const buttons=document.querySelectorAll(".btn");
buttons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    btn.style.transform="scale(0.95)";
    setTimeout(()=>{btn.style.transform="scale(1)";},150);
  });
});