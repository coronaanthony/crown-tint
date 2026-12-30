import { SERVICES } from "./data.js";


function renderServices() {
    const list = document.querySelector("#service-list");
    for (const item of SERVICES) {
        const more = document.createElement("div");
        const card = document.createElement("article");
        const h3 = document.createElement("h3");
        more.className = "more";
        h3.textContent = item.name;
        card.append(h3);
        const hint = document.createElement("small");
        hint.className = "tap-hint";
        hint.textContent = "Tap for details";
        card.append(hint);
        const p = document.createElement("p");
        p.textContent = item.desc;
        more.append(p);
        if (item.options?.length) {
            const ul = document.createElement("ul");
            for (const option of item.options) {
                const li = document.createElement("li");
                const strong = document.createElement("strong");
                strong.textContent = option.name;
                li.append(strong, " - " + option.desc);
                ul.append(li);
            }
            more.append(ul);
        }
        card.append(more);
        card.tabIndex = 0;
        card.addEventListener("click", () => {
            card.classList.toggle("open");
        });
        list.append(card);
    }
}
renderServices();