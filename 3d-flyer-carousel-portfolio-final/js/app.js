const carousel=document.getElementById("carousel");
const panel=document.getElementById("panel");
const panelContent=document.getElementById("panelContent");
const prev=document.getElementById("prev");
const next=document.getElementById("next");
const close=document.getElementById("close");
const scene=document.getElementById("scene");

const pages=[
  {title:"О себе",desc:"Кто я",html:`<h1>О СЕБЕ</h1><p>Меня зовут Пулатов Нодирхон. Фулл‑стек программист, 4 года опыта, дизайнер.</p>`},
  {title:"Проекты",desc:"Работы",html:`<h1>ПРОЕКТЫ</h1><p>Галерея проектов и дизайнов.</p>`},
  {title:"Контакты",desc:"Связь",html:`<h1>КОНТАКТЫ</h1><p>Телефон: +998 90 123 45 67<br>Email: example@mail.com<br>Telegram: @username</p>`}
];

const step=360/pages.length;
let rot=0,target=0,focus=null;

pages.forEach((p,i)=>{
  const c=document.createElement("div");
  c.className="card";
  c.innerHTML=`<h3>${p.title}</h3><p>${p.desc}</p><div class="img"></div>`;
  c.onclick=()=>{
    if(focus!==i){focus=i;target=-(i*step);}
    else open(p);
  };
  carousel.appendChild(c);
});

const cards=[...document.querySelectorAll(".card")];

function update(){
  cards.forEach((c,i)=>{
    c.style.transform=`rotateY(${i*step}deg) translateZ(var(--radius)) rotateY(${-rot*0.04}deg)`;
  });
  /* HERE IS THE IMPORTANT PART:
     translateZ(-700px) pushes the WHOLE carousel away from the camera
     without changing distances between flyers */
  carousel.style.transform=`translateZ(-700px) rotateY(${rot}deg)`;
}

function loop(){
  rot+=(target-rot)*0.14;
  update();
  requestAnimationFrame(loop);
}
loop();

scene.addEventListener("wheel",e=>target+=e.deltaY*0.22,{passive:true});
prev.onclick=()=>target+=step;
next.onclick=()=>target-=step;

function open(p){
  panelContent.innerHTML=p.html;
  panel.classList.add("open");
}
close.onclick=()=>{panel.classList.remove("open");focus=null;}
