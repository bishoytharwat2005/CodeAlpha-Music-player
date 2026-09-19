const editProfileBtn =
    document.querySelector("#editProfileBtn");

const editModal =
    document.querySelector("#editModal");

const closeModal =
    document.querySelector("#closeModal");

const cancelEdit =
    document.querySelector("#cancelEdit");

const profileForm =
    document.querySelector("#profileForm");

const nameInput =
    document.querySelector("#nameInput");

const emailInput =
    document.querySelector("#emailInput");

const countryInput =
    document.querySelector("#countryInput");

const logoutBtn =
    document.querySelector("#logoutBtn");

const profileName =
    document.querySelector("#profileName");

const profileEmail =
    document.querySelector("#profileEmail");

const sidebarName =
    document.querySelector("#sidebarName");

const infoName =
    document.querySelector("#infoName");

const infoEmail =
    document.querySelector("#infoEmail");

const infoCountry =
    document.querySelector("#infoCountry");

const autoplayToggle =
    document.querySelector("#autoplayToggle");

const notificationToggle =
    document.querySelector("#notificationToggle");

const defaultUser = {
    name: "Music Lover",
    email: "musiclover@soundify.com",
    country: "Egypt"
};

function getUser() {
    return {
        name:
            localStorage.getItem("soundifyName") ||
            defaultUser.name,

        email:
            localStorage.getItem("soundifyEmail") ||
            defaultUser.email,

        country:
            localStorage.getItem("soundifyCountry") ||
            defaultUser.country
    };
}

function updateUserUI() {
    const user = getUser();

    profileName.textContent = user.name;
    profileEmail.textContent = user.email;

    infoName.textContent = user.name;
    infoEmail.textContent = user.email;
    infoCountry.textContent = user.country;

    sidebarName.textContent = user.name;

    nameInput.value = user.name;
    emailInput.value = user.email;
    countryInput.value = user.country;
}

function openEditModal() {
    updateUserUI();

    editModal.classList.remove("hidden");
    editModal.classList.add("flex");
}

function closeEditModal() {
    editModal.classList.add("hidden");
    editModal.classList.remove("flex");
}

function setupToggle(toggle, storageKey) {
    const savedValue =
        localStorage.getItem(storageKey);

    if (savedValue === "false") {
        setToggle(toggle, false);
    } else {
        setToggle(toggle, true);
    }

    toggle.addEventListener("click", () => {
        const active =
            toggle.classList.contains("bg-green-500");

        setToggle(toggle, !active);

        localStorage.setItem(
            storageKey,
            String(!active)
        );
    });
}

function setToggle(toggle, active) {
    const dot =
        toggle.querySelector("span");

    if (active) {
        toggle.classList.remove(
            "bg-slate-700"
        );

        toggle.classList.add(
            "bg-green-500"
        );

        dot.classList.remove(
            "left-1"
        );

        dot.classList.add(
            "right-1"
        );
    } else {
        toggle.classList.remove(
            "bg-green-500"
        );

        toggle.classList.add(
            "bg-slate-700"
        );

        dot.classList.remove(
            "right-1"
        );

        dot.classList.add(
            "left-1"
        );
    }
}

editProfileBtn.addEventListener(
    "click",
    openEditModal
);

closeModal.addEventListener(
    "click",
    closeEditModal
);

cancelEdit.addEventListener(
    "click",
    closeEditModal
);

editModal.addEventListener(
    "click",
    event => {
        if (event.target === editModal) {
            closeEditModal();
        }
    }
);

profileForm.addEventListener(
    "submit",
    event => {
        event.preventDefault();

        const name =
            nameInput.value.trim();

        const email =
            emailInput.value.trim();

        const country =
            countryInput.value.trim();

        if (!name || !email || !country) {
            return;
        }

        localStorage.setItem(
            "soundifyName",
            name
        );

        localStorage.setItem(
            "soundifyEmail",
            email
        );

        localStorage.setItem(
            "soundifyCountry",
            country
        );

        updateUserUI();
        closeEditModal();
    }
);

logoutBtn.addEventListener(
    "click",
    () => {

        localStorage.removeItem(
            "soundifyName"
        );

        localStorage.removeItem(
            "soundifyEmail"
        );

        localStorage.removeItem(
            "soundifyCountry"
        );

        localStorage.removeItem(
            "soundifyAutoplay"
        );

        localStorage.removeItem(
            "soundifyNotifications"
        );

        window.location.href =
            "index.html";
    }
);

setupToggle(
    autoplayToggle,
    "soundifyAutoplay"
);

setupToggle(
    notificationToggle,
    "soundifyNotifications"
);

updateUserUI();