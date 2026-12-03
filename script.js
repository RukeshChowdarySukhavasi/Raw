(() => {
  const stage = document.getElementById("buttonStage");
  const noButton = document.getElementById("noButton");
  const yesButton = document.getElementById("yesButton");
  const hint = document.getElementById("hint");
  const overlay = document.getElementById("successOverlay");
  const closeSuccess = document.getElementById("closeSuccess");
  const petals = document.getElementById("petals");

  // Ten escape positions, then return to the starting position and repeat.
  const positions = [
    [0.08,0.02],[0.63,0.02],[0.68,0.70],[0.03,0.70],[0.35,0.02],
    [0.36,0.72],[0.02,0.37],[0.69,0.37],[0.18,0.02],[0.55,0.70]
  ];
  let attempts = 0;
  let home = null;

  function rememberHome() {
    const sr = stage.getBoundingClientRect();
    const br = noButton.getBoundingClientRect();
    home = {left:br.left-sr.left,top:br.top-sr.top};
  }

  function moveNoButton(event) {
    if (event) { event.preventDefault(); event.stopPropagation(); }
    if (!home) rememberHome();
    noButton.classList.add("is-floating");
    const maxLeft = Math.max(0,stage.clientWidth-noButton.offsetWidth);
    const maxTop = Math.max(0,Math.max(stage.clientHeight,170)-noButton.offsetHeight);
    if (attempts > 0 && attempts % 10 === 0) {
      noButton.style.left = Math.max(0,Math.min(maxLeft,home.left))+"px";
      noButton.style.top = Math.max(0,Math.min(maxTop,home.top))+"px";
      hint.innerHTML = 'Back where I started... but still not that easy <span>♡</span>';
      attempts = 0;
      return;
    }
    const p = positions[attempts % positions.length];
    noButton.style.left = Math.min(maxLeft,Math.round(p[0]*maxLeft))+"px";
    noButton.style.top = Math.min(maxTop,Math.round(p[1]*maxTop))+"px";
    attempts++;
    hint.innerHTML = 'Nope, try again... <span>♡</span>';
  }

  noButton.addEventListener("pointerenter",moveNoButton);
  noButton.addEventListener("pointerdown",moveNoButton);
  noButton.addEventListener("click",moveNoButton);
  noButton.addEventListener("touchstart",moveNoButton,{passive:false});
  noButton.addEventListener("focus",moveNoButton);
  noButton.addEventListener("keydown",moveNoButton);

  yesButton.addEventListener("click",() => {
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden","false");
    burstHearts();
  });
  closeSuccess.addEventListener("click",() => {
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden","true");
  });

  function burstHearts() {
    const symbols=["♡","♥","✿","✧"];
    for(let i=0;i<24;i++){
      const item=document.createElement("span");
      item.className="petal";
      item.textContent=symbols[Math.floor(Math.random()*symbols.length)];
      item.style.left=(Math.random()*100)+"%";
      item.style.fontSize=(12+Math.random()*18)+"px";
      item.style.animationDuration=(3+Math.random()*3)+"s";
      petals.appendChild(item);
      setTimeout(()=>item.remove(),6500);
    }
  }

  setInterval(()=>{
    const item=document.createElement("span");
    item.className="petal";
    item.textContent=Math.random()>.5?"♡":"✧";
    item.style.left=(Math.random()*100)+"%";
    item.style.fontSize=(10+Math.random()*13)+"px";
    item.style.animationDuration=(7+Math.random()*5)+"s";
    petals.appendChild(item);
    setTimeout(()=>item.remove(),13000);
  },1100);

  window.addEventListener("resize",()=>{if(!noButton.classList.contains("is-floating"))home=null;});
})();