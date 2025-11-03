document.addEventListener("DOMContentLoaded", function() {
    const getInTouchBtn = document.querySelector("#home button:nth-of-type(2)");
    const contactSection = document.querySelector("#contact");

    if (getInTouchBtn && contactSection) {
        getInTouchBtn.addEventListener("click", () => {
            contactSection.scrollIntoView({ behavior: "smooth" });
        });
    }
    
    const showMoreBtn = document.querySelector("#about button");
    if (showMoreBtn) {
        const aboutDivs = document.querySelectorAll("#about > div");
        const webTechDiv = aboutDivs[4];
        const mobileFirstDiv = aboutDivs[5];

        webTechDiv.style.display = "none";
        mobileFirstDiv.style.display = "none";

        showMoreBtn.addEventListener("click", () => {
            const isHidden = webTechDiv.style.display === "none";

            if (isHidden) {
                webTechDiv.style.display = "block";
                mobileFirstDiv.style.display = "block";
                showMoreBtn.textContent = "Show Less Skills";
            } else {
                webTechDiv.style.display = "none";
                mobileFirstDiv.style.display = "none";
                showMoreBtn.textContent = "Show More Skills";
            }
        });
    }
});
