import { useEffect, useLayoutEffect } from 'react';

export const useBrowserLayoutEffect = import.meta.env.SSR ? useEffect : useLayoutEffect;

export function syncProjectSelectorHeight() {
    const selectorList = document.getElementById('project-selector-list');
    const projectContent = document.getElementById('project-content');

    if (!selectorList || !projectContent) {
        return;
    }

    if (window.matchMedia('(max-width: 1024px)').matches) {
        selectorList.style.maxHeight = '';
        return;
    }

    requestAnimationFrame(() => {
        selectorList.style.maxHeight = `${Math.ceil(projectContent.getBoundingClientRect().height)}px`;
    });
}

export function initializeEffects() {
    const events = new AbortController();
    function listen(target, type, callback, options = {}) {
        target.addEventListener(type, callback, { ...options, signal: events.signal });
    }

    const cursor = document.getElementById('custom-cursor');
    const mobile = window.innerWidth < 768;
    let anchored = false;
    function resetCursor() {
        anchored = false;
        Object.assign(cursor.style, {
            width: '30px', height: '30px', transition: 'width 0.2s, height 0.2s, transform 0s'
        });
    }
    listen(document, 'mousemove', event => {
        if (!anchored) {
            cursor.style.transform = `translate(${event.clientX - cursor.offsetWidth / 2}px, ${event.clientY - cursor.offsetHeight / 2}px)`;
        }
    });

    function anchorCursor(selector, width, height, offsetX, offsetY) {
        document.querySelectorAll(selector).forEach(item => {
            const isSkill = item.matches('.skill-item');
            const isLink = item.matches('.project-links a');
            const responsive = mobile && item.matches('.Left-NAV, .brand');
            listen(item, 'mouseenter', () => {
                const rect = (isSkill ? item.querySelector('.skill-logo') : item).getBoundingClientRect();
                const left = isLink ? rect.left : rect.left + rect.width / 2 - offsetX;
                const top = isLink ? rect.top : rect.top + rect.height / 2 - offsetY;
                anchored = true;
                Object.assign(cursor.style, {
                    width: (isLink ? rect.width : width) + 'px',
                    height: (isLink ? rect.height : height) + 'px',
                    transition: 'width 0.2s, height 0.2s, transform ' + (isSkill ? '0.5s' : '0.2s'),
                    transform: `translate(${left}px, ${top}px)`
                });
                if (responsive) cursor.style.display = 'block';
                if (isLink) cursor.style.borderRadius = getComputedStyle(item).borderRadius;
                if (item.matches('.Right-NAV')) cursor.style.borderRadius = '0%';
            });
            listen(item, 'mouseleave', () => {
                resetCursor();
                if (responsive) cursor.style.display = 'none';
                if (isLink || item.matches('.Right-NAV')) cursor.style.borderRadius = '100%';
            });
        });
    }

    anchorCursor('.Left-NAV', 80, 80, 40, 40);
    anchorCursor('.skill-item', 80, 80, 80, 40);
    anchorCursor('.brand', 200, 200, 100, 100);
    anchorCursor('.Right-NAV.nav-rightSide', 150, 50, 80, 22);
    anchorCursor('.project-links a', 0, 0, 0, 0);

    document.querySelectorAll('.headings, .images').forEach(item => {
        listen(item, 'mouseenter', () => {
            cursor.style.width = cursor.style.height = item.matches('.images') ? '200px' : '100px';
        });
        listen(item, 'mouseleave', () => { cursor.style.width = cursor.style.height = '30px'; });
    });
    if (mobile) {
        const hideCursor = () => { resetCursor(); cursor.style.display = 'none'; };
        listen(document, 'touchstart', hideCursor);
        listen(document, 'scroll', hideCursor);
    }

    const reveal = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
            target.classList.toggle(target.matches('.timeline-item') ? 'visible' : 'fade-up', isIntersecting);
        }
    }, { threshold: 0.1 });
    document.querySelectorAll('.timeline-item, .skill-item').forEach(item => reveal.observe(item));

    const resize = window.ResizeObserver && new ResizeObserver(syncProjectSelectorHeight);
    resize?.observe(document.getElementById('project-content'));
    listen(window, 'scroll', function () {
        const navbar = document.getElementById('navbar');
        const logo = document.getElementById('logo');
        if (window.scrollY > window.innerHeight * 0.1) {
            navbar.classList.add('navbar-visible');
            logo.classList.add('logo-visible');
        } else {
            navbar.classList.remove('navbar-visible');
            logo.classList.remove('logo-visible');
        }
    });
    listen(window, 'resize', syncProjectSelectorHeight);
    const projectSelectorList = document.getElementById('project-selector-list');
    if (projectSelectorList) {
        listen(projectSelectorList, 'wheel', event => {
            if (window.matchMedia('(max-width: 1024px)').matches) {
                return;
            }

            const isScrollable = projectSelectorList.scrollHeight > projectSelectorList.clientHeight;
            if (!isScrollable) {
                return;
            }

            const isScrollingUp = event.deltaY < 0;
            const isScrollingDown = event.deltaY > 0;
            const isAtTop = projectSelectorList.scrollTop <= 0;
            const isAtBottom =
                projectSelectorList.scrollTop + projectSelectorList.clientHeight >=
                projectSelectorList.scrollHeight - 1;

            if ((isScrollingUp && isAtTop) || (isScrollingDown && isAtBottom)) {
                event.preventDefault();
            }
        }, { passive: false });
    }
    document.querySelectorAll('.nav-rightSide').forEach(anchor => {
        listen(anchor, 'click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const targetPosition = targetSection.offsetTop;
                const startPosition = window.pageYOffset;
                const distance = targetPosition - startPosition;
                const duration = 100; // Duration in milliseconds
                let start = null;

                window.requestAnimationFrame(step);

                function step(timestamp) {
                    if (!start) start = timestamp;
                    const progress = timestamp - start;
                    window.scrollTo(0, easeInOutCubic(progress, startPosition, distance, duration));
                    if (progress < duration) {
                        window.requestAnimationFrame(step);
                    }
                }

                function easeInOutCubic(t, b, c, d) {
                    t /= d / 2;
                    if (t < 1) return c / 2 * t * t * t + b;
                    t -= 2;
                    return c / 2 * (t * t * t + 2) + b;
                }
            }
        });
    });
    const menuIcon = document.getElementById("menuIcon");
    const responsiveNav = document.getElementById("responsiveNav");
    const icon = menuIcon.querySelector("i");
    const navLinks = document.querySelectorAll("#responsiveNav a");
    let lastScrollY = window.scrollY;

    listen(menuIcon, "click", function () {
        responsiveNav.classList.toggle("show");

        // Toggle between menu icon (fa-bars) and close icon (fa-times)
        if (responsiveNav.classList.contains("show")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
            menuIcon.style.transform = "translateY(0)"; // Keep visible
            menuIcon.style.opacity = "1";
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close menu when clicking a nav link & smoothly scroll to section
    navLinks.forEach(link => {
        listen(link, "click", function (event) {
            const targetId = this.getAttribute("href");

            if (targetId.startsWith("#")) {
                event.preventDefault();
                const targetSection = document.getElementById(targetId.substring(1));

                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop,
                        behavior: "smooth"
                    });
                }

                // Close menu after clicking a link
                responsiveNav.classList.remove("show");
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    });

    listen(window, "scroll", function () {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const hideThreshold = windowHeight * 0.10; // 10% of window height

        if (scrollY > lastScrollY && scrollY > hideThreshold && icon.classList.contains("fa-bars")) {
            menuIcon.style.transform = "translateY(-110%)";
            menuIcon.style.opacity = "1";
        } else {
            menuIcon.style.transform = "translateY(0)";
            menuIcon.style.opacity = "1";
        }

        lastScrollY = scrollY;
    });
    const circles = [];
    document.querySelectorAll('.Dark-mode').forEach(toggle => {
        const icon = toggle.querySelector('i');
        let dark = false;
        listen(toggle, 'click', () => {
            const rect = toggle.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const circle = document.createElement('div');
            circle.className = 'sticky-circle';
            Object.assign(circle.style, { left: x + 'px', top: y + 'px' });
            document.body.appendChild(circle);
            circles.push(circle);
            setTimeout(() => Object.assign(circle.style, {
                width: '16000px', height: '16000px', left: (x - 8000) + 'px', top: (y - 8000) + 'px'
            }), 10);
            document.querySelector('.ME').classList.toggle('negative-effect');
            setTimeout(() => {
                dark = !dark;
                icon.classList.toggle('fa-sun', dark);
                icon.classList.toggle('fa-moon', !dark);
                if (toggle.id === 'mode-toggle') {
                    document.getElementById('tooltip-text').textContent = dark ? 'Light Mode' : 'Dark Mode';
                }
            }, 700);
        });
    });

    try {
        if (window.AOS) {
            // The CDN utility sheet is generated from the mounted markup.
            requestAnimationFrame(() => {
                if (!events.signal.aborted) window.AOS.init();
            });
        } else {
            document.body.classList.add('aos-fallback');
        }
    } catch (error) {
        document.body.classList.add('aos-fallback');
        console.error('AOS initialization failed:', error);
    }

    return () => {
        events.abort();
        reveal.disconnect();
        resize?.disconnect();
        circles.forEach(circle => circle.remove());
    };
}
