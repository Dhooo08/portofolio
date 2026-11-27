/**
 * ==========================================================================
 * PORTOFOLIO PRIBADI SISWA PPLG - MUHAMMAD RIDHO RABBANI
 * Script: Auto Theme (Dark/Light), Bilingual i18n (ID/EN), Carousel & Modal
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* ======================================================================
       01. BILINGUAL I18N DICTIONARY (ID & EN)
       ====================================================================== */
    const translations = {
        id: {
            // Meta & Nav
            page_title: "Muhammad Ridho Rabbani | Junior Web Developer & Siswa PPLG",
            nav_home: "Beranda",
            nav_about: "Tentang Saya",
            nav_skills: "Keahlian",
            nav_projects: "Proyek",
            nav_social: "Media Sosial",

            // Hero
            hero_badge: "Student • Junior Web Developer",
            hero_greeting: "Halo, Saya",
            hero_role: "Siswa PPLG SMK Media Informatika • Junior Web Developer",
            hero_bio: "Saya adalah siswa jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) yang memiliki minat kuat pada rekayasa antarmuka web dan logika pemrograman server. Berfokus pada pembelajaran fundamental web yang terstruktur, responsive design, dan pembuatan solusi web fungsional yang bersih serta terorganisir.",
            hero_btn_projects: "Eksplorasi Proyek",
            hero_btn_about: "Tentang Saya",

            // About
            about_tag: "TENTANG SAYA",
            about_title: "Latar Belakang & Fokus Belajar",
            about_lead: "Gambaran singkat mengenai perjalanan akademik, ketertarikan teknologi, dan arah eksplorasi saya di bidang rekayasa perangkat lunak.",
            about_photo_badge: "Belajar &amp; Pengembangan",
            about_photo_caption: "Dokumentasi aktivitas belajar dan pengembangan web",
            about_intro_eyebrow: "Perkenalan Singkat",
            about_heading: "Membangun fondasi rekayasa perangkat lunak sejak bangku sekolah kejuruan.",
            about_text_p1: "Nama saya Muhammad Ridho Rabbani, biasa dipanggil <strong>Ridho</strong>. Sebagai siswa SMK Media Informatika jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) angkatan 2024–2027 yang berdomisili di Tangerang, Banten, saya aktif melatih pemahaman logika pemrograman dan pengembangan web secara mandiri maupun melalui kurikulum sekolah.",
            about_text_p2: "Ketertarikan saya pada teknologi berawal dari rasa ingin tahu tentang bagaimana antarmuka digital dapat menghubungkan informasi secara langsung dan efisien kepada pengguna. Hal tersebut memotivasi saya untuk mendalami bagaimana kode HTML, CSS, JavaScript, serta teknologi backend seperti PHP dan Laravel berinteraksi dalam membentuk aplikasi yang utuh.",
            about_focus_title: "Fokus Pembelajaran Saat Ini:",
            about_focus_item1: "Penerapan clean HTML semantik dan styling utility Tailwind CSS.",
            about_focus_item2: "Pemahaman logika interaktif JavaScript DOM untuk pengalaman pengguna yang responsif.",
            about_focus_item3: "Implementasi arsitektur Model-View-Controller (MVC) menggunakan Laravel.",
            about_focus_item4: "Pengolahan basis data relasional MySQL melalui query dan operasi CRUD dasar.",
            about_edu_title: "Pendidikan Formal",
            about_edu_status: "Siswa Aktif",
            about_label_school: "Institusi",
            about_label_major: "Program Keahlian",
            about_val_major: "Pengembangan Perangkat Lunak dan Gim (PPLG)",
            about_label_year: "Tahun Pendidikan",
            about_label_level: "Tingkat / Status",
            about_val_level: "Pelajar / Junior Web Developer",
            about_meta_title: "Data Diri",
            about_meta_status: "Profil Pelajar",
            about_label_name: "Nama Lengkap",
            about_label_nick: "Nama Panggilan",
            about_label_domicile: "Domisili",
            about_val_domicile: "Tangerang, Banten",
            about_label_interest: "Bidang Minat",
            about_val_interest: "Web Development & Software Engineering",

            // Skills
            skills_tag: "TECHNICAL SKILLS & TOOLS",
            skills_title: "Technical Skills & Tools",
            skills_lead: "Keterampilan teknis dan perangkat lunak yang saya pelajari serta terapkan secara realistis dalam tugas praktikum sekolah dan proyek eksplorasi pribadi.",
            skills_group1_title: "Frontend &amp; Mobile Development",
            skills_group2_title: "Backend, Database &amp; Tools",
            skill_html5_scope: "Experienced • Semantik",
            skill_css3_scope: "Experienced • Grid & Flex",
            skill_js_scope: "Intermediate • DOM Logic",
            skill_responsive_scope: "Mobile-first & Media Queries",
            skill_tailwind_scope: "Utility-First Framework",
            skill_php_scope: "Intermediate • Server Logic",
            skill_laravel_scope: "MVC Framework & Routing",
            skill_api_scope: "Endpoints & JSON",
            skill_dbdesign_scope: "Skema Tabel & Relasi",
            skill_word_scope: "Dokumentasi & Laporan",
            skill_excel_scope: "Data & Spesifikasi",
            skill_ppt_scope: "Presentasi Proyek",

            // Projects
            projects_tag: "PORTOFOLIO KARYA",
            projects_title: "Hasil Proyek & Eksplorasi",
            projects_lead: "Hasil pengerjaan proyek tugas praktikum sekolah SMK dan eksplorasi mandiri dalam mengembangkan aplikasi web fungsional.",
            projects_counter_hint: "• Geser atau gunakan tombol navigasi",
            p1_category: "Web Application • UMKM",
            p1_desc: "Website katalog produk dan media promosi digital interaktif untuk usaha mikro perlengkapan alat tulis sekolah dan kantor.",
            p2_category: "Web Application • F&B",
            p2_desc: "Website informasi menu, profil kafe, dan pemesanan digital untuk mempermudah pelanggan melihat sajian kuliner secara praktis.",
            p3_title: "Perpustakaan Digital",
            p3_category: "Web Platform • Edukasi",
            p3_desc: "Website katalog buku digital dengan antarmuka responsif untuk memudahkan siswa mencari dan memeriksa status ketersediaan koleksi pustaka.",
            btn_view_detail: "Detail Proyek",

            // Social
            social_tag: "GET IN TOUCH",
            social_title: "Media Sosial & Profil",
            social_lead: "Ikuti keseharian belajar dan dokumentasi perjalanan saya sebagai siswa PPLG melalui akun media sosial dan profil repositori kode saya.",

            // Footer
            footer_tagline: "Siswa PPLG SMK Media Informatika (2024–2027) • Junior Web Developer",
            footer_copy: "© 2026 Muhammad Ridho Rabbani. Portofolio Siswa PPLG.",
            footer_top: "Kembali ke atas",

            // Modal
            modal_desc_heading: "Deskripsi Proyek",
            modal_features_heading: "Fitur & Implementasi Utama",
            modal_tech_heading: "Teknologi yang Digunakan",
            modal_close_btn: "Tutup Detail"
        },
        en: {
            // Meta & Nav
            page_title: "Muhammad Ridho Rabbani | Junior Web Developer & Vocational Student",
            nav_home: "Home",
            nav_about: "About Me",
            nav_skills: "Skills",
            nav_projects: "Projects",
            nav_social: "Social Media",

            // Hero
            hero_badge: "Student • Junior Web Developer",
            hero_greeting: "Hello, I am",
            hero_role: "Software & Game Engineering Student at SMK Media Informatika • Junior Web Developer",
            hero_bio: "I am a Software & Game Engineering (PPLG) vocational high school student passionate about web interfaces and server-side programming. Focused on solid web fundamentals, modern responsive design, and building clean, structured, and functional digital solutions.",
            hero_btn_projects: "Explore Projects",
            hero_btn_about: "About Me",

            // About
            about_tag: "ABOUT ME",
            about_title: "Background & Learning Focus",
            about_lead: "A concise overview of my academic journey, interest in modern technology, and practical exploration in software engineering.",
            about_photo_badge: "Learning &amp; Development",
            about_photo_caption: "Documentation of study activities & web development",
            about_intro_eyebrow: "Brief Introduction",
            about_heading: "Building solid software engineering foundations from vocational school.",
            about_text_p1: "My name is Muhammad Ridho Rabbani, known as <strong>Ridho</strong>. As a Software and Game Engineering (PPLG) student at SMK Media Informatika (Class of 2024–2027) based in Tangerang, Banten, I actively hone my programming logic and web development through school curriculum and self-directed practice.",
            about_text_p2: "My passion for technology began with curiosity about how digital interfaces connect information directly and efficiently with users. This continues to drive my learning of semantic HTML, modern CSS, interactive JavaScript, and backend frameworks such as PHP and Laravel to create robust applications.",
            about_focus_title: "Current Learning Focus:",
            about_focus_item1: "Clean semantic HTML structure and utility-first Tailwind CSS styling.",
            about_focus_item2: "Interactive JavaScript DOM manipulation for smooth and responsive user experiences.",
            about_focus_item3: "Model-View-Controller (MVC) architecture implementation using Laravel.",
            about_focus_item4: "Relational MySQL database management with structured queries and foundational CRUD operations.",
            about_edu_title: "Formal Education",
            about_edu_status: "Active Student",
            about_label_school: "Institution",
            about_label_major: "Major Program",
            about_val_major: "Software & Game Engineering (PPLG)",
            about_label_year: "Academic Years",
            about_label_level: "Status",
            about_val_level: "Student / Junior Web Developer",
            about_meta_title: "Personal Profile",
            about_meta_status: "Student Profile",
            about_label_name: "Full Name",
            about_label_nick: "Nickname",
            about_label_domicile: "Location",
            about_val_domicile: "Tangerang, Banten, Indonesia",
            about_label_interest: "Key Interests",
            about_val_interest: "Web Development & Software Engineering",

            // Skills
            skills_tag: "TECHNICAL SKILLS & TOOLS",
            skills_title: "Technical Skills & Tools",
            skills_lead: "Technical skills and software tools that I learn and apply realistically in school practical assignments and personal coding experiments.",
            skills_group1_title: "Frontend &amp; Mobile Development",
            skills_group2_title: "Backend, Database &amp; Tools",
            skill_html5_scope: "Experienced • Semantics",
            skill_css3_scope: "Experienced • Grid & Flex",
            skill_js_scope: "Intermediate • DOM Logic",
            skill_responsive_scope: "Mobile-first & Media Queries",
            skill_tailwind_scope: "Utility-First Framework",
            skill_php_scope: "Intermediate • Server Logic",
            skill_laravel_scope: "MVC Framework & Routing",
            skill_api_scope: "Endpoints & JSON",
            skill_dbdesign_scope: "Table Schema & Relations",
            skill_word_scope: "Documentation & Reports",
            skill_excel_scope: "Data & Specifications",
            skill_ppt_scope: "Project Presentations",

            // Projects
            projects_tag: "PROJECT PORTFOLIO",
            projects_title: "Projects & Practical Work",
            projects_lead: "Practical assignments from vocational high school and self-directed experiments in building functional web applications.",
            projects_counter_hint: "• Swipe or use navigation buttons",
            p1_category: "Web Application • Small Business",
            p1_desc: "Product catalog website and interactive digital showcase for a local stationery and school supplies business.",
            p2_category: "Web Application • F&B",
            p2_desc: "Culinary profile, menu presentation, and digital ordering website designed to streamline dining selections.",
            p3_title: "Digital Library",
            p3_category: "Web Platform • Education",
            p3_desc: "Digital book catalog platform with responsive interface helping students browse and check library book availability.",
            btn_view_detail: "Project Details",

            // Social
            social_tag: "GET IN TOUCH",
            social_title: "Social Media & Profiles",
            social_lead: "Follow my daily learning journey and vocational high school coding experiments on my primary social channels.",

            // Footer
            footer_tagline: "Software & Game Engineering Student at SMK Media Informatika (2024–2027) • Junior Web Developer",
            footer_copy: "© 2026 Muhammad Ridho Rabbani. Vocational Student Portfolio.",
            footer_top: "Back to top",

            // Modal
            modal_desc_heading: "Project Overview",
            modal_features_heading: "Key Features & Implementation",
            modal_tech_heading: "Technologies Used",
            modal_close_btn: "Close Details"
        }
    };

    /* ======================================================================
       02. BILINGUAL MODAL PROJECTS DATA
       ====================================================================== */
    const projectsData = {
        alisa: {
            id: {
                title: "Alisa Stationery",
                category: "Web Application • UMKM",
                scope: "Proyek Praktikum Siswa PPLG",
                image: "img/ATK_dashboard.png",
                alt: "Tangkapan layar antarmuka proyek Alisa Stationery",
                description: "Website katalog produk dan media promosi digital yang dirancang untuk mendukung operasional bisnis UMKM perlengkapan alat tulis sekolah dan kantor. Proyek ini memfokuskan pada penyajian katalog produk yang terstruktur, rapi, dan mudah ditelusuri oleh calon pembeli.",
                features: [
                    "Perancangan katalog produk interaktif dengan kategori kebutuhan sekolah dan kantor.",
                    "Pemanfaatan framework Laravel untuk manajemen routing, controller, dan Blade view.",
                    "Penyimpanan dan pengelolaan basis data produk terstruktur menggunakan MySQL.",
                    "Implementasi operasi CRUD dasar untuk pengelolaan data produk pada sistem.",
                    "Tata letak halaman responsif menggunakan Tailwind CSS untuk kemudahan akses via smartphone."
                ],
                tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade Templating"]
            },
            en: {
                title: "Alisa Stationery",
                category: "Web Application • Small Business",
                scope: "Vocational High School Practical Project",
                image: "img/ATK_dashboard.png",
                alt: "Screenshot of Alisa Stationery project interface",
                description: "A digital product catalog and promotion website built to support local stationery and school supply shops. The project emphasizes structured product organization, clean UX, and seamless navigation for customers.",
                features: [
                    "Interactive product catalog organized by school and office stationery categories.",
                    "Leveraging Laravel framework for routing, controller logic, and Blade templates.",
                    "Structured relational database schema and management using MySQL.",
                    "Foundational CRUD operations for managing product inventories.",
                    "Fully responsive layout crafted with Tailwind CSS for mobile users."
                ],
                tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Blade Templating"]
            }
        },
        manosa: {
            id: {
                title: "Manosa Cafe & Resto",
                category: "Web Application • F&B",
                scope: "Proyek Pembelajaran Mandiri",
                image: "img/caffe_laporan.png",
                alt: "Tangkapan layar antarmuka proyek Manosa Cafe & Resto",
                description: "Website informasi dan simulasi pemesanan kuliner modern untuk mempermudah pengunjung melihat menu makanan, racikan kopi, serta detail harga sebelum melakukan pemesanan. Dibuat sebagai studi kasus alur data pesanan pada usaha kuliner.",
                features: [
                    "Penyajian daftar menu terorganisir berdasarkan kategori (Kopi, Makanan Utama, Dessert).",
                    "Simulasi formulir pemesanan meja dan pemilihan item makanan bagi pelanggan.",
                    "Penerapan arsitektur Model-View-Controller (MVC) berbasis framework Laravel.",
                    "Perancangan skema tabel MySQL untuk data menu dan riwayat pemesanan.",
                    "Desain antarmuka bersih dan ergonomis dengan palet warna bernuansa kafe modern."
                ],
                tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Responsive Design"]
            },
            en: {
                title: "Manosa Cafe & Resto",
                category: "Web Application • F&B",
                scope: "Self-Directed Practical Project",
                image: "img/caffe_laporan.png",
                alt: "Screenshot of Manosa Cafe & Resto project interface",
                description: "A modern culinary web application presenting cafe menus, artisan coffee blends, and real-time ordering simulation. Created as a practical case study in managing customer order data flows.",
                features: [
                    "Organized menu layout categorized into Coffee, Main Dishes, and Desserts.",
                    "Interactive table reservation simulation and item selection form.",
                    "Implementation of Model-View-Controller (MVC) architecture with Laravel.",
                    "Relational MySQL tables designed for menu items and order histories.",
                    "Ergonomic, modern cafe aesthetic optimized for desktop and mobile displays."
                ],
                tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Responsive Design"]
            }
        },
        perpustakaan: {
            id: {
                title: "Perpustakaan Digital",
                category: "Web Platform • Edukasi",
                scope: "Tugas Praktik Kejuruan PPLG",
                image: "img/perpus.png",
                alt: "Tangkapan layar antarmuka proyek Perpustakaan Digital",
                description: "Sistem katalog perpustakaan berbasis web dengan tampilan responsif yang dirancang untuk membantu siswa SMK menelusuri ketersediaan buku teks pelajaran, referensi pemrograman, dan modul kejuruan secara cepat.",
                features: [
                    "Fitur pencarian instan judul buku dan kategori keahlian perangkat lunak.",
                    "Indikator status ketersediaan koleksi pustaka (Tersedia atau Sedang Dipinjam).",
                    "Tata letak semantik dengan HTML5 murni dan styling utility Tailwind CSS.",
                    "Manipulasi interaktif DOM JavaScript untuk filter kategori dan simulasi pinjam buku.",
                    "Optimalisasi aksesibilitas dan kemudahan pembacaan di layar tablet dan ponsel pintar."
                ],
                tech: ["HTML5", "Tailwind CSS", "JavaScript ES6", "Responsive Layout"]
            },
            en: {
                title: "Digital Library",
                category: "Web Platform • Education",
                scope: "Vocational High School Assignment",
                image: "img/perpus.png",
                alt: "Screenshot of Digital Library project interface",
                description: "A responsive web-based library catalog designed to help vocational students search and inspect the real-time availability of textbooks, software documentation, and general literature.",
                features: [
                    "Instant search function by book title, author, and technical engineering subjects.",
                    "Status badges indicating real-time availability (Available or Borrowed).",
                    "Clean semantic HTML5 structure with utility-first Tailwind CSS design.",
                    "Vanilla JavaScript DOM manipulation for category filtering and loan simulations.",
                    "Accessibility-focused typography and responsive design for tablets and mobile."
                ],
                tech: ["HTML5", "Tailwind CSS", "JavaScript ES6", "Responsive Layout"]
            }
        }
    };

    /* ======================================================================
       03. THEME CONTROLLER (AUTO SYSTEM THEME & MANUAL TOGGLE)
       ====================================================================== */
    const themeToggleBtn = document.getElementById("themeToggle");
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    function getInitialTheme() {
        const storedTheme = localStorage.getItem("portfolio_theme");
        if (storedTheme === "light" || storedTheme === "dark") {
            return storedTheme;
        }
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
        return "light";
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("portfolio_theme", theme);

        if (metaThemeColor) {
            metaThemeColor.setAttribute("content", theme === "dark" ? "#0b111e" : "#365fce");
        }

        const isDark = (theme === "dark");
        if (themeToggleBtn) {
            themeToggleBtn.setAttribute(
                "aria-label",
                isDark ? "Ganti ke mode terang / Switch to light mode" : "Ganti ke mode gelap / Switch to dark mode"
            );
        }
    }

    let currentTheme = getInitialTheme();
    applyTheme(currentTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            currentTheme = (currentTheme === "dark") ? "light" : "dark";
            applyTheme(currentTheme);
        });
    }

    if (window.matchMedia) {
        window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
            if (!localStorage.getItem("portfolio_theme")) {
                currentTheme = e.matches ? "dark" : "light";
                applyTheme(currentTheme);
            }
        });
    }

    /* ======================================================================
       04. LANGUAGE CONTROLLER (AUTO DETECT & BILINGUAL TOGGLE)
       ====================================================================== */
    const langToggleBtn = document.getElementById("langToggle");
    const langLabel = document.getElementById("langLabel");
    const pageTitle = document.getElementById("pageTitle");

    function getInitialLanguage() {
        const storedLang = localStorage.getItem("portfolio_lang");
        if (storedLang === "id" || storedLang === "en") {
            return storedLang;
        }
        const browserLang = (navigator.language || navigator.userLanguage || "id").toLowerCase();
        if (browserLang.startsWith("id")) {
            return "id";
        }
        return "en";
    }

    let currentLang = getInitialLanguage();

    function applyLanguage(lang) {
        currentLang = lang;
        document.documentElement.lang = lang;
        localStorage.setItem("portfolio_lang", lang);

        const dict = translations[lang] || translations.id;

        if (pageTitle && dict.page_title) {
            pageTitle.textContent = dict.page_title;
        }

        if (langLabel) {
            langLabel.textContent = (lang === "id") ? "EN" : "ID";
        }

        if (langToggleBtn) {
            langToggleBtn.setAttribute(
                "aria-label",
                (lang === "id") ? "Ubah bahasa ke Bahasa Inggris" : "Switch language to Indonesian"
            );
        }

        const i18nElements = document.querySelectorAll("[data-i18n]");
        i18nElements.forEach(function (el) {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });

        const counterHint = document.querySelector(".counter-hint");
        if (counterHint && dict.projects_counter_hint) {
            counterHint.textContent = dict.projects_counter_hint;
        }
    }

    applyLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener("click", function () {
            const nextLang = (currentLang === "id") ? "en" : "id";
            applyLanguage(nextLang);
        });
    }

    /* ======================================================================
       05. NAVBAR MOBILE & SMOOTH SCROLL SPY
       ====================================================================== */
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    function closeNavMenu() {
        if (!navMenu || !menuToggle) return;
        navMenu.classList.remove("is-active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka navigasi menu");
    }

    function toggleNavMenu() {
        if (!navMenu || !menuToggle) return;
        const isOpen = navMenu.classList.toggle("is-active");
        menuToggle.classList.toggle("active");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup navigasi menu" : "Buka navigasi menu"
        );
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", toggleNavMenu);

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                closeNavMenu();
            });
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && navMenu.classList.contains("is-active")) {
                closeNavMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 768 && navMenu.classList.contains("is-active")) {
                closeNavMenu();
            }
        });
    }

    const sections = document.querySelectorAll("section[id]");
    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 120;

        sections.forEach(function (section) {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute("id");

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(function (link) {
                    if (link.getAttribute("href") === "#" + id) {
                        link.classList.add("active");
                    } else {
                        link.classList.remove("active");
                    }
                });
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavLink, { passive: true });

    /* ======================================================================
       06. PROJECT CAROUSEL / SLIDER (SWIPE, DRAG & CONTROLS)
       ====================================================================== */
    const viewport = document.getElementById("carouselViewport");
    const track = document.getElementById("carouselTrack");
    const btnPrev = document.getElementById("carouselPrev");
    const btnNext = document.getElementById("carouselNext");
    const counterCurrent = document.getElementById("counterCurrent");
    const dots = document.querySelectorAll(".carousel-dots .dot");
    const cards = document.querySelectorAll(".project-card");

    if (viewport && track && cards.length > 0) {
        let activeIndex = 0;
        const totalCards = cards.length;

        function updateSliderUI(index) {
            activeIndex = Math.max(0, Math.min(index, totalCards - 1));

            if (counterCurrent) {
                counterCurrent.textContent = String(activeIndex + 1).padStart(2, "0");
            }

            dots.forEach(function (dot, i) {
                if (i === activeIndex) {
                    dot.classList.add("active");
                } else {
                    dot.classList.remove("active");
                }
            });

            if (btnPrev) btnPrev.disabled = (activeIndex === 0);
            if (btnNext) btnNext.disabled = (activeIndex === totalCards - 1);
        }

        function scrollToCard(index) {
            if (index < 0 || index >= totalCards) return;
            const targetCard = cards[index];
            if (targetCard) {
                const targetLeft = targetCard.offsetLeft - track.offsetLeft;
                viewport.scrollTo({
                    left: targetLeft,
                    behavior: "smooth"
                });
                updateSliderUI(index);
            }
        }

        if (btnPrev) {
            btnPrev.addEventListener("click", function () {
                if (activeIndex > 0) {
                    scrollToCard(activeIndex - 1);
                }
            });
        }

        if (btnNext) {
            btnNext.addEventListener("click", function () {
                if (activeIndex < totalCards - 1) {
                    scrollToCard(activeIndex + 1);
                }
            });
        }

        dots.forEach(function (dot) {
            dot.addEventListener("click", function () {
                const slideIdx = parseInt(this.getAttribute("data-slide"), 10);
                if (!isNaN(slideIdx)) {
                    scrollToCard(slideIdx);
                }
            });
        });

        let scrollTimeout;
        viewport.addEventListener("scroll", function () {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(function () {
                const viewportScrollLeft = viewport.scrollLeft;
                let closestIndex = 0;
                let minDistance = Infinity;

                cards.forEach(function (card, idx) {
                    const cardLeft = card.offsetLeft - track.offsetLeft;
                    const distance = Math.abs(viewportScrollLeft - cardLeft);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closestIndex = idx;
                    }
                });

                updateSliderUI(closestIndex);
            }, 50);
        }, { passive: true });

        viewport.addEventListener("keydown", function (e) {
            if (e.key === "ArrowLeft") {
                e.preventDefault();
                if (activeIndex > 0) scrollToCard(activeIndex - 1);
            } else if (e.key === "ArrowRight") {
                e.preventDefault();
                if (activeIndex < totalCards - 1) scrollToCard(activeIndex + 1);
            }
        });

        let isMouseDown = false;
        let startX = 0;
        let scrollStartLeft = 0;

        viewport.addEventListener("mousedown", function (e) {
            if (e.target.closest(".btn-detail")) return;
            isMouseDown = true;
            viewport.classList.add("is-dragging");
            startX = e.pageX - viewport.offsetLeft;
            scrollStartLeft = viewport.scrollLeft;
        });

        window.addEventListener("mouseup", function () {
            if (!isMouseDown) return;
            isMouseDown = false;
            viewport.classList.remove("is-dragging");
        });

        viewport.addEventListener("mousemove", function (e) {
            if (!isMouseDown) return;
            e.preventDefault();
            const x = e.pageX - viewport.offsetLeft;
            const walk = (x - startX) * 1.5;
            viewport.scrollLeft = scrollStartLeft - walk;
        });

        updateSliderUI(0);
    }

    /* ======================================================================
       07. MODAL DETAIL PROYEK (BILINGUAL SUPPORT)
       ====================================================================== */
    const modal = document.getElementById("projectModal");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const modalDismissBtn = document.getElementById("modalDismissBtn");
    const modalTitle = document.getElementById("modalProjectTitle");
    const modalCategory = document.getElementById("modalProjectCategory");
    const modalScope = document.getElementById("modalProjectScope");
    const modalImage = document.getElementById("modalProjectImage");
    const modalDesc = document.getElementById("modalProjectDesc");
    const modalFeatures = document.getElementById("modalProjectFeatures");
    const modalTech = document.getElementById("modalProjectTech");

    let lastFocusedElement = null;

    function openProjectModal(projectId) {
        const projectItem = projectsData[projectId];
        if (!projectItem || !modal) return;

        const project = projectItem[currentLang] || projectItem.id;

        lastFocusedElement = document.activeElement;

        if (modalTitle) modalTitle.textContent = project.title;
        if (modalCategory) modalCategory.textContent = project.category;
        if (modalScope) modalScope.textContent = project.scope;
        if (modalImage) {
            modalImage.src = project.image;
            modalImage.alt = project.alt;
        }
        if (modalDesc) modalDesc.textContent = project.description;

        if (modalFeatures) {
            modalFeatures.innerHTML = "";
            project.features.forEach(function (feat) {
                const li = document.createElement("li");
                li.textContent = feat;
                modalFeatures.appendChild(li);
            });
        }

        if (modalTech) {
            modalTech.innerHTML = "";
            project.tech.forEach(function (item) {
                const span = document.createElement("span");
                span.className = "modal-tech-tag";
                span.textContent = item;
                modalTech.appendChild(span);
            });
        }

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        if (modalCloseBtn) {
            setTimeout(function () {
                modalCloseBtn.focus();
            }, 60);
        }
    }

    function closeProjectModal() {
        if (!modal) return;
        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    const detailButtons = document.querySelectorAll(".btn-detail");
    detailButtons.forEach(function (btn) {
        btn.addEventListener("click", function () {
            const projectId = this.getAttribute("data-project");
            if (projectId) {
                openProjectModal(projectId);
            }
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
    if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeProjectModal);

    if (modal) {
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
            closeProjectModal();
        }
    });

});