const pulsante = document.getElementById("addButton");
const inputField = document.getElementById("inputFieldCheckboxName");
const fieldset = document.getElementById("CheckboxField");
const cancella= document.getElementById("deleteButton");

const dot = document.querySelector(".cursor-dot");

        window.addEventListener("mousemove", (e) => {
          dot.style.left = e.clientX + "px";
          dot.style.top = e.clientY + "px";
        });        


pulsante.addEventListener("click", function () { 
    
    if(document.getElementById("inputFieldCheckboxName").value == ""){
        alert(
            "assign a name for it to work"
        )
        return;
    };

    
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    const label = document.createElement('label');
    label.textContent = " " + inputField.value; 

    label.prepend(checkbox);
    fieldset.appendChild(label);

    saveData();
    document.getElementById("inputFieldCheckboxName").value = "";
    
});
cancella.addEventListener("click", function () {
    const tutteLeLabel = fieldset.querySelectorAll('label');

    tutteLeLabel.forEach(function (labelSingola) {
    
        const laSuaCheckbox = labelSingola.querySelector('input');

        if (laSuaCheckbox.checked) {
            labelSingola.remove();
        }
    });
    saveData();
});
function saveData(){
    const inputs=fieldset.querySelectorAll('label');
    const text= [];
    inputs.forEach(inputs => {
        text.push(inputs.textContent);
    });
    localStorage.setItem('text',JSON.stringify(text));
}
function loadData(){
    const dataTake = JSON.parse(localStorage.getItem("text")); 
    console.log(dataTake);
    dataTake.forEach(data => {
        console.log(data);
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        const label = document.createElement('label');
        label.textContent = " " + data; 

        label.prepend(checkbox);
        fieldset.appendChild(label);

        })

}

loadData();
