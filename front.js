// 🌍 LANGUAGE DATA
// GET LOGIN USER
const user = JSON.parse(localStorage.getItem("loggedInUser"));

if (user) {
    document.getElementById("welcomeUser").innerText =
        "Welcome, " + user.a + " 👋";
}
const langData = {
    en: {
        home: "Home",
        about: "About",
        career: "Careers",
        faq: "FAQs",
        title1: "Travel Smart.",
        title2: "Book Easy & Enjoy it",
        fromLabel: "From",
        toLabel: "To",
        dateLabel: "Journey Date",
        passLabel: "Passengers",
        from: "Leaving From",
        to: "Going To",
        btn: "Search Buses",
        passengers: ["1 Passenger", "2 Passengers", "3 Passengers"]
    },
    ta: {
        home: "முகப்பு",
        about: "பற்றி",
        career: "வேலை",
        faq: "கேள்விகள்",
        title1: "சரியாக பயணம் செய்",
        title2: "எளிதாக பதிவு செய்",
        fromLabel: "எங்கிருந்து",
        toLabel: "எங்கே",
        dateLabel: "பயண தேதி",
        passLabel: "பயணிகள்",
        from: "புறப்படும் இடம்",
        to: "செல்லும் இடம்",
        btn: "பஸ் தேடு",
        passengers: ["1 பயணி", "2 பயணிகள்", "3 பயணிகள்"]
    }
};

// 🌐 LANGUAGE SWITCH
document.getElementById("langSelect").addEventListener("change", function () {
    const lang = this.value;
    const d = langData[lang];

    home.innerText = d.home;
    about.innerText = d.about;
    career.innerText = d.career;
    faq.innerText = d.faq;

    title1.innerText = d.title1;
    title2.innerText = d.title2;

    fromLabel.innerText = d.fromLabel;
    toLabel.innerText = d.toLabel;
    dateLabel.innerText = d.dateLabel;
    passLabel.innerText = d.passLabel;

    from.placeholder = d.from;
    to.placeholder = d.to;

    searchBtn.innerText = d.btn;

    const select = document.getElementById("passengers");
    select.innerHTML = "";
    d.passengers.forEach(p => {
        const opt = document.createElement("option");
        opt.textContent = p;
        select.appendChild(opt);
    });

    localStorage.setItem("lang", lang);
});

// LOAD LANGUAGE
window.onload = () => {
    const lang = localStorage.getItem("lang") || "en";
    document.getElementById("langSelect").value = lang;
    document.getElementById("langSelect").dispatchEvent(new Event("change"));
};

// 🌍 CITY LIST
const cities = [
    { en: "Chennai", ta: "சென்னை" },
    { en: "Madurai", ta: "மதுரை" },
    { en: "Coimbatore", ta: "கோயம்புத்தூர்" },
    { en: "Trichy", ta: "திருச்சி" }
];

// RECENT
function getRecent() {
    return JSON.parse(localStorage.getItem("recent")) || [];
}

function saveRecent(city) {
    let r = getRecent().filter(c => c !== city);
    r.unshift(city);
    localStorage.setItem("recent", JSON.stringify(r.slice(0, 5)));
}

// AUTOCOMPLETE
document.querySelectorAll(".city-input").forEach(input => {

    const box = document.createElement("div");
    box.classList.add("suggestions");
    input.parentNode.appendChild(box);

    input.addEventListener("input", () => {
        const val = input.value.toLowerCase();
        box.innerHTML = "";

        if (!val) {
            getRecent().forEach(c => {
                const d = document.createElement("div");
                d.textContent = c;
                d.onclick = () => input.value = c;
                box.appendChild(d);
            });
            return;
        }

        cities.forEach(c => {
            if (c.en.toLowerCase().includes(val) || c.ta.includes(val)) {
                const d = document.createElement("div");
                d.textContent = c.en;
                d.onclick = () => {
                    input.value = c.en;
                    saveRecent(c.en);
                    box.innerHTML = "";
                };
                box.appendChild(d);
            }
        });
    });
});