/* =========================================================
   DELIFYCAMZ - Simple JavaScript & jQuery (100% Syllabus)
   Week 5: Variables, Arrays, Loops, DOM, alert/confirm
   Week 6 & 8: Form Validation, jQuery Events, Animation & JSON
   ========================================================= */

let cartItems = [];
let totalPrice = 0;

// Helper to show a status message in any element
function showMsg(id, text, color) {
    let el = document.getElementById(id);
    el.textContent = text;
    el.style.color = color;
}

// 1. Add camera to bag
function addToCart(cameraName, price) {
    cartItems.push(cameraName);
    totalPrice += price;
    document.getElementById("cartCount").textContent = cartItems.length;
    alert(cameraName + " (DHR " + price + ") added to your Camera Bag!");
}

// 2. View bag & confirm order
function viewCart() {
    if (cartItems.length === 0) {
        alert("Your Camera Bag is empty.");
        return;
    }

    let listText = "";
    for (let i = 0; i < cartItems.length; i++) {
        listText += (i + 1) + ". " + cartItems[i] + "\n";
    }

    if (confirm("DELIFYCAMZ Camera Bag:\n" + listText + "\nTotal: DHR " + totalPrice + "\n\nConfirm order?")) {
        let orders = Number(localStorage.getItem("delifyOrders") || 0) + 1;
        localStorage.setItem("delifyOrders", orders);
        updateSavedSummary();

        alert("Order Confirmed! Thank you for choosing DELIFYCAMZ.");
        cartItems = [];
        totalPrice = 0;
        document.getElementById("cartCount").textContent = "0";
    }
}

// 3. Filter cameras by category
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

// 4. Pass the Click Form Validation & Data Storage
function validateForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let age = document.getElementById("age").value.trim();
    let reason = document.getElementById("model").value.trim();
    let agreed = document.getElementById("agreePolicy").checked;

    if (!name || !email || !phone || !age || !reason) {
        showMsg("message", "Please fill in your full name, email, contact number, age, and reason.", "red");
        return false;
    }

    if (!agreed) {
        showMsg("message", "Please confirm your details and agree to the recipient terms.", "red");
        return false;
    }

    let apps = Number(localStorage.getItem("delifyApps") || 0) + 1;
    localStorage.setItem("delifyApps", apps);
    updateSavedSummary();

    let note = Number(age) < 18
        ? "Application saved for " + name + "! Guardian consent will be verified during ID review."
        : "Application saved for " + name + "! We will contact you at " + phone + " for ID review.";
    showMsg("message", note, "green");
    return false;
}

// 5. Simple Member Authentication & Saved History
function loginMember() {
    let email = document.getElementById("loginEmail").value.trim();
    let pass = document.getElementById("loginPass").value.trim();

    if (!email.includes("@") || pass.length < 6) {
        showMsg("loginStatus", "Enter a valid email and a password of at least 6 characters.", "red");
        return;
    }

    localStorage.setItem("delifyMember", email);
    showMsg("loginStatus", "Signed in as: " + email, "green");
}

function logoutMember() {
    localStorage.removeItem("delifyMember");
    showMsg("loginStatus", "Signed out.", "#442D1C");
}

function updateSavedSummary() {
    let apps = localStorage.getItem("delifyApps") || 0;
    let orders = localStorage.getItem("delifyOrders") || 0;
    document.getElementById("savedSummary").innerHTML =
        "<b>Saved Applications:</b> " + apps + " | <b>Completed Orders:</b> " + orders;

    let savedUser = localStorage.getItem("delifyMember");
    if (savedUser) {
        showMsg("loginStatus", "Signed in as: " + savedUser, "green");
    }
}

function clearSavedData() {
    localStorage.removeItem("delifyApps");
    localStorage.removeItem("delifyOrders");
    updateSavedSummary();
}

// 6. jQuery Events, Animation & JSON Starter Tips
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
        tipIndex++;
        $("#jsonOutput").html("<b>" + tip.title + ":</b> " + tip.text);
    });
});
