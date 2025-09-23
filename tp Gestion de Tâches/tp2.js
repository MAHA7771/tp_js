console.log("Bienvenue ");

let tab=[];
function ajouterTache(){
    let text=document.querySelector("input").value;
    tab.push({texte:text,terminee: false});
    afficherTache();
    
}

function afficherTache(liste=tab){
    let list=document.querySelector("ul");
    list.innerHTML = "";//vider la liste
    liste.forEach((text,index) =>{
        let li=document.createElement("li");
        li.textContent=text.texte;
        let supprimer=document.createElement("button");
        supprimer.textContent="supprimer";
        supprimer.addEventListener("click",()=>{
            tab.splice(index,1)
            afficherTache();
        });
        if(text.terminee){
            li.classList.add("completed");
        }
        let terminer=document.createElement("button");
        terminer.textContent="Terminer";
        terminer.addEventListener("click",()=>{ 
            text.terminee=!text.terminee;
            terminerTache(li);
            sauvegarder();
            afficherTache(); 
        });
        
        list.appendChild(li);
        li.appendChild(supprimer);
        li.appendChild(terminer);
         

    })
    //compteur de tâches
    let terminees = tab.filter(t => t.terminee).length;
    let enCours = tab.length - terminees;
    document.querySelector("#compteur").textContent = `Terminées: ${terminees}, En cours: ${enCours}`;

}
 
function supprimerTache(list){
        list.remove();

}

function terminerTache(list){
        list.classList.toggle("completed");

}

// Sauvegarder dans localStorage
function sauvegarder(){
    localStorage.setItem("taches", JSON.stringify(tab));
}

// Charger au démarrage
window.addEventListener("load", ()=>{
    tab = JSON.parse(localStorage.getItem("taches")) || [];
    afficherTache();
});

//bouton tout supprimer
document.querySelector("#toutSupprimer").addEventListener("click", () => {
    tab = [];
    sauvegarder();
    afficherTache();
});

//champ de recherche
document.querySelector("#recherche").addEventListener("input", (e) => {
    let mot = e.target.value.toLowerCase();
    afficherTache(tab.filter(t => t.texte.toLowerCase().includes(mot)));
});

//  un écouteur sur le botton Ajouter
let ajouter=document.querySelector("#button1");
ajouter.addEventListener("click",ajouterTache);



//  un écouteur sur la touche "Enter"
let input = document.querySelector("input");
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {  
        ajouterTache();       
    }
});
