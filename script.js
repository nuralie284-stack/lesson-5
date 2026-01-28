const buttonsEl = document.querySelectorAll("button");
const inputEl = document.getElementById('ptm')

for(let i=0; i < buttonsEl.length; i++) {
    buttonsEl[i].addEventListener("click", () => {
        const buttonPressed = buttonsEl[i].textContent;
        if(buttonPressed==="C") {
            joopTura();
        } else if ( buttonPressed=== "=") {
            joop();
        } else {
            esepte(buttonPressed);
        }
    });
}
function joopTura() {
    inputEl.value="";
}
 function joop() {
    inputEl.value = eval(inputEl.value);
 }
function esepte(buttonPressed) {
 inputEl.value += buttonPressed;
}



