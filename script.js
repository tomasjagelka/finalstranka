window.addEventListener("scroll", () => {

    const cards = document.querySelectorAll(".card,.team-card");

    cards.forEach(card => {

        const position = card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }

    });

});

document.querySelectorAll(".card,.team-card").forEach(card=>{

    card.style.opacity="0";
    card.style.transform="translateY(50px)";
    card.style.transition="0.7s";

});

window.addEventListener("load",()=>window.dispatchEvent(new Event("scroll")));

["searchPlayer","playerSearch"].forEach(id=>{
    const input=document.getElementById(id);
    if(!input) return;
    const items=document.querySelectorAll(".searchable,.player-card");
    input.addEventListener("input",()=>{
        const q=input.value.toLowerCase().trim();
        items.forEach(el=>el.classList.toggle("hidden",!el.textContent.toLowerCase().includes(q)));
    });
});


// Predvyplnenie vyhľadávania z odkazu (hraci.html?q=meno)
(function(){
    const q = new URLSearchParams(location.search).get("q");
    const input = document.getElementById("searchPlayer");
    if(q && input){
        input.value = q;
        input.dispatchEvent(new Event("input"));
    }
})();