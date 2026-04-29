document.addEventListener('DOMContentLoaded', () => {
    const headerContainer = document.getElementById('header-container');

    if (headerContainer) {
        // Since we are running from file:// or a simple server, relative paths to assets matter.
        // We assume all HTML files are at the root level alongside index.html.
        const headerHTML = `
            <header class="site-header">
                <div class="logo-container">
                    <a href="index.html" style="display: flex; align-items: center; gap: 5px;">
                        <img src="assets/img/logo/NextLevelRankers_logo-.gif" alt="Next Level Rankers Logo Icon">
                        <img src="assets/img/logo/NextLevelRankers Text.gif" alt="Next Level Rankers Text">
                    </a>
                </div>
                <nav class="main-nav">
                    <ul>
                        <li><a href="index.html">Home</a></li>
                        <li><a href="services.html">Services</a></li>
                        <li><a href="portfolio.html">Portfolio</a></li>
                        <li><a href="packages.html">Packages</a></li>
                        <li><a href="combo-packages.html">Combo Packages</a></li>
                        <li><a href="testimonials.html">Testimonials</a></li>
                        <li><a href="contact.html">Contact</a></li>
                    </ul>
                </nav>
                <div class="header-cta">
                    <a href="contact.html" class="cta-btn">Contact Us</a>
                </div>
            </header>
        `;

        headerContainer.innerHTML = headerHTML;
    }
});
