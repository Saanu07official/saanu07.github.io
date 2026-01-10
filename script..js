const text = [
  "Content Creator",
  "Tech & AI Videos",
  "YouTuber | Digital Creator"
];

let index = 0;
let char = 0;

function typeEffect() {
  if (char < text[index].length) {
    document.getElementById("typing").innerHTML += text[index].charAt(char);
    char++;
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(() => {
      char = 0;
      index = (index + 1) % text.length;
      document.getElementById("typing").innerHTML = "";
      typeEffect();
    }, 1500);
  }
}
typeEffect();

let hindi = false;
function toggleLang() {
  hindi = !hindi;
  document.getElementById("aboutTitle").innerText =
    hindi ? "मेरे बारे में" : "About Me";
  document.getElementById("aboutText").innerText =
    hindi
      ? "मैं टेक और AI से जुड़ा कंटेंट बनाता हूँ।"
      : "I am a content creator who makes tech, AI and creative videos.";
  document.getElementById("contactTitle").innerText =
    hindi ? "संपर्क करें" : "Connect With Me";
}
