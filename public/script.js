async function sendMessage() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (!name || !email || !message) {
        alert("Please fill all fields");
        return;
    }

    const response = await fetch("/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            message
        })
    });

    const result = await response.text();

    alert(result);

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}

function loadProjects() {

const projects = [

{
title: "BGMI Tips & Tricks",
description: "Gaming content focused on BGMI tips, settings and gameplay improvements.",
tags: ["BGMI", "Gaming"]
},

{
title: "Kethan Gaming YouTube",
description: "Gaming YouTube channel featuring BGMI gameplay videos and live streams.",
tags: ["YouTube", "Content Creation"]
},

{
title: "Gaming Montage Videos",
description: "Professional gaming montage videos edited using modern video editing tools.",
tags: ["Video Editing", "Gaming"]
},

{
title: "Gaming Portfolio Website",
description: "Personal portfolio website showcasing gaming content and technical skills.",
tags: ["HTML", "CSS", "JavaScript"]
}

];

let html = "";

projects.forEach(project => {

html += `

<div class="project-card">

<h3>🎮 ${project.title}</h3>

<p>${project.description}</p>

<br>

<div class="tags">

${project.tags.map(tag =>
`<span class="tag">${tag}</span>`
).join("")}

</div>

</div>
`;

});

document.getElementById("projects").innerHTML = html;

}

loadProjects();


/* Typing Animation */

const titles = [
    "Gaming Creator",
    "BGMI Player",
    "Content Creator",
    "Tech Enthusiast"
];
let index = 0;
let charIndex = 0;
let deleting = false;

const titleElement =
document.querySelector(".gradient-text");

function typeEffect() {

    const currentWord =
    titles[index];

    if (!deleting) {

        titleElement.textContent =
        currentWord.substring(0, charIndex++);

        if (charIndex >
            currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        titleElement.textContent =
        currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            index =
            (index + 1) %
            titles.length;
        }
    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );
}

typeEffect();