const classFilter = document.getElementById("classFilter");
const items = document.querySelectorAll(".table-container td");

classFilter.addEventListener("change", function() {

    const selected = classFilter.value.trim().toLowerCase();
    console.log(selected);

    items.forEach(function(item) {

        const text = item.textContent.trim().toLowerCase();

        if (selected === "all") {
            item.classList.remove("highlight");
        }
        else if (text === selected) {
            item.classList.add("highlight");
        }
        else {
            item.classList.remove("highlight");
        }

    });
});