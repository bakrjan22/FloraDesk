import { config_filtre, etat_du_dialog, modification_pour, plants, set_etat_du_dialog, set_modification_pour } from "./state.js";
import { ajoute_name,category,exposition,quantity_form,price,image, set_error_ajout, dialog_ajouter, afficher_plants, update_dashboard, validation_action, nom_scientific, } from "./ui.js";


function id_existe(id) {
    for (let i = 0; i < plants.length; i++) {
        if (plants[i].id === id) {
            return true;
        }
    }
    return false;
}
export function ajoute() {
    let new_id = plants.length + 1;
    while (id_existe("plt-" + new_id)) {
        new_id++;
    }
    let forma = "plt-"+new_id;
    
    plants.push({
        id:forma,
        name:ajoute_name.value,
        scientificName:nom_scientific.value,
        category:category.value,
        exposition:exposition.value,
        quantity:Number(quantity_form.value),
        price:Number(price.value),
        image:image.value ? image.value : "../assets/img/nopic.png",
    });
    console.log(image.value);
    
}
function find_plants_by_id(plant_id){
    let index = plants.findIndex(plant => plant.id === plant_id);
    return [plants[index],index]
}
export function supprimer(plant_id){
    let index = find_plants_by_id(plant_id)[1];
    if(index === -1){return};
    plants.splice(index,1);
}
export function fill_input(plant_id){
    let edite_for = find_plants_by_id(plant_id);
    dialog_ajouter.showModal();
    ajoute_name.value = edite_for[0].name;
    category.value = edite_for[0].category;
    exposition.value = edite_for[0].exposition;
    quantity_form.value = edite_for[0].quantity;
    price.value = edite_for[0].price;
    image.value = edite_for[0].image;
    nom_scientific.value = edite_for[0].scientificName;
}
//Fix
export function modification() {
    let replace_by_index = find_plants_by_id(modification_pour)[1];
    console.log(replace_by_index);
    
    plants[replace_by_index] = {
        id:modification_pour,
        name:ajoute_name.value,
        category:category.value,
        exposition:exposition.value,
        quantity:Number(quantity_form.value),
        price:Number(price.value),
        scientificName:nom_scientific.value,
        image:image.value ? image.value : "../assets/img/nopic.png",
    }
}
export function ecoute_evenement_modification(plants_afficher){
    plants_afficher.forEach(plant => {
        let modification_button = document.getElementById(plant.id);
        modification_button.addEventListener("click",() => {
            set_etat_du_dialog("En modification");
            fill_input(plant.id);
            set_modification_pour(plant.id)
            
        })
    })
}
export function ecoute_evenement_suppression(plants_afficher){
    plants_afficher.forEach(plant => {
        let supprimer_button = document.getElementById(plant.id+"sup");
        supprimer_button.addEventListener("click",() => {
            console.log(111);
            validation_action(() => {
                supprimer(plant.id);
                const visibles = afficher_plants(plants);
                ecoute_evenement_suppression(visibles);
                ecoute_evenement_modification(visibles);
                update_dashboard();
            })
        })
    })
}
export function filtrage(plants) {
    const recherche = config_filtre.recherche.trim().toLowerCase();
    const categorie = config_filtre.category;
    const trie_par = config_filtre.trie_par;
    
    let plants_ = plants.filter(plant => plant.name.toLowerCase().includes(recherche) || plant.scientificName.toLowerCase().includes(recherche) )
    
    if(categorie !== ""){
        plants_ = plants_.filter(plant => plant.category === categorie);
    }
    if(trie_par !== ""){
        switch(trie_par){
            case "name-asc":
              plants_ = plants_.sort((a,b) => a.name.localeCompare(b.name));
            break;
            case "name-desc":
              plants_ = plants_.sort((a,b) => b.name.localeCompare(a.name));
            break;
            case "price-asc":
              plants_ = plants_.sort((a,b) => a.price - b.price);
            break;
            case "price-desc":
              plants_ = plants_.sort((a,b) => b.price - a.price);
            break;
            case "qty-asc":
              plants_ = plants_.sort((a,b) => a.quantity - b.quantity);
            break;
            case "qty-desc":
              plants_ = plants_.sort((a,b) => b.quantity - a.quantity);
            break;
        }
    }
    return plants_;
}