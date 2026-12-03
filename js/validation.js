import { ajoute_name,category,exposition,quantity_form,price,image, set_error_ajout, nom_scientific } from "./ui.js";

function is_number_only(string,exclue = "") {
    if (string === "") return false;
    if (exclue !== "" && (string[0] === exclue || string[string.length - 1] === exclue)) {
        return false;
    }
    let exclus = 0;
    for(let i = 0; i < string.length;i++){
        if(exclue !== "" && string[i] === exclue){
            exclus++;
            if(exclus > 1){
                return false;
            }
            continue;
        }
        
        if(string[i] < "0" || string[i] > "9"){
            return false;
        }
    }
    return true;
}
function set_error(champ, message) {
    document.getElementById(champ.id+"-error").textContent = message;
    champ.setAttribute("aria-invalid", message === "" ? "false" : "true");
}
function regle_nom() {
    const v = ajoute_name.value.trim();
    if(v === "") return "Veuillez saisir le Nom";
    if(v.length < 2) return "Minimum 2 caractères";
    return "";
}
function regle_nom_scien() {
    const v = nom_scientific.value.trim();
    if(v === "") return "Veuillez saisir le Nom Scientific";
    if(v.length < 2) return "Minimum 2 caractères";
    return "";
}
function regle_categorie() {
    if(category.value === ""){
        return "Veuillez choisir une Catégorie";
    }
    return "";
}
function regle_exposition() {
    if(exposition.value === ""){
        return "Veuillez choisir une Exposition";
    }
    return "";
}
function regle_quantite() {
    let v = quantity_form.value.trim();
    if(v < "0") return "La quantite doit être un nombre entier";
    if(!is_number_only(v,null)){
        return "La quantite doit être un nombre";
    }
    return "";
}
function regle_prix() {
    let v = price.value.trim();
    if(!is_number_only(v,".")){
        return "Le prix doit etre un nombre";
    }
    if(Number(v) <= 0) {
        return "Le prix doit etre superieur a 0";
    }
    return "";
}
function regle_image() {
    const v = image.value.trim();
    if (v === "") return "";
    return /^https?:\/\/.+\..+/.test(v) ? "" : "URL invalide";
}
function verifier_champ(champ, regle) {
    const message = regle();
    set_error(champ, message);
    return message === "";
}
export function ajoute_value_check() {
    let valide = true;

    if (!verifier_champ(ajoute_name, regle_nom)) valide = false;
    if (!verifier_champ(nom_scientific, regle_nom_scien)) valide = false;
    if (!verifier_champ(category, regle_categorie)) valide = false;
    if (!verifier_champ(exposition, regle_exposition)) valide = false;
    if (!verifier_champ(quantity_form, regle_quantite)) valide = false;
    if (!verifier_champ(price, regle_prix)) valide = false;
    if (!verifier_champ(image, regle_image)) valide = false;
    return valide;
}
export function ecoute_validation_temps_reel() {
    ajoute_name.addEventListener("input", () => verifier_champ(ajoute_name, regle_nom));
    category.addEventListener("change", () => verifier_champ(category, regle_categorie));
    exposition.addEventListener("change", () => verifier_champ(exposition, regle_exposition));
    quantity_form.addEventListener("input", () => verifier_champ(quantity_form, regle_quantite));
    price.addEventListener("input", () => verifier_champ(price, regle_prix));
    image.addEventListener("input", () => verifier_champ(image, regle_image));
    nom_scientific.addEventListener("input", () => verifier_champ(nom_scientific, regle_nom_scien));
}
export function reset_errors() {
    [ajoute_name, category, exposition, quantity_form, price, image,nom_scientific]
        .forEach(champ => set_error(champ, ""));
}