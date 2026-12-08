
// =====================================
// 1. CITY AND HOSPITAL INFORMATION
// =====================================

const hospitals = {
    "Mysore": ["Mysore City Hospital", "Sanjeevini Hospital"],
    "Mandya": ["Mandya Multispeciality Hospital", "Sri Sai Hospital"],
    "Nanjangud": ["Nanjangud City Hospital", "Unity Care Hospital"],
    "Bengaluru City": ["Bengaluru Medical Centre", "City Care Hospital"],
    "Bengaluru Rural": ["Rural Health Hospital", "Arogya Hospital"],
    "Tumakuru": ["Tumakuru General Hospital"],
    "Davanagere": ["Davanagere Care Hospital"],
    "Kalaburagi": ["Kalaburagi Medical Hospital"],
    "Koppa": ["Koppa Health Centre"],
    "Kolar": ["Kolar City Hospital"],
    "Kushalnagar": ["Kushalnagar Care Hospital"]
};


// =====================================
// 2. MULTIPLE DOCTORS DATABASE
// =====================================

// Names and photographs are sample project data.
// Photos are stored in the assets folder.

const doctors = [
    {
        id: 1,
        name: "Dr. Arjun",
        dept: "General Medicine",
        qualification: "MBBS, MD",
        start: 9,
        end: 12,
        image: "assets/doctor1.jpg"
    },
    {
        id: 2,
        name: "Dr. Kavya",
        dept: "General Medicine",
        qualification: "MBBS, MD",
        start: 9,
        end: 16,
        image: "assets/doctor2.jpg"
    },
    {
        id: 3,
        name: "Dr. Ravi",
        dept: "General Medicine",
        qualification: "MBBS",
        start: 12,
        end: 16,
        image: "assets/doctor3.jpg"
    },
    {
        id: 4,
        name: "Dr. Sneha",
        dept: "General Medicine",
        qualification: "MBBS, MD",
        start: 10,
        end: 15,
        image: "assets/doctor4.jpg"
    },
    {
        id: 5,
        name: "Dr. Suresh",
        dept: "Orthopaedics",
        qualification: "MBBS, MS",
        start: 9,
        end: 12,
        image: "assets/doctor5.jpg"
    },
    {
        id: 6,
        name: "Dr. Divya",
        dept: "Orthopaedics",
        qualification: "MBBS, MS",
        start: 9,
        end: 16,
        image: "assets/doctor6.jpg"
    },
    {
        id: 7,
        name: "Dr. Ramesh",
        dept: "Orthopaedics",
        qualification: "MBBS",
        start: 12,
        end: 16,
        image: "assets/doctor1.jpg"
    },
    {
        id: 8,
        name: "Dr. Vikram",
        dept: "Cardiology",
        qualification: "MBBS, DM",
        start: 9,
        end: 12,
        image: "assets/doctor2.jpg"
    },
    {
        id: 9,
        name: "Dr. Anitha",
        dept: "Cardiology",
        qualification: "MBBS, MD",
        start: 12,
        end: 16,
        image: "assets/doctor3.jpg"
    },
    {
        id: 10,
        name: "Dr. Priya",
        dept: "Dermatology",
        qualification: "MBBS, MD",
        start: 9,
        end: 16,
        image: "assets/doctor4.jpg"
    },
    {
        id: 11,
        name: "Dr. Kavitha",
        dept: "Dermatology",
        qualification: "MBBS, MD",
        start: 9,
        end: 12,
        image: "assets/doctor5.jpg"
    },
    {
        id: 12,
        name: "Dr. Nisha",
        dept: "Hair Care",
        qualification: "MBBS, MD",
        start: 9,
        end: 16,
        image: "assets/doctor6.jpg"
    },
    {
        id: 13,
        name: "Dr. Lakshmi",
        dept: "Gynaecology",
        qualification: "MBBS, MS",
        start: 9,
        end: 12,
        image: "assets/doctor1.jpg"
    },
    {
        id: 14,
        name: "Dr. Shilpa",
        dept: "Gynaecology",
        qualification: "MBBS, MS",
        start: 12,
        end: 16,
        image: "assets/doctor2.jpg"
    },
    {
        id: 15,
        name: "Dr. Mahesh",
        dept: "Gastroenterology",
        qualification: "MBBS, MD",
        start: 9,
        end: 16,
        image: "assets/doctor3.jpg"
    },
    {
        id: 16,
        name: "Dr. Sanjay",
        dept: "Gastroenterology",
        qualification: "MBBS, MD",
        start: 9,
        end: 12,
        image: "assets/doctor4.jpg"
    },
    {
        id: 17,
        name: "Dr. Deepa",
        dept: "Gastroenterology",
        qualification: "MBBS, MD",
        start: 12,
        end: 16,
        image: "assets/doctor5.jpg"
    },
    {
        id: 18,
        name: "Dr. Prakash",
        dept: "General Surgery",
        qualification: "MBBS, MS",
        start: 9,
        end: 16,
        image: "assets/doctor6.jpg"
    },
    {
        id: 19,
        name: "Dr. Geetha",
        dept: "Paediatrics",
        qualification: "MBBS, MD",
        start: 9,
        end: 12,
        image: "assets/doctor1.jpg"
    },
    {
        id: 20,
        name: "Dr. Rohan",
        dept: "Paediatrics",
        qualification: "MBBS, MD",
        start: 12,
        end: 16,
        image: "assets/doctor2.jpg"
    }
];


