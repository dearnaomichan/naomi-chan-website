// navbar
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Hamburger Toggle
    const burger = document.querySelector('.navbar-burger');
    const menu = document.getElementById(burger?.dataset.target);

    if (burger && menu) {
      burger.addEventListener('click', () => {
        burger.classList.toggle('is-active');
        menu.classList.toggle('is-active');
        burger.setAttribute('aria-expanded', burger.classList.contains('is-active'));
      });
    }

    // 2. Light / Dark Theme Switches (Mobile + Desktop)
    const switches = document.querySelectorAll('.theme-switch');

    function syncSwitches(theme) {
      const isDark = theme === 'dark';
      switches.forEach((btn) => {
        btn.setAttribute('aria-checked', isDark ? 'true' : 'false');
      });
    }

    // Sync initial state on page load
    syncSwitches(document.documentElement.getAttribute('data-theme'));

    switches.forEach((btn) => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        syncSwitches(next);
      });
    });
  });



  // Live Clocks: My Time (Seattle / Pacific) vs. Visitor Time
const myTimeEl = document.getElementById('my-time');
const visitorTimeEl = document.getElementById('visitor-time');

if (myTimeEl && visitorTimeEl) {
  const myTimeFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const visitorTimeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  function updateClocks() {
    const now = new Date();
    myTimeEl.textContent = myTimeFormatter.format(now);
    visitorTimeEl.textContent = visitorTimeFormatter.format(now);
  }

  updateClocks();
  setInterval(updateClocks, 1000);
}




// home hero animation 
gsap.registerPlugin(Draggable);

const nameHeading = document.querySelector('.split-float-name');
const heroBounds = document.querySelector('#hero-bounds');

if (nameHeading && heroBounds) {
  const rawText = nameHeading.textContent.trim();
  nameHeading.innerHTML = '';

  // 1. Split text into individual spans while preserving word spaces
  const chars = [];
  rawText.split('').forEach((char) => {
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');

    if (char === ' ') {
      span.className = 'split-space';
      span.innerHTML = '&nbsp;';
    } else {
      span.className = 'split-char';
      span.textContent = char;
      chars.push(span);
    }
    nameHeading.appendChild(span);
  });

  // 2. Entrance animation + continuous organic float on page load
  const floatTweens = new Map();

  function startFloat(el, delay = 0) {
    const tween = gsap.to(el, {
      y: `+=${gsap.utils.random(-12, -6)}`,
      rotation: gsap.utils.random(-4, 4),
      duration: gsap.utils.random(2.0, 3.2),
      delay,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      smartWrap: true
    });
    floatTweens.set(el, tween);
  }

  // Respect OS reduced-motion settings
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Staggered drop-in on page load, then start floating
  gsap.from(chars, {
    y: 24,
    opacity: 0,
    duration: 0.7,
    stagger: 0.04,
    ease: 'back.out(1.7)',
    onComplete: () => {
      if (!prefersReducedMotion) {
        chars.forEach((char, i) => startFloat(char, i * 0.08));
      }
    },
  });

  // 3. Make each letter draggable strictly within #hero-bounds
  chars.forEach((char) => {
    Draggable.create(char, {
      type: 'x,y',
      bounds: heroBounds,
      edgeResistance: 0.85,
      onPress() {
        // Kill the active float loop so it doesn't fight the user's cursor
        const activeTween = floatTweens.get(char);
        if (activeTween) activeTween.kill();
        gsap.to(char, { scale: 1.15, duration: 0.15 });
      },
      onRelease() {
        gsap.to(char, { scale: 1, duration: 0.2 });
        // Resume floating gently from wherever the user dropped the letter
        if (!prefersReducedMotion) {
          startFloat(char, 0.1);
        }
      },
    });
  });
}


// mouse creep

    gsap.set(".mouse-creep", {xPercent: -50, yPercent: -120});
    
    let xTo = gsap.quickTo(".mouse-creep", "x", {duration: 0.5, ease: "power.out"}),
        yTo = gsap.quickTo(".mouse-creep", "y", {duration: 0.5, ease: "power.out"});
    
    window.addEventListener("mousemove", e => {
      xTo(e.clientX);
      yTo(e.clientY);
    });
    
    
    


// link split text and load in
gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

let split = SplitText.create(".job-role", {
    type: "words"
})

gsap.from(split.words, {
    yPercent: "random([-100,100])",
    rotation: "random([-15,15])",
    ease: "back.out",
    autoAlpha:0,
    stagger: {
        amount: .5,
        from: "random",
        // repeat: -1,
        // yoyo: true
    }
})


let introText = SplitText.create(".intro-text", {
    type: "words"
})

gsap.from(introText.words, {
    scrollTrigger: ".intro-text",
    yPercent: "random([-100,100])",
    rotation: "random([-15,15])",
    ease: "back.out",
    autoAlpha:0,
    stagger: {
        amount: .5,
        from: "random",
        // repeat: -1,
        // yoyo: true
    }
})



// navbar links animation
const items = document.querySelectorAll("a.navbar-item")
gsap.defaults({duration:0.3})


items.forEach(function(item, index){
// Split the link text into individual character elements
    const split = SplitText.create(item, {
        type: "chars",
        charsClass: "nav-char"
      });

// Ensure inline characters can transform cleanly
    // gsap.set(split.chars, { display: "inline-block" });

// check each item in the query selector all
const tl = gsap.timeline({ paused: true });
    tl.to(split.chars, {
        y: -5,
        duration: 0.10,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
        stagger: 0.04
    });

//check which item is being hovered and what its supposed to do
// common mouse events! 
	item.addEventListener("mouseenter", function(){
		tl.restart()
	})
	// ^play timeline
	
	// item.addEventListener("mouseleave", function(){
	// 	tl.reverse()
	// })
	// reverse timeline
	
})

