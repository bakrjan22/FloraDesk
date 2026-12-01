import { ajoute_name,category,exposition,quantity_form,price,image, set_error_ajout, } from "./ui.js";

const REGEX_IMG_CHECK = "";

function is_number_only(string) {
    return /^\d+$/.test(string);
}

export function ajoute_value_check() {
    const required = [ajoute_name, category, exposition, quantity_form, price,image];
    if(required[0].value == ""){
        set_error_ajout("Veuillez saisir le Nom");
        return false;
    }
    if(required[1].value == ""){
        set_error_ajout("Veuillez saisir une Catégorie");
        return false;
    }
    if(required[2].value == ""){
        set_error_ajout("Veuillez saisir une Exposition");
        return false
    }
    if(!is_number_only(required[3].value.trim())){
        set_error_ajout("Veuillez saisir une Quantité et la saisir en Nombre");
        return false
    }
    if(!is_number_only(required[4].value.trim())){
        set_error_ajout("Veuillez saisir un Prix");
        return false
    }
    if(required[5].value == ""){
        set_error_ajout("Veuillez saisir une Image");
        return false
    }
    return true;
}