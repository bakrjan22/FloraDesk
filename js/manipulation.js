import { etat_du_dialog, modification_pour, plants, set_etat_du_dialog, set_modification_pour } from "./state.js";
import { ajoute_name,category,exposition,quantity_form,price,image, set_error_ajout, dialog_ajouter, afficher_plants, update_dashboard, validation_action, } from "./ui.js";

export function ajoute() {
    let new_id = plants.length + 1;
    let forma = "plt-"+new_id;
    
    plants.push({
        id:forma,
        name:ajoute_name.value,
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
    console.log(find_plants_by_id(plant_id)[1]);
    plants.splice(
        find_plants_by_id(plant_id)[1]
        ,1);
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
}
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
        image:image.value,
    }
}
export function ecoute_evenement_modification(){
    plants.forEach(plant => {
        let modification_button = document.getElementById(plant.id);
        modification_button.addEventListener("click",() => {
            set_etat_du_dialog("En modification");
            fill_input(plant.id);
            set_modification_pour(plant.id)
            
        })
    })
}
export function ecoute_evenement_suppression(){
    plants.forEach(plant => {
        let supprimer_button = document.getElementById(plant.id+"sup");
        supprimer_button.addEventListener("click",() => {
            console.log(111);
            validation_action(() => {
                supprimer(plant.id);
            afficher_plants(plants);
            ecoute_evenement_suppression();
            ecoute_evenement_modification();
            update_dashboard();
            })
        })
    })
}