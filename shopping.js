console.log("🎄 Christmas Gift Survey Loaded");

//grab the add button element
const addBtn = document.querySelector("#add-btn");

const removeItem = (event) => {
   event.target.parentElement.remove();
};

// add button event listener
addBtn.addEventListener("click", () => {
    const nameInput = document.querySelector("#name");
    const wishlistInput = document.querySelector("#wishlist");
    const sizeInput = document.querySelector("#size");
    const favInput = document.querySelector("#favorites");
    const dontInput = document.querySelector("#dontwant");

    const name = nameInput.value.trim();
    const wishlist = wishlistInput.value.trim();
    const size = sizeInput.value.trim();
    const favorites = favInput.value.trim();
    const dontwant = dontInput.value.trim();

    if (!name || !wishlist) {
        alert("Please include at least your name and gift wishlist");
        return;
    }

    const entry = buildEntry(name, wishlist, size, favorites, dontwant);
    document.querySelector(".right").append(entry);

    nameInput.value = "";
    wishlistInput.value = "";
    sizeInput.value = "";
    favInput.value = "";
    dontInput.value = "";
    nameInput.focus();
});

function buildEntry(name, wishlist, size, favorites, dontwant) {
    const div = document.createElement("div");
    div.className = "item";

    const info = document.createElement("span");
    info.innerHTML = `
        <strong>${name}</strong><br>
        🎁 Wants: ${wishlist}<br>
        👕 Size: ${size || "—"}<br>
        ⭐ Favorites: ${favorites || "—"}<br>
        🚫 Doesn't want: ${dontwant || "—"}
    `;

    const trashIcon = document.createElement("i");
    trashIcon.className = "bi bi-trash delete-icon";
    trashIcon.addEventListener("click", removeItem);

    div.append(info, trashIcon);
    return div;
}
