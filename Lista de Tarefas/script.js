const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const observationModal = document.getElementById("observation-modal");
const taskTitle = document.getElementById("task-title");
const observationText = document.getElementById("observation-text");
const saveObsBtn = document.getElementById("save-obs-btn");
const backObsBtn = document.getElementById("back-obs-btn");
const closeModalBtn = document.getElementsByClassName("close-button")[0];

let currentTaskIndex = null;

function addTask(){
    if(inputBox.value === ''){
        alert("Você precisa escrever algo!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = `<span>${inputBox.value}</span>`;

        let statusSelect = document.createElement("select");
        statusSelect.innerHTML = `
            <option value="nao-iniciado">Não Iniciado</option>
            <option value="iniciado">Iniciado</option>
            <option value="completo">Completo</option>
        `;
        statusSelect.className = "status-select";

        statusSelect.addEventListener("change", function() {
            const taskSpan = this.parentElement.querySelector('span');
            if (this.value === "completo") {
                taskSpan.classList.add("checked");
            } else {
                taskSpan.classList.remove("checked");
            }
            saveData();
        });

        li.appendChild(statusSelect);

        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);

        listContainer.appendChild(li);
    }
    inputBox.value = "";
    saveData();
}

// Abre o modal de observações ao clicar na tarefa
listContainer.addEventListener("click", function(e){
    // Verifica se o clique foi em um elemento 'li' e não nos outros controles
    if(e.target.tagName === "LI" || e.target.tagName === "SPAN" && e.target.parentNode.tagName === "LI"){
        // Ignora cliques no botão de remover ou no select de status
        if (e.target.tagName === "SPAN" && e.target.innerHTML === "×" || e.target.tagName === "SELECT"){
            return;
        }

        const taskLi = e.target.closest('li');
        currentTaskIndex = Array.from(listContainer.children).indexOf(taskLi);
        
        taskTitle.textContent = taskLi.querySelector('span').textContent;
        const savedObs = getObservation(currentTaskIndex);
        observationText.value = savedObs || '';
        
        observationModal.style.display = "block";
    }

    // Lógica para remover a tarefa ao clicar no 'x'
    if (e.target.tagName === "SPAN" && e.target.innerHTML === "×"){
        const taskLi = e.target.parentElement;
        const index = Array.from(listContainer.children).indexOf(taskLi);
        removeObservation(index); // Remove a observação do localStorage
        taskLi.remove();
        saveData();
    }

}, false);

// Eventos do modal
closeModalBtn.onclick = function() {
    observationModal.style.display = "none";
};

backObsBtn.onclick = function() {
    observationModal.style.display = "none";
};

saveObsBtn.onclick = function() {
    saveObservation(currentTaskIndex, observationText.value);
    observationModal.style.display = "none";
};

window.onclick = function(event) {
    if (event.target === observationModal) {
        observationModal.style.display = "none";
    }
};

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
    const statusSelects = listContainer.querySelectorAll('.status-select');
    statusSelects.forEach(select => {
        select.addEventListener('change', function() {
            const taskSpan = this.parentElement.querySelector('span');
            if (select.value === "completo") {
                taskSpan.classList.add("checked");
            } else {
                taskSpan.classList.remove("checked");
            }
            saveData();
        });
    });
}

function saveObservation(index, observation) {
    let observations = JSON.parse(localStorage.getItem("observations")) || {};
    observations[index] = observation;
    localStorage.setItem("observations", JSON.stringify(observations));
}

function getObservation(index) {
    let observations = JSON.parse(localStorage.getItem("observations")) || {};
    return observations[index];
}

function removeObservation(index) {
    let observations = JSON.parse(localStorage.getItem("observations")) || {};
    delete observations[index];
    localStorage.setItem("observations", JSON.stringify(observations));
}

showTask();
