const hamburger = document.getElementById("hamburger");
const overlay = document.getElementById("overlay");
const navbar1 = document.querySelector(".navbar1")
const card1 = document.querySelectorAll(".card1")
const img = document.querySelectorAll(".card1 img")
const h1 = document.querySelectorAll(".card1 h1")
const h2 = document.querySelectorAll(".card1 h2")
const p = document.querySelectorAll(".card1 p")

const loadtext2 = document.querySelector(".loadtext2")
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  overlay.classList.toggle("active");
  navbar1.classList.toggle("active")
});

window.addEventListener('load', () => {
  const loadtext1 = document.querySelector(".loadtext1");
  const loadtext2 = document.querySelector(".loadtext2");

  const tl = gsap.timeline();

  tl.fromTo(loadtext1,
    {
      x:-100,
      opacity:0
    },
    {
      x:0,
      opacity:1,
      duration:0.8
    }
  )
  tl.fromTo(loadtext2,
    {
      x:100,
      opacity:0
    },
    {
      x:0,
      opacity:1,
      duration:0.8
    },
  "<")
   tl.fromTo(".loadtext",
    {
     y:0,
     transformOrigin:"top center"
    },
    {
     y:-50,
     rotation:"5deg",
     ease:"back.out(1.7)",
     scale:1.5,
     duration:0.5
    }
   )
  // ローダー非表示
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1200); // timelineのdurationとstaggerを考慮して少し長めに
});


const heroImages = document.querySelectorAll('.hero-img');
let currentIndex = 0;

// 最初の画像を表示
heroImages[currentIndex].classList.add('active');

function nextImage() {
  heroImages[currentIndex].classList.remove('active');
  currentIndex = (currentIndex + 1) % heroImages.length;
  heroImages[currentIndex].classList.add('active');
}

// 1秒後に最初の切り替え
setTimeout(() => {
  nextImage();
  // その後は5秒ごとに切り替え
  setInterval(nextImage, 5000);
}, 1000);


window.addEventListener("load", () => {
  // タブレットサイズ (max-width: 768px)
  if (window.matchMedia("(max-width: 768px)").matches) {
card1.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1,scrollTrigger:{trigger:element,start:"top 80%"}})});
h1.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1,scrollTrigger:{trigger:element,start:"top 90%"}})});
h2.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1.9,scrollTrigger:{trigger:element,start:"top 90%"}})});
p.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1.4,scrollTrigger:{trigger:element,start:"top 90%"}})});
img.forEach(element=>{gsap.fromTo(element,{y:60,opacity:0},{y:0,opacity:1,duration:2,scrollTrigger:{trigger:element,start:"top 90%"}})});

  }

  // 大画面サイズ (min-width: 996px)
  if (window.matchMedia("(min-width: 997px)").matches) {
card1.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1,scrollTrigger:{trigger:element,start:"top 80%"}})});
h1.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1,scrollTrigger:{trigger:element,start:"top 90%"}})});
h2.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1.9,scrollTrigger:{trigger:element,start:"top 90%"}})});
p.forEach(element=>{gsap.fromTo(element,{y:100,opacity:0},{y:0,opacity:1,duration:1.4,scrollTrigger:{trigger:element,start:"top 90%"}})});
img.forEach(element=>{gsap.fromTo(element,{y:60,opacity:0},{y:0,opacity:1,duration:2,scrollTrigger:{trigger:element,start:"top 90%"}})});

    // ここに大画面用の処理を書く
  }
});

const form = document.getElementById('contactForm');
const formSteps = document.querySelectorAll('.form-step');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');
const submitBtn = document.getElementById('submit-btn');
const steps = document.querySelectorAll('.step-bar .step');

let currentStep = 0;

function showStep(step) {
  formSteps.forEach((fs, index) => fs.classList.toggle('active', index === step));
  steps.forEach((s, index) => {
    s.classList.remove('active','completed');
    if(index < step) s.classList.add('completed');
    if(index === step) s.classList.add('active');
  });
}

function validateStep() {
  const inputs = formSteps[currentStep].querySelectorAll('input');
  let valid = true;
  inputs.forEach(input => {
    const error = input.nextElementSibling;
    if(input.value.trim() === '') {
      error.style.display = 'block';
      valid = false;
    } else {
      error.style.display = 'none';
    }
  });
  return valid;
}

nextBtn.addEventListener('click', () => {
  if(validateStep()) {
    // 確認画面に値をセット
    document.getElementById('confirmName').textContent = document.getElementById('name').value;
    document.getElementById('confirmPhone').textContent = document.getElementById('phone').value;
    document.getElementById('confirmEmail').textContent = document.getElementById('email').value;
    document.getElementById('confirmMessage').textContent = document.getElementById('message').value;
    currentStep++;
    showStep(currentStep);
  }
});

prevBtn.addEventListener('click', () => {
  currentStep--;
  showStep(currentStep);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // メッセージを表示
  const successMsg = document.getElementById('successMsg');
  successMsg.textContent = '送信完了しました！';

  // フォームをリセットしたい場合は少し待ってからリセット
  setTimeout(() => {
    form.reset();
    currentStep = 0;
    showStep(currentStep);
    successMsg.textContent = ''; // メッセージを消す
  }, 3000); // 3秒後にリセット
});

const formGroup = document.querySelectorAll(".form-group")
gsap.fromTo(formGroup,{
   opacity:0,
   y:50
},
{
   opacity:1,
   y:0,
   duration:1.5,
   stagger:0.3,
   scrollTrigger:{
    trigger:formGroup,
    start:"top center"
   }
})
const animation = document.querySelectorAll(".text-animation")
gsap.fromTo(animation,{
  x:500,
  opacity:0
}
,
{
  x:0,
  opacity:1,
  duration:1,
  ease:"power1.inOut",
  scrollTrigger:{
    trigger:animation,
    start:"top center"
  },
  stagger:0.1
})
const head = document.querySelectorAll(".head")
head.forEach(element => {
gsap.fromTo(element,{
  opacity:0,
  rotation:"10deg",
  y:100,
  transformOrigin:"top center"
},
{
  rotation:0,
  y:0,
  opacity:1,
  duration:1,
  ease:"power1.inOut",
  scrollTrigger:{
    trigger:element,
    start:"top center"
  }
})
});
const step = document.querySelectorAll(".step")
gsap.fromTo(step,
  {
    opacity:0
  },
  {
    opacity:1,
    stagger:0.4,
    duration:1,
    scrollTrigger:{
      trigger:step,
      start:"top center"
    }
  }
)