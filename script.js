document.querySelectorAll(".keys").forEach(button => {
    button.addEventListener("click", () => {
        let letter=button.dataset.key;
        playSound(letter);
    });
});

document.addEventListener("keydown", function(e){
    let key = e.key.toUpperCase();
    if(key>='A' && key<='Z'){
        playSound(key);
    }
});

function playSound(letter){
    let audio=document.getElementById(letter);
    audio.currentTime=0;
    audio.play();
    let btn=document.querySelector(`[data-key="${letter}"]`);
    if(btn){
        btn.classList.add("active");
        setTimeout(()=>{
            btn.classList.remove("active");
        },120);
    }
}
