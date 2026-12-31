
const API = "https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects";

const projecttitleElmt = document.querySelector("#projectTitle");
const DetailsElmt = document.querySelector("#projectDetails");
const DepartmentElmt = document.querySelector("#department");
const startDateElmt = document.querySelector("#startDate");
const EndDateElmt = document.querySelector("#endDate");
const priorityElmt = document.querySelector("#priority");
const statusElmt = document.querySelector("#status");

const projectForm = document.querySelector("#projectForm");
const searchElmt = document.querySelector("#search");
const filterElmt = document.querySelector("#filter");


// GET API

async function fetchdata() {

    await fetch(API)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            renderprojects(data);
        })
        .catch(err => console.log(err))
        .finally(() => console.log("API CALLED"));
}


// Display Projects

function renderprojects(projects) {

    document.querySelector("#projectslist").innerHTML =
        projects.map((proj, i) => (`

        <tr>
            <td>${i + 1}</td>

            <td>
                ${proj.ProjectName}<br>

                <span style="font-size:10px">
                    ${(proj.Details || "").slice(0, 25)}
                </span>
            </td>

            <td>${proj.Department}</td>
            <td>${proj.startDate}</td>
            <td>${proj.EndDate}</td>
            <td>${proj.priority}</td>
            <td>${proj.status}</td>

            <td>
                <button class="btn btn-warning btn-sm">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm">
                    Delete
                </button>
            </td>
        </tr>

    `)).join("");
}


// POST API

async function createproject() {

    const newProject = {

        ProjectName: projecttitleElmt.value,
        Details: DetailsElmt.value,
        Department: DepartmentElmt.value,
        StartDate: startDateElmt.value,
        EndDate: EndDateElmt.value,
        Priority: priorityElmt.value,
        Status: statusElmt.value

    };

    await fetch(API, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(newProject)

    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Project not added");
        }

        return response.json();
    })
    .then(data => {

        console.log(data);

        alert("Project Added Successfully");

        projectForm.reset();

        bootstrap.Modal.getOrCreateInstance(
            document.querySelector("#staticBackdrop")
        ).hide();

        fetchdata();

    })
    .catch(err => console.log(err));

}


// Form Submit

projectForm.addEventListener("submit", (event) => {

    event.preventDefault();

    createproject();

});


// Load Projects

window.addEventListener("DOMContentLoaded", () => {

    fetchdata();

});
