import { afficher_plants, quantity, referance, valeur } from "./ui.js";

export let plants = [];
export let etat_du_dialog = "En Ajout"; // || "En modification" ceci permet de savoir si on est en mode ajout ou en mode modification.
export let modification_pour = "";

export let config_filtre = {
    recherche:"",
    category:"",
    trie_par:"",

    fill_recherche(val){
        this.recherche = val;
        
    },
    fill_category(val){
        this.category = val;
    },
    fill_trie_par(val){
        this.trie_par = val
    }
};



//Function qui modifie les etats
export function set_etat_du_dialog(nouvel_etat) {
    etat_du_dialog = nouvel_etat;
}
export function set_modification_pour(nouvel_etat) {
    modification_pour = nouvel_etat;
}
export async function get_plants() {
    try {
        let responce = await fetch('../data/plants.json');
        let obj = await responce.json();
        plants = obj.plants;
    }catch(err){
        console.log("Error gettings plants values cause : ",err);
    }
}
