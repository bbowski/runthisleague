"use strict";

// RUN THIS LEAGUE - MOBILE NAVIGATION

document.addEventListener("DOMContentLoaded", function () {

    const nav = document.querySelector("nav.rtl-nav");

    if (!nav) return;

    const button = nav.querySelector(".rtl-menu-toggle");
    const links = nav.querySelector(".rtl-nav-links");

    if (!button || !links) return;

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", function () {

        const isOpen = links.classList.toggle("open");

        button.setAttribute("aria-expanded", String(isOpen));

    });

    links.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            links.classList.remove("open");
            button.setAttribute("aria-expanded", "false");

        });

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            links.classList.remove("open");
            button.setAttribute("aria-expanded", "false");

        }

    });

});