// =====================================
// 3. MAIN VARIABLES
// =====================================

let patient = {};
let selectedDoctor = null;

let appointments = JSON.parse(
    localStorage.getItem("appointments")
) || [];

let tokenCounter = Number(
    localStorage.getItem("tokenCounter")
) || 100;


// =====================================
// 4. PAGE NAVIGATION
// =====================================

function showPage(pageId) {

    document.querySelectorAll(".container section")
        .forEach(section => {
            section.classList.add("hidden");
        });

    document.getElementById(pageId)
        .classList.remove("hidden");
}


// =====================================
// 5. LOGIN
// =====================================

function login() {

    let name = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (!name || !password) {
        alert("Enter username and password");
        return;
    }

    document.getElementById("pname").value = name;

    showPage("patient");
}


// =====================================
// 6. LOAD CITIES
// =====================================

function loadCities() {

    let citySelect = document.getElementById("city");

    Object.keys(hospitals).forEach(city => {

        let option = document.createElement("option");

        option.value = city;
        option.textContent = city;

        citySelect.appendChild(option);
    });
}


// =====================================
// 7. LOAD HOSPITALS
// =====================================

function loadHospitals() {

    let city = document.getElementById("city").value;

    let hospitalSelect =
        document.getElementById("hospital");

    hospitalSelect.innerHTML =
        '<option value="">Select Hospital</option>';

    (hospitals[city] || []).forEach(hospital => {

        let option = document.createElement("option");

        option.value = hospital;
        option.textContent = hospital;

        hospitalSelect.appendChild(option);
    });
}


// =====================================
// 8. PATIENT INFORMATION
// =====================================

function findDoctors() {

    patient = {
        name: document.getElementById("pname").value.trim(),
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value,
        hospital: document.getElementById("hospital").value,
        department: document.getElementById("department").value
    };

    if (
        !patient.name ||
        !patient.age ||
        !patient.phone ||
        !patient.address ||
        !patient.city ||
        !patient.hospital ||
        !patient.department
    ) {
        alert("Please fill all patient details");
        return;
    }

    if (Number(patient.age) < 1 || Number(patient.age) > 120) {
        alert("Enter a valid age");
        return;
    }

    if (!/^[0-9]{10}$/.test(patient.phone)) {
        alert("Enter a valid 10 digit phone number");
        return;
    }

    displayDoctors();
}


// =====================================
// 9. DISPLAY MULTIPLE DOCTORS
// =====================================

