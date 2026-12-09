/*----Permet de lire un fichier JSON et afficher la data----*/

//Va lire dans le fichier json pour récupérer les infos des planètes
fetch("data_planete.json")
//Alors
.then(rep=>{
  //transforme ce que tu as lut en un objet exploitable
  return rep.json()
})
///Alors
.then(data=>{
  //ma donné est accessible ici
  console.log(data)
  //J'affiche la data en utilisant la fonction si dessous
  affiche(data)
  trierTaille(data)
  trierDistance(data)

})
/*---------------------------------------------------------*/

/*----Fonction d'affichage----*/

//Rôle: affiche dans le document les planetes
//Paramètre: planetes, le tableau de planettes.
//retour: Rien

function affiche (planetes){
//je récupère la balise section avec l'id lesPlanetes
  let section = document.getElementById("lesPlanetes")
//remettre la section à 0
  section.innerHTML = ""
//Je parcours mon tableau de planetes:
//Pour chacune des planètes
planetes.forEach(planete=>{
    //Je construit le template en injectant la donnée
    let template = `<div class="card">
        <img src="image/${planete.image}" alt="">
        <h2>${planete.nom}</h2>
        <h3>Diamètre: ${planete.distanceSoleil} km</h3>
        <p>${planete.description}</p>
    </div>`
    //Je l'envoie dans le document là où je souhaite l'afficher
    //Je rajoute le template dans la selection
    section.innerHTML += template
})
}

/*------------------------------*/

/*----Fonction de trie----*/

//rôle : trier le document par taile
//paramètre: planetes
//Retour: rien
function trierTaille(planetes){
  let bouton=document.getElementById("btnTaille")
  bouton.addEventListener("click",()=>{
    let tableauTrieTaille=planetes.sort((a, b)=> a.diametre -b.diametre);
    affiche(tableauTrieTaille)
  })
}

/*-----------------------*/

/*----Fonction de la distance----*/

//rôle : trier le document par distance du soleil
//paramètre: planetes
//Retour: rien
function trierDistance(planetes){
  let bouton=document.getElementById("btnDistance")
  bouton.addEventListener("click",()=>{
    let tableauTrieDistance=planetes.sort((a, b)=> a.distanceSoleil
 -b.distanceSoleil);
    affiche(tableauTrieDistance)
  })
}
/*-----------------------*/

/*----Fonction de recherche---- */
//rôle: Affiche la planette chercher
//paramètre: planetes
//retour: rien

function afficheLaPlanete(planetes){
  let section = document.getElementById("lesPlanetes")
//remettre la section à 0
  section.innerHTML = ""
//Je parcours mon tableau de planetes:
//Pour chacune des planètes
planetes.forEach(planete=>{
    //Je construit le template en injectant la donnée
    let template = `<div class="card">
        <img src="image/${planete.image}" alt="">
        <h2>${planete.nom}</h2>
        <h3>Diamètre: ${planete.distanceSoleil} km</h3>
        <p>${planete.description}</p>
    </div>`
    //je récupère ce que j'ai tapé dans l'input
    let inputphrase=document.getElementById("search")
    if(inputphrase===planete.nom){
      section.innerHTML += template
    }
    //Je l'envoie dans le document là où je souhaite l'afficher
    //Je rajoute le template dans la selection
    
})
}
/*------------------------------------------ */
