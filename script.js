
function filterNews(category) {

    let cards = document.querySelectorAll(".news-card");

    cards.forEach(function(card) {

        if (category === "All" ||
            card.dataset.category === category) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

}
