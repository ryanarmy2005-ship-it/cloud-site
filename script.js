
let flowers = [
    {
        name: "Daisy",
        image: "images/daisy.jpg.jpg",
        meaning: "ترمز زهرة الأقحوان إلى البراءة والنقاء والبدايات الجديدة."
    },
    {
        name: "Carnation",
        image: "images/carnation.jpg.jpg",
        meaning: "ترمز زهرة القرنفل إلى المحبة والإعجاب والتقدير."
    },
    {
        name: "Jasmine",
        image: "images/jasmin.jpg.jpg",
        meaning: "ترمز زهرة الياسمين إلى النقاء واللطف والجمال."
    },
    {
        name: "Sunflower",
        image: "images/sunflower.jpg.jpg",
        meaning: "ترمز زهرة عباد الشمس إلى السعادة والتفاؤل والوفاء."
    },
    {
        name: "Tulip",
        image: "images/tulip.jpg.jpg",
        meaning: "ترمز زهرة التوليب إلى الحب والأناقة والبدايات الجميلة."
    },
    {
        name: "Peony",
        image: "images/peony.jpg.jpg",
        meaning: "ترمز زهرة الفاوانيا إلى الازدهار والحظ السعيد."
    },
    {
        name: "Lily",
        image: "images/lily.jpg.jpg",
        meaning: "ترمز زهرة الزنبق إلى النقاء والصفاء والجمال."
    },
    {
        name: "Lavender",
        image: "images/lavender.jpg.jpg",
        meaning: "ترمز زهرة اللافندر إلى الهدوء والسكينة والسلام."
    }
];

let currentFlower = 0;

function showFlower() {
    document.getElementById("flowerName").textContent =
        flowers[currentFlower].name;

    document.getElementById("flowerImage").src =
        flowers[currentFlower].image;

    document.getElementById("flowerMeaning").textContent =
        flowers[currentFlower].meaning;
}

function searchFlower() {
    let searchText = document.getElementById("search").value.toLowerCase().trim();

    let flowerIndex = flowers.findIndex(function(flower) {
        return flower.name.toLowerCase() === searchText;
    });

    if (flowerIndex !== -1) {
        currentFlower = flowerIndex;
        document.getElementById("flowerBook").style.display = "block";
        showFlower();
    } else {
        alert("Flower not found!");
    }
}

function nextPage() {
    currentFlower++;

    if (currentFlower >= flowers.length) {
        currentFlower = 0;
    }

    showFlower();
}

function previousPage() {
    currentFlower--;

    if (currentFlower < 0) {
        currentFlower = flowers.length - 1;
    }

    showFlower();
}