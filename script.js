function loadingAnimation(){
    var tl = gsap.timeline();
    tl.from(".line h1",{
        y:150,
        stagger:0.2,
        duration:0.6,
        delay:0.5
    });
    tl.from("#line1-part1, .line h2",{
        opacity:0,
        onStart:function(){
            var h5timer = document.querySelector("#line1-part1 h5")
            var grow = 0
            var interval = setInterval(function(){
                if(grow<100){
                    grow++
                    h5timer.textContent = grow
                }else{
                    clearInterval(interval)
                }
            },30)
        }
    });
    tl.to("#loader",{
        opacity:0,
        duration:0.3,
        delay:3
    });
    tl.from("#page1",{
        duration:0.7,
        delay:0.2,
        y:900,
        opacity:1,
        ease:"Power4.out",
    });
    tl.to("#loader",{
        display:"none",
    });
    tl.from("#hero1 h1,#hero2 h1,#hero3 h2,#hero3 h4,#hero4 h1",{
        y:110,
        stagger:0.2,
        delay:-1
    });
    
}
function cursorAnimation(){
    document.addEventListener("mousemove",function(dets){
    gsap.to("#crsr",{
        left:dets.x,
        top:dets.y,
    });
    });
    Shery.makeMagnet("#nav-part2 h4" /* Element to target.*/, {
  //Parameters are optional.
    ease: "cubic-bezier(10, 10, 10, 10)",
     duration: 0.3,
    });
}

let vidbox = document.querySelectorAll("#video-container");
function videoHover(){
    vidbox.addEventListener("mouseenter",function(){
        console.log("heh");
    });
}
cursorAnimation();
loadingAnimation();
videoHover();


