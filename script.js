// INITIALISATION EMAILJS

emailjs.init({
    publicKey: "5mh7Y-8OmLLiPHeZX",

    limitRate: {
        id: "ex-ia",
        throttle: 10000
    }
});

// ENVOI DU FORMULAIRE AVEC EMAILJS

const formulaire = document.querySelector("#formulaire");

formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "Ronald7+",
        "template_wvejqqg",
        formulaire
    ).then(function() {

        alert("Message envoyé avec succès ! EX_IA vous remercie.");
        formulaire.reset();

    }, function(error) {

        alert("Erreur lors de l'envoi. Réessayez.");

        console.log(error);

    });

});

// STATISTIQUES ANIMEES

// STATISTIQUES ANIMEES

const compteurs = document.querySelectorAll(".compteur");

const observateur = new IntersectionObserver(function(entrees) {

    entrees.forEach(function(entree) {

        if (entree.isIntersecting) {

            const compteur = entree.target;
            const cible = Number(compteur.dataset.cible);

            let nombre = 0;

            const animation = setInterval(function() {

                nombre++;

                compteur.textContent = nombre;

                if (nombre >= cible) {
                    clearInterval(animation);
                    compteur.textContent = cible + "+";
                }

            }, 50);

            observateur.unobserve(compteur);
        }

    });

});

compteurs.forEach(function(compteur) {
    observateur.observe(compteur);
});

// BOUTON RETOUR EN HAUT

const boutonHaut = document.querySelector("#retour-haut");

boutonHaut.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// MENU MOBILE

const boutonMenu = document.querySelector("#menu-mobile");
const navigation = document.querySelector("#navigation");

boutonMenu.addEventListener("click", function() {

    navigation.querySelector("ul").classList.toggle("menu-ouvert");

});