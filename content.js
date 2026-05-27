function isVowel(char) {
    const vowels = ["a", "e", "i", "o", "u"]
    return vowels.includes(char.toLowerCase());
}

function addVowels(word) {

    if (typeof word !== "string") {
        return "";
    }
    let i = 0;
    while (i < word.length) {
        if (isVowel(word[i])) {
            word = word.slice(0,i) + word[i] + word.slice(i);
            i++;
        }
        i++;
    }
    return word;
}

function changeSite() {
    const text = document.querySelectorAll("p, h1, h2, h3, h4, h5, h6, div, span, li, a, label, blockquote, pre, code, strong, em, b, i, u, button, option");
    text.forEach(txt => {
        //if el alr processed, skip
        if (txt.dataset.vowelDone) {
            return;
        }
        //if no text skip
        if (!txt.textContent) {
            return;
        }
        //simple HTML only
        if (txt.childNodes.length === 1 && txt.childNodes[0].nodeType === Node.TEXT_NODE) {
            txt.textContent = addVowels(txt.textContent);
            txt.dataset.vowelDone = "true"; //el processed
        }
    });
}

changeSite();

const mobs = new MutationObserver(() => {
    changeSite();
});

mobs.observe(document.body, {
    childList: true, //added or removed
    subtree: true //inside body elements
});


//still need to figure out how to get it to dyamically udpate as site changes

