let participants =
JSON.parse(localStorage.getItem("participants")) || [];

displayParticipants();

document.getElementById("regForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let duplicate =
    participants.find(
        p => p.email === email
    );

    if(duplicate){
        document.getElementById("message")
        .innerText =
        "Participant already registered!";
        return;
    }

    participants.push({
        name:name,
        email:email
    });

    localStorage.setItem(
        "participants",
        JSON.stringify(participants)
    );

    document.getElementById("message")
    .innerText =
    "Registration Successful. Confirmation Sent!";

    displayParticipants();

    document.getElementById("regForm").reset();
});

function displayParticipants(){

    let list =
    document.getElementById("participantList");

    list.innerHTML = "";

    participants.forEach(p => {

        let li =
        document.createElement("li");

        li.textContent =
        `${p.name} - ${p.email}`;

        list.appendChild(li);
    });
}