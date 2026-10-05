const fs = require('fs');
let content = fs.readFileSync('src/layouts/Layout.astro', 'utf8');

const observerScript = `
        <script is:inline>
            document.addEventListener('DOMContentLoaded', () => {
                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (prefersReducedMotion) return;

                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.setAttribute('data-revealed', 'true');
                            observer.unobserve(entry.target);
                        }
                    });
                }, {
                    root: null,
                    rootMargin: '0px 0px -50px 0px',
                    threshold: 0.05
                });

                const elements = document.querySelectorAll('.card, .statement-card, .legend-section, .newsletter-section');
                elements.forEach(el => {
                    el.classList.add('subtle-reveal');
                    observer.observe(el);
                });
            });
        </script>
`;

content = content.replace(/<\/body>/, observerScript + '\t</body>');
fs.writeFileSync('src/layouts/Layout.astro', content, 'utf8');
console.log("Added observer to Layout.");
