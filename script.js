/* =====================================
   CŒURS FLOTTANTS
===================================== */

const heartsContainer =
    document.getElementById("hearts");


function createHeart() {

    const heart =
        document.createElement("span");


    heart.classList.add(
        "heart"
    );


    heart.innerHTML = "♡";


    /*
        POSITION ALÉATOIRE
        sur toute la largeur
    */

    heart.style.left =
        Math.random() * 100 + "vw";


    /*
        Taille différente
    */

    heart.style.fontSize =
        Math.random() * 18 + 12 + "px";


    /*
        Durée différente
    */

    const duration =
        Math.random() * 7 + 7;


    heart.style.animationDuration =
        duration + "s";


    /*
        Délai différent
    */

    heart.style.animationDelay =
        Math.random() * 1.5 + "s";


    /*
        Plusieurs couleurs
        beige / doré
    */

    const colors = [

        "#b99569",
        "#c8a978",
        "#a98559",
        "#d4b987",
        "#9b774e"

    ];


    heart.style.color =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];


    heartsContainer.appendChild(
        heart
    );


    /*
        Supprimer après
        l'animation
    */

    setTimeout(
        function () {

            heart.remove();

        },
        (duration + 2) * 1000
    );

}


/*
    Première vague de cœurs
*/

for (
    let i = 0;
    i < 30;
    i++
) {

    setTimeout(
        createHeart,
        i * 250
    );

}


/*
    Continuer à faire
    apparaître des cœurs
*/

setInterval(
    createHeart,
    450
);



/* =====================================
   CADEAU
===================================== */

const gift =
    document.getElementById(
        "gift"
    );


const welcome =
    document.getElementById(
        "welcome"
    );


const birthday =
    document.getElementById(
        "birthday"
    );


const clickText =
    document.querySelector(
        ".click-text"
    );


/*
    Quand on clique
*/

gift.addEventListener(
    "click",
    function () {

        /*
            Éviter plusieurs clics
        */

        gift.style.pointerEvents =
            "none";


        /*
            Ouvrir le cadeau
        */

        gift.classList.add(
            "open"
        );


        /*
            Faire disparaître
            le petit texte
        */

        clickText.style.opacity =
            "0";


        /*
            Attendre que le cadeau
            s'ouvre
        */

        setTimeout(
            function () {

                welcome.style.opacity =
                    "0";

                welcome.style.transform =
                    "scale(1.1)";

            },
            700
        );


        /*
            Afficher le message
        */

        setTimeout(
            function () {

                welcome.style.display =
                    "none";

                birthday.style.display =
                    "flex";

            },
            1200
        );

    }
);