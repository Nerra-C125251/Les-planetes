let planetes = [
  {
    "nom": "Mercure",
    "image": "mercure.jpg"
  },
  {
    "nom": "Vénus",
    "image": "venus.jpg"
  },
  {
    "nom": "Terre",
    "image": "terre.jpg"
  },
  {
    "nom": "Mars",
    "image": "mars.jpg"
  },
  {
    "nom": "Jupiter",
    "image": "jupiter.jpg"
  },
  {
    "nom": "Saturne",
    "image": "saturne.jpg"
  },
  {
    "nom": "Uranus",
    "image": "uranus.jpg"
  },
  {
    "nom": "Neptune",
    "image": "neptune.jpg"
  }
]

let section = document.getElementById("lesPlanetes")
//Je parcours mon tableau de planetes:
//Pour chacune des planètes

planetes.forEach(planete=>{
    //Je construit le template en injectant la donnée
    let template = `<div class="card">
        <img src="images_planetes/${planete.image}" alt="">
        <h2>${planete.nom}</h2>
    </div>`
    //Je l'envoie dans le document là où je souhaite l'afficher
    //Je rajoute le template dans la selection
    section.innerHTML += template
})



