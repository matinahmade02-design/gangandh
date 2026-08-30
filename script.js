```javascript
const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".aircraft-card");
const count = document.getElementById("count");
const noResults = document.getElementById("no-results");


// ==========================
// جستجوی هواپیما
// ==========================

searchInput.addEventListener("input", function () {

    const text = this.value.toLowerCase().trim();

    let visible = 0;

    cards.forEach(function (card) {

        const name = card.querySelector("h3").textContent.toLowerCase();
        const country = card.querySelector(".country").textContent.toLowerCase();

        if (
            name.includes(text) ||
            country.includes(text)
        ) {
            card.style.display = "block";
            visible++;
        } 
        else {
            card.style.display = "none";
        }

    });

    count.textContent = visible;

    if (visible === 0) {
        noResults.style.display = "block";
    } 
    else {
        noResults.style.display = "none";
    }

});


// ==========================
// دکمه اطلاعات بیشتر
// ==========================

function showInfo(name) {

    alert(
        "✈️ " + name +
        "\n\nاطلاعات کامل این هواپیما به‌زودی اضافه می‌شود."
    );

}


// ==========================
// انیمیشن کارت‌ها
// ==========================

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);


cards.forEach(function (card) {
    observer.observe(card);
});
```
