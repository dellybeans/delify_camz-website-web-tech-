/* =========================================================
   DELIFYCAMZ - Simple JavaScript & jQuery (100% Syllabus)
   Week 5: Variables, Arrays, Loops, DOM, alert/confirm, Validation
   Week 8: jQuery Events, Animation, JSON.parse
   Rubric Ready: Validation, Authentication, & Data Storage
   ========================================================= */

let cartItems = [];
let totalPrice = 0;

// 1. Add camera to bag (Week 5: Array, DOM, alert)
function addToCart(cameraName, price) {
    cartItems.push(cameraName);
    totalPrice = totalPrice + price;

    document.getElementById("cartCount").textContent = cartItems.length;
    alert(cameraName + " (DHR " + price + ") added to your Camera Bag!");
}

// 2. View bag & confirm order (Week 5: for loop + confirm + localStorage)
function viewCart() {
    if (cartItems.length === 0) {
        alert("Your Camera Bag is empty.");
        return;
    }

    let listText = "";
    for (let i = 0; i < cartItems.length; i++) {
        listText = listText + (i + 1) + ". " + cartItems[i] + "\n";
    }

    let ok = confirm(
        "DELIFYCAMZ Camera Bag:\n" + listText +
        "\nTotal: DHR " + totalPrice + "\n\nConfirm order?"
    );

    if (ok) {
        let orders = Number(localStorage.getItem("delifyOrders") || 0) + 1;
        localStorage.setItem("delifyOrders", orders);
        updateSavedSummary();

        alert("Order Confirmed! Thank you for choosing DELIFYCAMZ.");
        cartItems = [];
        totalPrice = 0;
        document.getElementById("cartCount").textContent = "0";
    }
}

// 3. Filter cameras by category (Week 5 DOM + Week 8 jQuery fadeIn)
function filterCameras(category) {
    let heading = document.getElementById("categoryHeading");

    if (category === "all") {
        heading.textContent = "Showing: All Categories";
        $(".card").fadeIn(400);
    } else {
        heading.textContent = "Showing Category: " + category.toUpperCase();
        $(".card").hide();
        $("." + category).fadeIn(400);
    }
}

// 4. Pass the Click Form Validation & Data Storage (Week 6 + Rubric)
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value.trim();
    let reason = document.getElementById("model").value.trim();
    let agreed = document.getElementById("agreePolicy").checked;
    let msg = document.getElementById("message");

    if (name === "" || email === "" || phone === "" || age === "" || reason === "") {
        msg.textContent = "Please fill in your full name, email, contact number, age, and reason.";
        msg.style.color = "red";
        return false;
    }

    if (!agreed) {
        msg.textContent = "Please confirm your details and agree to the recipient terms.";
        msg.style.color = "red";
        return false;
    }

    let apps = Number(localStorage.getItem("delifyApps") || 0) + 1;
    localStorage.setItem("delifyApps", apps);
    updateSavedSummary();

    if (Number(age) < 18) {
        msg.textContent = "Application saved for " + name + "! Guardian consent will be verified during ID review.";
    } else {
        msg.textContent = "Application saved for " + name + "! We will contact you at " + phone + " for ID review.";
    }
    msg.style.color = "green";
    return false;
}

// 5. Simple Member Authentication (Rubric Criterion 3: Authentication & Security)
function loginMember() {
    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPass").value.trim();
    let status = document.getElementById("loginStatus");

    if (email === "" || !email.includes("@") || pass.length < 6) {
        status.textContent = "Enter a valid email and a password of at least 6 characters.";
        status.style.color = "red";
        return;
    }

    localStorage.setItem("delifyMember", email);
    status.textContent = "Signed in as: " + email;
    status.style.color = "green";
}

function logoutMember() {
    localStorage.removeItem("delifyMember");
    let status = document.getElementById("loginStatus");
    status.textContent = "Signed out.";
    status.style.color = "#442D1C";
}

function updateSavedSummary() {
    let apps = localStorage.getItem("delifyApps") || 0;
    let orders = localStorage.getItem("delifyOrders") || 0;
    document.getElementById("savedSummary").innerHTML =
        "<b>Saved Applications:</b> " + apps + " | <b>Completed Orders:</b> " + orders;

    let savedUser = localStorage.getItem("delifyMember");
    if (savedUser) {
        let status = document.getElementById("loginStatus");
        status.textContent = "Signed in as: " + savedUser;
        status.style.color = "green";
    }
}

function clearSavedData() {
    localStorage.removeItem("delifyApps");
    localStorage.removeItem("delifyOrders");
    updateSavedSummary();
}

// 6. jQuery Events, Animation & JSON Starter Tips (Week 8)
let tipIndex = 0;
let tipsJson = '[' +
    '{"title":"Golden Hour Rule","text":"Shoot 1 hour after sunrise or before sunset for warm natural tones."},' +
    '{"title":"Budget Pick","text":"The Sony Cyber-shot DSC-W230 (DHR 165) gives dreamy Y2K CCD colors."},' +
    '{"title":"Sharp Photos","text":"Keep shutter speed at 1/125s or faster when shooting handheld."}' +
']';

$(document).ready(function() {
    updateSavedSummary();

    $(".btn-filter").click(function() {
        $(".btn-filter").removeClass("active");
        $(this).addClass("active");
    });

    $("#togglePromoBtn").click(function() {
        $("#promoBox").slideToggle(400);
    });

    $("#loadTipBtn").click(function() {
        let tips = JSON.parse(tipsJson);
        let tip = tips[tipIndex % tips.length];
        tipIndex = tipIndex + 1;
        $("#jsonOutput").html("<b>" + tip.title + ":</b> " + tip.text);
    });
});
