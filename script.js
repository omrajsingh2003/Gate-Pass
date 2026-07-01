// Photo Preview
const photoInput = document.getElementById("photo");
const preview = document.getElementById("preview");

photoInput.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {
            preview.src = e.target.result;
            preview.style.display = "block";
        };

        reader.readAsDataURL(file);
    }

});

// Form Submit
const form = document.getElementById("gatePassForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Get existing data
    let passes = JSON.parse(localStorage.getItem("gatePasses")) || [];

    // Generate Pass ID
    const passId = "GP" + String(passes.length + 1).padStart(3, "0");

    // Student Object
    const student = {

        passId: passId,

        name: document.getElementById("name").value,

        roll: document.getElementById("roll").value,

        className: document.getElementById("class").value,

        section: document.getElementById("section").value,

        father: document.getElementById("father").value,

        address: document.getElementById("address").value,

        mobile: document.getElementById("mobile").value,

        date: document.getElementById("date").value,

        outTime: document.getElementById("outTime").value,

        returnTime: document.getElementById("returnTime").value,

        reason: document.getElementById("reason").value,

        teacher: document.getElementById("teacher").value,

        photo: preview.src

    };

    // Save Data
    passes.push(student);

    localStorage.setItem("gatePasses", JSON.stringify(passes));

    alert("Gate Pass Saved Successfully!");

    form.reset();

    preview.src = "";
    preview.style.display = "none";

    // Redirect to records page
    window.location.href = "records.html";

});