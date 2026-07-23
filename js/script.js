"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

if (document.querySelector("#typing")) {
    new Typed("#typing", {
        strings: [
            "Data Analyst",
            "Power BI Developer",
            "SQL Developer",
            "Python Programmer"
        ],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1200,
        loop: true
    });
}




/*==================================
      FEATURED PROJECT
==================================*/

function changeHealthDashboard(image, title, description, button){

    // Dashboard image
    const dashboardImage = document.getElementById("dashboardImage");

    // Title
    const dashboardTitle = document.getElementById("dashboardTitle");

    // Description
    const dashboardText = document.getElementById("dashboardText");

    // Fade animation
    dashboardImage.style.opacity = "0";

    setTimeout(() => {

        dashboardImage.src = "assets/images/" + image;
        dashboardTitle.innerText = title;
        dashboardText.innerText = description;

        dashboardImage.style.opacity = "1";

    },200);

    // Active button
    document.querySelectorAll(".dash-btn").forEach(btn=>{
        btn.classList.remove("active");
    });

    button.classList.add("active");

}








/*==================================
      RETAIL SALES PROJECT
==================================*/

function changeRetailDashboard(type){

    const image = document.getElementById("retailDashboardImage");

    const title = document.getElementById("retailDashboardTitle");

    const text = document.getElementById("retailDashboardText");

    const buttons = document.querySelectorAll(".tab-btn");

    buttons.forEach(btn=>{
        btn.classList.remove("active");
    });

    if(type==="overview"){

        image.src="assets/images/Overview.png";

        title.innerText="Overview Dashboard";

        text.innerText="Sales KPIs, Revenue Trends, Product Categories and Customer Overview.";

        buttons[0].classList.add("active");

    }

    else if(type==="business"){

        image.src="assets/images/Business_Performance.png";

        title.innerText="Business Performance Dashboard";

        text.innerText="Revenue Ranking, Monthly Revenue Matrix and Business Insights.";

        buttons[1].classList.add("active");

    }

    else if(type==="customers"){

        image.src="assets/images/Customers.png";

        title.innerText="Customer Dashboard";

        text.innerText="Customer Segmentation, Product Analysis and Customer Behaviour.";

        buttons[2].classList.add("active");

    }

}








/*==================================
      CREDIT RISK PROJECT
==================================*/

function changeCreditDashboard(type){

    const image = document.getElementById("creditDashboardImage");
    const title = document.getElementById("creditDashboardTitle");
    const text = document.getElementById("creditDashboardText");

    const buttons = document.querySelectorAll(".tab-btn");

    buttons.forEach(btn=>{
        btn.classList.remove("active");
    });

    if(type==="overview"){

        image.src="assets/images/credit-overview.png";

        title.innerText="Overview Dashboard";

        text.innerText="Credit score distribution, annual income, outstanding debt, payment delays and customer financial overview.";

        buttons[0].classList.add("active");

    }

    else if(type==="risk"){

        image.src="assets/images/credit-risk-analysis.png";

        title.innerText="Risk Analysis Dashboard";

        text.innerText="Credit utilization, outstanding debt, delayed payments, risk segmentation and customer financial risk analysis.";

        buttons[1].classList.add("active");

    }

    else if(type==="loan"){

        image.src="assets/images/credit-loan-insights.png";

        title.innerText="Loan Insights Dashboard";

        text.innerText="Loan amount analysis, EMI trends, credit inquiries, monthly income analysis and loan behavior insights.";

        buttons[2].classList.add("active");

    }

}