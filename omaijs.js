const pages = [
    { name: "HTML", url: "page3.html" },
    { name: "CSS", url: "Semifiact.html" },
    { name: "JavaScript", url: "forjs.html" }
];

const input = document.getElementById("searchInput");
const suggestions = document.getElementById("suggestions");

// show suggestions while typing
input.addEventListener("input", function () {
    const value = input.value.toLowerCase();
    suggestions.innerHTML = "";

    if (value === "") return;

    pages.forEach(page => {
        if (page.name.toLowerCase().includes(value)) {
            const item = document.createElement("div");
            item.classList.add("suggestion-item");
            item.textContent = page.name;

            item.addEventListener("click", () => {
                window.location.href = page.url;
            });

            suggestions.appendChild(item);
        }
    });
});

// button search
function searchPage() {
    const value = input.value.trim().toLowerCase();

    // if empty
    if (value === "") {
        alert("\nInvalid search\nHere are the only searchable items:\nHTML\nCSS\nJavaScript");
        return;
    }

    const found = pages.find(page =>
        page.name.toLowerCase().includes(value)
    );

    if (found) {
        window.location.href = found.url;
    } else {
        alert("Page not found.\nTry: HTML, CSS, or JavaScript.");
    }
}