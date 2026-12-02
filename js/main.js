import { ajoute, ecoute_evenement_modification, ecoute_evenement_suppression, modification } from "./manipulation.js";
import { etat_du_dialog, get_plants, plants, set_etat_du_dialog } from "./state.js";
import { afficher_plants, ajoute_plants, clear_inputs, dialog_ajouter, dialog_annuler, enregistrer, set_error_ajout, update_dashboard, validation_action } from "./ui.js";
import { ajoute_value_check, ecoute_validation_temps_reel, reset_errors } from "./validation.js";



async function start() {
    await get_plants();
    await update_dashboard();
    await afficher_plants(plants);
    ecoute_evenement_modification();
    ecoute_evenement_suppression();
    ecoute_validation_temps_reel();
    console.log(plants);
}

await start();

//-Event listener-//

//Event Registre Config de recherge et de trie


//Event Dialog ajoute plants
ajoute_plants.addEventListener("click",() => {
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
                    afficher_plants(plants);
                    update_dashboard();
                    ecoute_evenement_modification();
                    ecoute_evenement_suppression();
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
                    afficher_plants(plants);
                    update_dashboard();
                    ecoute_evenement_modification();
                    ecoute_evenement_suppression();
                    //push filled value into plans object
                    dialog_ajouter.close();
                })
            }
            break;
        }
        
    
})