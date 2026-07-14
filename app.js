
const toggleBtn = document.querySelector("#theme-toggle")
toggleBtn.addEventListener("click", function() {
    
    
    document.body.classList.toggle("dark-mode");
    

    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.innerText = "Switch to Light Mode";
    } else {
        toggleBtn.innerText = "Switch to Dark Mode";
    }
});