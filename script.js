
const indicators = document.querySelectorAll(".hero-indicators button");

indicators.forEach((button) => {
    button.addEventListener("click", () => {

        indicators.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");
    });
});
const stories = [
    {
        logo: "assets/piramal.png",
        alt: "Piramal",
        text: "Corporate travel is all about reliability, comfort and timely service. TripkartZ has consistently delivered excellent services, making our business travel smooth and hassle-free.",
        author: "Client",
        role: "Corporate Team"
    },
    {
        logo: "assets/flipkart-logo.png",
        alt: "Flipkart",
        text: "TripkartZ provides reliable and comfortable corporate travel services, helping our team travel smoothly and efficiently.",
        author: "Client",
        role: "Flipkart Team"
    },
    {
        logo: "assets/yamaha-logo.webp",
        alt: "Yamaha",
        text: "Their professional service and dedicated support make business travel easy and convenient.",
        author: "Client",
        role: "Yamaha Team"
    }
];

let currentStory = 0;

function showStory(index) {
    const story = stories[index];

    document.getElementById("storyLogo").src = story.logo;
    document.getElementById("storyLogo").alt = story.alt;

    document.querySelector(".success-card p").textContent = story.text;

    document.querySelector(".success-author span:first-child").textContent = story.author;
    document.querySelector(".success-author span:last-child").textContent = story.role;
}

document.getElementById("nextStory").addEventListener("click", function () {
    currentStory = (currentStory + 1) % stories.length;
    showStory(currentStory);
});

document.getElementById("previousStory").addEventListener("click", function () {
    currentStory = (currentStory - 1 + stories.length) % stories.length;
    showStory(currentStory);
});

const heroSection = document.getElementById("heroSection");

const heroIndicators = document.querySelectorAll(
    ".hero-indicators button"
);

const images = [
    "assets/hero.jpg",
    "assets/slide2.jpg",
    "assets/slide3.jpg",
    "assets/slide4.jpg"
];

heroIndicators.forEach((button, index) => {

    button.addEventListener("click", function () {

        // Change Background Image
        heroSection.style.backgroundImage =
            `url("${images[index]}")`;

        // Update Active Circle
        heroIndicators.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

    });

});