function displayDoctors() {

    let list = document.getElementById("doctorList");

    list.innerHTML = "";

    let result = doctors.filter(d =>
        d.dept === patient.department
    );

    document.getElementById("hospitalInfo").textContent =
        patient.hospital + " - " + patient.city;

    result.forEach(doctor => {

        let card = document.createElement("div");

        card.className = "doctor-card";

        let img = document.createElement("img");
        img.src = doctor.image;
        img.alt = "Doctor portrait";
        img.onerror = function() {
            this.src = "https://placehold.co/115x115?text=Doctor";
        };

        let name = document.createElement("h3");
        name.textContent = doctor.name;

        let qualification = document.createElement("p");
        qualification.textContent = doctor.qualification;

        let department = document.createElement("p");
        department.textContent = doctor.dept;

        let timing = document.createElement("p");
        timing.textContent =
            "Timing: " + formatHour(doctor.start) +
            " - " + formatHour(doctor.end);

        timing.className = "availability";

        let button = document.createElement("button");
        button.textContent = "Book Appointment";

        button.onclick = function() {
            chooseDoctor(doctor.id);
        };

        card.append(
            img,
            name,
            qualification,
            department,
            timing,
            button
        );

        list.appendChild(card);
    });

    if (result.length === 0) {
        list.textContent = "No doctors found.";
    }

    showPage("doctors");
}


// =====================================
// 10. FORMAT DOCTOR TIMINGS
// =====================================

function formatHour(hour) {

    let period = hour >= 12 ? "PM" : "AM";
    let display = hour % 12 || 12;

    return display + ":00 " + period;
}


// =====================================
// 11. SELECT DOCTOR
// =====================================

function chooseDoctor(id) {

    selectedDoctor = doctors.find(d => d.id === id);

    document.getElementById("selectedDoctor").textContent =
        selectedDoctor.name + " - " + selectedDoctor.dept +
        " at " + patient.hospital;

    let dateInput = document.getElementById("date");

    dateInput.min = getToday();
    dateInput.value = getToday();

    loadSlots();

    showPage("booking");
}


// =====================================
// 12. GET TODAY'S DATE
// =====================================

function getToday() {

    let d = new Date();

    let year = d.getFullYear();
    let month = String(d.getMonth() + 1).padStart(2, "0");
    let day = String(d.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}


// =====================================
// 13. GENERATE 30 MINUTE SLOTS
// =====================================

function loadSlots() {

    let date = document.getElementById("date").value;

    let slotSelect = document.getElementById("slot");

    slotSelect.innerHTML =
        '<option value="">Select Available Slot</option>';

    if (!date || !selectedDoctor) return;

    for (
        let minutes = selectedDoctor.start * 60;
        minutes < selectedDoctor.end * 60;
        minutes += 30
    ) {

        let hour = Math.floor(minutes / 60);
        let minute = minutes % 60;

        let period = hour >= 12 ? "PM" : "AM";
        let displayHour = hour % 12 || 12;

        let time =
            displayHour + ":" +
            String(minute).padStart(2, "0") +
            " " + period;

        let isBooked = appointments.some(a =>
            a.doctorId === selectedDoctor.id &&
            a.hospital === patient.hospital &&
            a.date === date &&
            a.slot === time
        );

        if (!isBooked) {

            let option = document.createElement("option");

            option.value = time;
            option.textContent = time;

            slotSelect.appendChild(option);
        }
    }

    if (slotSelect.options.length === 1) {

        let option = document.createElement("option");

        option.textContent = "No slots available";
        option.disabled = true;

        slotSelect.appendChild(option);
    }
}


// =====================================
// 14. BOOK APPOINTMENT
// =====================================

function bookAppointment() {

    let date = document.getElementById("date").value;
    let slot = document.getElementById("slot").value;

    if (!date || !slot) {
        alert("Please select an available slot");
        return;
    }

    if (date < getToday()) {
        alert("Cannot book a past date");
        return;
    }

    let duplicate = appointments.some(a =>
        a.doctorId === selectedDoctor.id &&
        a.hospital === patient.hospital &&
        a.date === date &&
        a.slot === slot
    );

    if (duplicate) {
        alert("Slot already booked. Select another slot.");
        loadSlots();
        return;
    }

    tokenCounter++;

    let appointment = {
        token: "HC" + tokenCounter,
        patient: patient.name,
        phone: patient.phone,
        location: patient.city,
        address: patient.address,
        hospital: patient.hospital,
        doctor: selectedDoctor.name,
        doctorId: selectedDoctor.id,
        department: selectedDoctor.dept,
        date: date,
        slot: slot,
        status: "Booked"
    };

    appointments.push(appointment);

    saveData();

    showSuccess(appointment);
}


// =====================================
// 15. SAVE APPOINTMENTS
// =====================================

function saveData() {

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );

    localStorage.setItem(
        "tokenCounter",
        tokenCounter
    );
}


