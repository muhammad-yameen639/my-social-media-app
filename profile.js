document.addEventListener("DOMContentLoaded", () => {

    const editProfileBtn = document.getElementById("editProfileBtn");
    const editModal = document.getElementById("editModal");

    const closeModal = document.getElementById("closeModal");
    const cancelBtn = document.getElementById("cancelBtn");

    const profileForm = document.getElementById("profileForm");

    const nameInput = document.getElementById("name");
    const bioInput = document.getElementById("bio");

    const profileName = document.getElementById("profileName");
    const profileBio = document.getElementById("profileBio");

    const tabs = document.querySelectorAll(".tab");
    const tabContents = document.querySelectorAll(".tab-content");

    /*
     * Open Edit Profile Modal
     */

    editProfileBtn.addEventListener("click", () => {
        editModal.classList.remove("hidden");

        nameInput.value = profileName.textContent.trim();

        bioInput.value = profileBio.innerText.trim();

        nameInput.focus();
    });


    /*
     * Close Modal
     */

    function closeProfileModal() {
        editModal.classList.add("hidden");
    }

    closeModal.addEventListener("click", closeProfileModal);

    cancelBtn.addEventListener("click", closeProfileModal);


    /*
     * Close Modal When Clicking Outside
     */

    editModal.addEventListener("click", (event) => {

        if (event.target === editModal) {
            closeProfileModal();
        }

    });


    /*
     * Save Profile
     */

    profileForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const newName = nameInput.value.trim();
        const newBio = bioInput.value.trim();

        if (!newName || !newBio) {
            alert("Please fill in all fields.");
            return;
        }

        profileName.textContent = newName;

        profileBio.innerHTML = newBio.replace(/\n/g, "<br>");

        closeProfileModal();

        alert("Profile updated successfully!");
    });


    /*
     * Profile Tabs
     */

    tabs.forEach((tab) => {

        tab.addEventListener("click", () => {

            const selectedTab = tab.dataset.tab;

            tabs.forEach((item) => {
                item.classList.remove("active");
            });

            tab.classList.add("active");

            tabContents.forEach((content) => {
                content.classList.remove("active");
            });

            const selectedContent = document.getElementById(selectedTab);

            if (selectedContent) {
                selectedContent.classList.add("active");
            }

        });

    });


    /*
     * Like Buttons
     */

    const likeButtons = document.querySelectorAll(".like-btn");

    likeButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const isLiked = button.classList.toggle("liked");

            const currentText = button.textContent;
            const number = parseInt(currentText.match(/\d+/)?.[0] || "0");

            if (isLiked) {
                button.textContent = `♥ ${number + 1}`;
            } else {
                button.textContent = `♡ ${Math.max(0, number - 1)}`;
            }

        });

    });


    /*
     * Keyboard Shortcut
     *
     * Press Escape to close the modal.
     */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeProfileModal();
        }

    });

});