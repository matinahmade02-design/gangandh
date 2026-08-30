```javascript
// ==========================================
// اطلاعات هواپیماها
// ==========================================

const aircraftData = {

    "F-22 Raptor": {
        country: "🇺🇸 آمریکا",
        type: "جنگنده برتری هوایی",
        generation: "نسل پنجم",
        service: "2005",
        speed: "حدود 2,410 km/h",
        engine: "2 × Pratt & Whitney F119",
        description:
            "F-22 Raptor یک هواپیمای جنگنده نسل پنجم آمریکایی است که توسط Lockheed Martin و Boeing توسعه داده شد. این هواپیما به دلیل طراحی پنهان‌کار، مانورپذیری و سامانه‌های پیشرفته شناخته می‌شود."
    },

    "F-35 Lightning II": {
        country: "🇺🇸 آمریکا",
        type: "جنگنده چندمنظوره",
        generation: "نسل پنجم",
        service: "2015",
        speed: "حدود 1,930 km/h",
        engine: "1 × Pratt & Whitney F135",
        description:
            "F-35 Lightning II یک خانواده از هواپیماهای جنگنده نسل پنجم است که برای انجام مأموریت‌های مختلف طراحی شده و از فناوری‌های پیشرفته پروازی و پنهان‌کاری استفاده می‌کند."
    },

    "Su-30": {
        country: "🇷🇺 روسیه",
        type: "جنگنده چندمنظوره",
        generation: "نسل 4+",
        service: "دهه 1990",
        speed: "حدود 2,120 km/h",
        engine: "2 × AL-31F",
        description:
            "Su-30 خانواده‌ای از جنگنده‌های دوموتوره روسی است که بر پایه خانواده Su-27 توسعه پیدا کرد. این هواپیما به برد مناسب و قابلیت مانور بالا معروف است."
    },

    "Su-57": {
        country: "🇷🇺 روسیه",
        type: "جنگنده چندمنظوره",
        generation: "نسل پنجم",
        service: "2020",
        speed: "حدود 2,130 km/h",
        engine: "2 × موتور توربوفن",
        description:
            "Su-57 یک جنگنده نسل پنجم روسی است که توسط Sukhoi توسعه داده شده است. طراحی آن بر کاهش بازتاب راداری، عملکرد پروازی و سامانه‌های الکترونیکی پیشرفته تمرکز دارد."
    },

    "JAS 39 Gripen": {
        country: "🇸🇪 سوئد",
        type: "جنگنده چندمنظوره",
        generation: "نسل 4+",
        service: "1996",
        speed: "حدود 2,125 km/h",
        engine: "1 × Volvo RM12 / GE F414",
        description:
            "JAS 39 Gripen یک جنگنده چندمنظوره سوئدی است که توسط Saab ساخته شده است. این هواپیما به اندازه نسبتاً کوچک، هزینه عملیاتی مناسب و طراحی مدرن معروف است."
    }

};


// ==========================================
// جستجو
// ==========================================

const searchInput = document.getElementById("search");
const cards = document.querySelectorAll(".aircraft-card");
const count = document.getElementById("count");
const noResults = document.getElementById("no-results");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const text = this.value.toLowerCase().trim();

        let visible = 0;

        cards.forEach(function (card) {

            const name =
                card.querySelector("h3").textContent.toLowerCase();

            const country =
                card.querySelector(".country").textContent.toLowerCase();

            if (
                name.includes(text) ||
                country.includes(text)
            ) {

                card.style.display = "block";
                visible++;

            } else {

                card.style.display = "none";

            }

        });

        if (count) {
            count.textContent = visible;
        }

        if (noResults) {

            if (visible === 0) {
                noResults.style.display = "block";
            } else {
                noResults.style.display = "none";
            }

        }

    });

}


// ==========================================
// ساخت پنجره اطلاعات
// ==========================================

function showInfo(name) {

    const aircraft = aircraftData[name];

    if (!aircraft) {
        alert("اطلاعات این هواپیما پیدا نشد.");
        return;
    }


    // اگر پنجره قبلی وجود داشت، حذف شود
    const oldModal = document.getElementById("aircraft-modal");

    if (oldModal) {
        oldModal.remove();
    }


    // ساخت پنجره
    const modal = document.createElement("div");

    modal.id = "aircraft-modal";

    modal.innerHTML = `

        <div class="modal-overlay">

            <div class="modal-box">

                <button class="modal-close" onclick="closeInfo()">
                    ×
                </button>

                <div class="modal-header">

                    <span class="modal-icon">✈️</span>

                    <div>

                        <p class="modal-country">
                            ${aircraft.country}
                        </p>

                        <h2>${name}</h2>

                    </div>

                </div>


                <div class="modal-grid">

                    <div class="modal-item">
                        <span>نوع</span>
                        <strong>${aircraft.type}</strong>
                    </div>

                    <div class="modal-item">
                        <span>نسل</span>
                        <strong>${aircraft.generation}</strong>
                    </div>

                    <div class="modal-item">
                        <span>ورود به خدمت</span>
                        <strong>${aircraft.service}</strong>
                    </div>

                    <div class="modal-item">
                        <span>حداکثر سرعت تقریبی</span>
                        <strong>${aircraft.speed}</strong>
                    </div>

                    <div class="modal-item full">
                        <span>موتور</span>
                        <strong>${aircraft.engine}</strong>
                    </div>

                </div>


                <div class="modal-description">

                    <h3>درباره هواپیما</h3>

                    <p>
                        ${aircraft.description}
                    </p>

                </div>


                <button class="modal-ok" onclick="closeInfo()">
                    متوجه شدم ✓
                </button>

            </div>

        </div>
    `;


    document.body.appendChild(modal);

    document.body.style.overflow = "hidden";

}


// ==========================================
// بستن پنجره
// ==========================================

function closeInfo() {

    const modal = document.getElementById("aircraft-modal");

    if (modal) {
        modal.remove();
    }

    document.body.style.overflow = "";

}


// ==========================================
// بستن با کلیک روی پس‌زمینه
// ==========================================

document.addEventListener("click", function (event) {

    if (event.target.classList.contains("modal-overlay")) {
        closeInfo();
    }

});


// ==========================================
// بستن با کلید ESC
// ==========================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeInfo();
    }

});
```
