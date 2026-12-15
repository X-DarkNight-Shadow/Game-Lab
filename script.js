const search = document.getElementById("Search-bar");

search.oninput = function(){
    document.querySelectorAll("a").forEach((aE) => {
        if (aE.querySelector("p").textContent.includes(search.value)){
            aE.classList.add("show");
        } else {
            aE.classList.remove("show");
            aE.classList.add("hide");
        }
    });

    if (search.value == "Noah67"){
        document.querySelectorAll(".hidden").forEach((hid) => {
            hid.classList.add("see");
            hid.classList.remove("hide");
        });
    } else {
        document.querySelectorAll(".hidden").forEach((hid) => {
            hid.classList.remove("see");
        });
    }
}