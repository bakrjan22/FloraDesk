import { ajoute, ecoute_evenement_modification, ecoute_evenement_suppression, modification } from "./manipulation.js";
import { etat_du_dialog, get_plants, plants, set_etat_du_dialog } from "./state.js";
import { afficher_plants, ajoute_plants, clear_inputs, dialog_ajouter, dialog_annuler, enregistrer, error_ajout, referance, set_error_ajout, update_dashboard, validation_action } from "./ui.js";
import { ajoute_value_check, ecoute_validation_temps_reel, reset_errors } from "./validation.js";


function rafraichir(){
    const visibles = afficher_plants(plants);
    init_listeners(visibles);
    update_dashboard();
}

//Set les event listner sur les button des plants afficher via leur id, cette fonction sert a etre sur que les button dune plants on bien des evenement lister
export function init_listeners(plants_afficher){
    ecoute_evenement_modification(plants_afficher);
    ecoute_evenement_suppression(plants_afficher);
}

async function start() {
    await get_plants();
    await update_dashboard();
    afficher_plants(plants);
    ecoute_evenement_modification(plants);
    ecoute_evenement_suppression(plants);
    ecoute_validation_temps_reel();
    console.log(plants);
}

await start();

//-Event listener-//

//Event Registre Config de recherge et de trie


//Event Dialog ajoute plants
ajoute_plants.addEventListener("click",() => {
    set_etat_du_dialog("En Ajout");
    clear_inputs();
    reset_errors();
    dialog_ajouter.showModal();
});
dialog_annuler.addEventListener("click",() => {
    error_ajout.style.visibility = "hidden";
    dialog_ajouter.close();
    set_etat_du_dialog("En Ajout");
    clear_inputs();
    reset_errors();
});
enregistrer.addEventListener("click",(e) => {
    e.preventDefault();
    switch(etat_du_dialog){
        case "En Ajout":
            if(!ajoute_value_check()){

            }else{
                error_ajout.style.visibility = "hidden";
                validation_action(() => {
                    ajoute();
                    clear_inputs();
                    rafraichir();
                    console.log("Ajout avec succes");
                    dialog_ajouter.close();
                });
            }
                break;
        case "En modification":
            if(!ajoute_value_check()){

            }else {
                console.log("modificqtion effectuer");
                validation_action(() => {
                    modification();
                    clear_inputs();
                    rafraichir();
                    set_etat_du_dialog("En Ajout");
                    dialog_ajouter.close();
                })
            }
            break;
        }
        
    
})
