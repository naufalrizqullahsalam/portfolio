
document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const href = link.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const target = document.getElementById(
                href.substring(1)
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.replaceState(null, "", href);
            }
        });
    });


    const animatedElements = document.querySelectorAll(
        ".hero-content, .tentang-card, .bento-card, " +
        ".projek, .projek-card, .item"
    );


    const animationObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    animatedElements.forEach(function (element) {
        element.classList.add("reveal");
        animationObserver.observe(element);
    });


    // 3. PROGRESS BAR KEAHLIAN
    const progressBars = document.querySelectorAll(
        ".progress-bar .progress"
    );

    const progressObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const bar = entry.target;

                    const targetWidth = getComputedStyle(bar)
                        .getPropertyValue("--target")
                        .trim();

                    bar.style.width = targetWidth || "0%";

                    observer.unobserve(bar);
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    progressBars.forEach(function (bar) {
        progressObserver.observe(bar);
    });


    // 4. MENU AKTIF SAAT SCROLL
    const sections = document.querySelectorAll(
        "#beranda, #tentang, #pendidikan, " +
        "#keahlian, #portofolio, #kontak"
    );

    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );
                    });
                }
            });
        },
        {
            rootMargin: "-20% 0px -65% 0px"
        }
    );

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

});

document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-menu a");
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");
    const navBackdrop = document.getElementById("nav-backdrop");
    const allSections = document.querySelectorAll("section, footer");

    // Fungsi untuk menutup sidebar dengan animasi geser halus
    function closeSidebar() {
        if (!hamburger || !navMenu) return;
        hamburger.classList.remove("active");
        navMenu.classList.remove("open");
        if (navBackdrop) navBackdrop.classList.remove("show");
    }

    // 1. BUKA / TUTUP SIDEBAR LEWAT TOMBOL HAMBURGER
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", function (event) {
            event.stopPropagation();
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("open");
            if (navBackdrop) navBackdrop.classList.toggle("show");
        });

        // Tutup saat klik area gelap di luar sidebar
        if (navBackdrop) {
            navBackdrop.addEventListener("click", closeSidebar);
        }

        // Tutup otomatis saat klik area section/konten di layar HP
        allSections.forEach(function (sec) {
            sec.addEventListener("click", function () {
                if (navMenu.classList.contains("open")) {
                    closeSidebar();
                }
            });
        });
    }

    // 2. SMOOTH SCROLL + TUTUP OTOMATIS SAAT KLIK MENU DI SIDEBAR
    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            // Langsung tutup sidebar begitu link menu (Tentang, Pendidikan, dll) diklik
            closeSidebar();

            const href = link.getAttribute("href");
            if (!href || !href.startsWith("#")) return;

            const target = document.getElementById(href.substring(1));
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
                history.replaceState(null, "", href);
            }
        });
    });

    // 3. ANIMASI REVEAL SAAT SCROLL
    const animatedElements = document.querySelectorAll(
        ".hero-content, .tentang-card, .bento-card, .projek, .projek-card, .item"
    );

    const animationObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1 }
    );

    animatedElements.forEach(function (element) {
        element.classList.add("reveal");
        animationObserver.observe(element);
    });

    // 4. PROGRESS BAR KEAHLIAN
    const progressBars = document.querySelectorAll(".progress-bar .progress");

    const progressObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetWidth = getComputedStyle(bar)
                        .getPropertyValue("--target")
                        .trim();
                    bar.style.width = targetWidth || "0%";
                    observer.unobserve(bar);
                }
            });
        },
        { threshold: 0.2 }
    );

    progressBars.forEach(function (bar) {
        progressObserver.observe(bar);
    });

    // 5. MENU AKTIF SAAT SCROLL
    const sections = document.querySelectorAll(
        "#beranda, #tentang, #pendidikan, #keahlian, #portofolio, #kontak"
    );

    const sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navLinks.forEach(function (link) {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") === "#" + entry.target.id
                        );
                    });
                }
            });
        },
        { rootMargin: "-20% 0px -65% 0px" }
    );

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });
});
