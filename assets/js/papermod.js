import * as params from '@params';

function scrollToTop() {
    const topButton = document.getElementById("top-link");
    if (!topButton) return;

    document.addEventListener('scroll', () => {
        if (document.body.scrollTop > 600 || document.documentElement.scrollTop > 600) {
            topButton.style.visibility = "visible";
            topButton.style.opacity = "1";
        } else {
            topButton.style.visibility = "hidden";
            topButton.style.opacity = "0";
        }
    });
}

function themeToggle() {
    const themeButton = document.getElementById("theme-toggle");
    if (!themeButton) return;

    themeButton.hidden = false;
    themeButton.setAttribute("aria-pressed", document.body.classList.contains("dark"));
    themeButton.addEventListener("click", () => {
        themeButton.setAttribute("aria-pressed", document.body.classList.toggle("dark"));
    });
}

// Without JavaScript the links stay visible, including at phone widths.
function menuToggle() {
    const button = document.getElementById("menu-toggle");
    const links = document.getElementById("primary-links");
    if (!button || !links) return;
    const nav = button.closest("nav");
    const compact = window.matchMedia("(max-width: 900px)");
    const setOpen = (open) => {
        button.hidden = !compact.matches;
        links.hidden = compact.matches && !open;
        button.setAttribute("aria-expanded", String(open));
    };
    const close = () => setOpen(false);
    button.addEventListener("click", () => setOpen(links.hidden));
    nav.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && compact.matches && !links.hidden) {
            close();
            button.focus();
        }
    });
    document.addEventListener("click", (event) => {
        if (!nav.contains(event.target) || links.contains(event.target)) close();
    });
    document.addEventListener("focusin", (event) => {
        if (!nav.contains(event.target) && !links.hidden && compact.matches) close();
    });
    compact.addEventListener("change", close);
    close();
}

function scrollableMath() {
    const equations = document.querySelectorAll(".katex-display, .post-content :not(.katex-display) > .katex");
    if (!equations.length || !window.ResizeObserver) return;
    const measure = (element) => {
        // Some inline glyphs overhang their advance by one or two CSS pixels.
        if (element.scrollWidth > element.clientWidth + 2) {
            element.setAttribute("tabindex", "0");
        } else {
            element.removeAttribute("tabindex");
        }
    };
    const observer = new ResizeObserver(entries => entries.forEach(entry => measure(entry.target)));
    equations.forEach(element => observer.observe(element));
    document.fonts.ready.then(() => equations.forEach(measure));
}

function showCodeCopyButtons() {
    document.querySelectorAll('pre > code').forEach((codeblock) => {
        const container = codeblock.parentNode.parentNode;

        const copybutton = document.createElement('button');
        copybutton.classList.add('copy-code');
        copybutton.innerHTML = 'copy';

        function copyingDone() {
            copybutton.innerHTML = 'copied!';
            setTimeout(() => {
                copybutton.innerHTML = 'copy';
            }, 2000);
        }

        copybutton.addEventListener('click', () => {
            if ('clipboard' in navigator) {
                navigator.clipboard.writeText(codeblock.textContent);
                copyingDone();
                return;
            }

            const range = document.createRange();
            range.selectNodeContents(codeblock);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            try {
                document.execCommand('copy');
                copyingDone();
            } catch (e) { };
            selection.removeRange(range);
        });

        if (container.classList.contains("highlight")) {
            container.appendChild(copybutton);
        } else if (container.parentNode.firstChild == container) {
            // td containing LineNos
        } else if (codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.nodeName == "TABLE") {
            // table containing LineNos and code
            codeblock.parentNode.parentNode.parentNode.parentNode.parentNode.appendChild(copybutton);
        } else {
            codeblock.parentNode.appendChild(copybutton);
        }
    });
}

function openToc() {
    const toc = document.getElementById("toc");
    if (!toc) return;

    if (window.innerWidth > 1500 && window.innerHeight > 800) {
        toc.open = true;
    }
}

function progressBar() {
    const bar = document.getElementById("progressBar");
    if (!bar) return;

    document.addEventListener('scroll', () => {
        let scrollPercent = document.documentElement.scrollTop / (document.documentElement.scrollHeight - window.innerHeight) * 100;
        if (scrollPercent >= 99) { scrollPercent = 0 };
        bar.style.setProperty("--scrollAmount", scrollPercent + '%');
    });
}

if (params.scrollToTop) scrollToTop();
if (params.themeToggle) themeToggle();
if (params.showCodeCopyButtons) showCodeCopyButtons();
menuToggle();
document.addEventListener("DOMContentLoaded", scrollableMath, {once: true});
openToc();
progressBar();