// =====================================
// 16. SUCCESS AND TOKEN NUMBER
// =====================================

function showSuccess(a) {

    document.getElementById("tokenNumber").textContent =
        a.token;

    document.getElementById("appointmentDetails").innerHTML = "";

    let details = [
        "Patient: " + a.patient,
        "Doctor: " + a.doctor,
        "Department: " + a.department,
        "Hospital: " + a.hospital,
        "City: " + a.location,
        "Date: " + a.date,
        "Time: " + a.slot
    ];

    let box = document.getElementById("appointmentDetails");

    details.forEach(item => {

        let p = document.createElement("p");
        p.textContent = item;

        box.appendChild(p);
    });

    updateQueue(a);

    showPage("success");
}


// =====================================
// 17. QUEUE MANAGEMENT
// =====================================

function updateQueue(a) {

    let queue = appointments.filter(x =>
        x.doctorId === a.doctorId &&
        x.hospital === a.hospital &&
        x.date === a.date &&
        x.status === "Booked"
    );

    queue.sort((x, y) =>
        x.slotMinutes - y.slotMinutes ||
        x.token.localeCompare(y.token)
    );

    let position = queue.findIndex(x =>
        x.token === a.token
    ) + 1;

    // For appointments created by this version,
    // calculate position using the selected time.
    if (position === 0) {
        position = queue.length;
    }

    document.getElementById("queuePosition").textContent =
        "Your Booking Position: " + position;

    document.getElementById("queueMessage").textContent =
        "Please arrive at " + a.hospital +
        " before your appointment time.";
}


// =====================================
// 18. MY APPOINTMENTS
// =====================================

function showAppointments() {

    let list = document.getElementById("appointmentList");

    list.innerHTML = "";

    let mine = appointments.filter(a =>
        a.phone === patient.phone &&
        a.status === "Booked"
    );

    if (mine.length === 0) {
        list.textContent = "No active appointments found.";
    }

    mine.forEach(a => {

        let card = document.createElement("div");

        card.className = "appointment-card";

        let details = document.createElement("p");

        details.textContent =
            "Token: " + a.token +
            " | Doctor: " + a.doctor +
            " | Hospital: " + a.hospital +
            " | Date: " + a.date +
            " | Time: " + a.slot;

        let cancel = document.createElement("button");

        cancel.textContent = "Cancel Appointment";
        cancel.className = "cancel-btn";

        cancel.onclick = function() {
            cancelAppointment(a.token);
        };

        card.append(details, cancel);

        list.appendChild(card);
    });

    showPage("appointments");
}


// =====================================
// 19. CANCEL APPOINTMENT
// =====================================

function cancelAppointment(token) {

    let answer = confirm(
        "Are you sure you want to cancel this appointment?"
    );

    if (!answer) return;

    let appointment = appointments.find(a =>
        a.token === token &&
        a.phone === patient.phone &&
        a.status === "Booked"
    );

    if (!appointment) {
        alert("Appointment not found.");
        return;
    }

    appointment.status = "Cancelled";

    saveData();

    alert("Appointment cancelled successfully!");

    showAppointments();
}


// =====================================
// 20. INITIALIZE PROJECT
// =====================================

loadCities();
showPage("login");
function calculateWaitingTime() {

    let current = Number(
        document.getElementById("currentToken").value
    );

    let yours = Number(
        document.getElementById("yourToken").value
    );

    let time = Number(
        document.getElementById("consultTime").value
    );

    if (current <= 0 || yours <= 0 || time <= 0 ||
        yours < current) {
        document.getElementById("result").innerText =
            "Please enter valid token details.";
        return;
    }

    let patientsAhead = yours - current;

    let waitingTime = patientsAhead * time;

    document.getElementById("result").innerText =
        "Estimated Waiting Time: " +
        waitingTime + " minutes";
}
