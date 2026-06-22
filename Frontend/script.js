let customers = [];

window.onload = loadCustomers;

// Load Customers
async function loadCustomers() {
    try {
        const res = await fetch("http://localhost:5000/api/customers");
        customers = await res.json();

        displayCustomers(customers);
        updateDashboard();

    } catch (error) {
        console.error(error);
        alert("Unable to load customers");
    }
}

// Add Customer
async function addCustomer() {

    const customer = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        company: document.getElementById("company").value.trim(),
        status: document.getElementById("status").value
    };

    if (!customer.name || !customer.email) {
        alert("Name and Email are required");
        return;
    }

    try {

        await fetch(
            "http://localhost:5000/api/customers",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(customer)
            }
        );

        clearForm();
        loadCustomers();

    } catch (error) {
        console.error(error);
    }
}

// Display Customers
function displayCustomers(data) {

    const box = document.getElementById("customers");

    if (data.length === 0) {

        box.innerHTML = `
        <div class="customer">
            <h3>No Customers Found</h3>
        </div>
        `;

        return;
    }

    box.innerHTML = "";

    data.forEach(c => {

        const createdDate = c.date
            ? new Date(c.date).toLocaleDateString()
            : "N/A";

        box.innerHTML += `

        <div class="customer">

            <div class="profile">

                <div class="avatar">
                    ${c.name.charAt(0).toUpperCase()}
                </div>

                <div>
                    <h3>${c.name}</h3>
                    <p>${c.company || "No Company"}</p>
                </div>

            </div>

            <hr>

            <p>📧 ${c.email}</p>

            <p>📞 ${c.phone || "Not Available"}</p>

            <p>📅 ${createdDate}</p>

            <p>
                Status :
                <span class="status ${c.status}">
                    ${c.status}
                </span>
            </p>

            <div class="actions">

                <button onclick="editCustomer('${c._id}')">
                    ✏ Edit
                </button>

                <button
                    class="delete"
                    onclick="deleteCustomer('${c._id}')">
                    🗑 Delete
                </button>

            </div>

        </div>

        `;
    });
}

// Delete Customer
async function deleteCustomer(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this customer?");

    if (!confirmDelete) return;

    try {

        await fetch(
            `http://localhost:5000/api/customers/${id}`,
            {
                method: "DELETE"
            }
        );

        loadCustomers();

    } catch (error) {
        console.error(error);
    }
}

// Edit Customer
async function editCustomer(id) {

    const customer =
        customers.find(c => c._id === id);

    if (!customer) return;

    const newName =
        prompt("Customer Name", customer.name);

    if (!newName) return;

    const newEmail =
        prompt("Customer Email", customer.email);

    const newPhone =
        prompt("Phone Number", customer.phone || "");

    const newCompany =
        prompt("Company", customer.company || "");

    const newStatus =
        prompt(
            "Status (New / Contacted / Converted)",
            customer.status
        );

    try {

        await fetch(
            `http://localhost:5000/api/customers/${id}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: newName,
                    email: newEmail,
                    phone: newPhone,
                    company: newCompany,
                    status: newStatus
                })
            }
        );

        loadCustomers();

    } catch (error) {
        console.error(error);
    }
}

// Search
function searchCustomer() {

    const value =
        document
            .getElementById("search")
            .value
            .toLowerCase();

    const result =
        customers.filter(c =>

            c.name.toLowerCase().includes(value) ||

            (c.email || "")
                .toLowerCase()
                .includes(value) ||

            (c.company || "")
                .toLowerCase()
                .includes(value)

        );

    displayCustomers(result);
}

// Dashboard
function updateDashboard() {

    document.getElementById("total").innerHTML =
        customers.length;

    document.getElementById("leads").innerHTML =
        customers.filter(
            c => c.status === "New"
        ).length;

    document.getElementById("contacted").innerHTML =
        customers.filter(
            c => c.status === "Contacted"
        ).length;

    document.getElementById("deals").innerHTML =
        customers.filter(
            c => c.status === "Converted"
        ).length;
}

// Clear Form
function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("company").value = "";
    document.getElementById("status").value = "New";
}

// Dark Mode
function darkMode() {
    document.body.classList.toggle("dark");
}