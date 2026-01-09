let isHindi = false;

function toggleLang() {
    isHindi = !isHindi;

    document.getElementById("heroTitle").innerHTML =
        isHindi ? "नमस्ते, मैं <span>Saanu07</span> हूँ" : "Hi, I'm <span>Saanu07</span>";

    document.getElementById("heroDesc").innerText =
        isHindi ? "यूट्यूबर | टेक क्रिएटर | AI कंटेंट" : "YouTuber | Tech Creator | AI Content";

    document.getElementById("aboutTitle").innerText =
        isHindi ? "मेरे बारे में" : "About Me";

    document.getElementById("aboutText").innerText =
        isHindi
        ? "मैं Saanu07 हूँ। मैं टेक्नोलॉजी, AI और क्रिएटिव कंटेंट पर YouTube वीडियो बनाता हूँ।"
        : "I am Saanu07. I create YouTube videos related to technology, AI and creative content.";

    document.getElementById("skillsTitle").innerText =
        isHindi ? "मेरी स्किल्स" : "My Skills";

    document.getElementById("contactTitle").innerText =
        isHindi ? "संपर्क करें" : "Connect With Me";

    document.querySelector(".lang-btn").innerText =
        isHindi ? "English" : "हिंदी";
}