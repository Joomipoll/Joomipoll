document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        const activeLink = document.querySelector('.list a.active');
        
        if (activeLink) {
            const id = activeLink.getAttribute('href').substring(1);
            const content = document.getElementById(id);

            // Hidden all text blocks
            document.querySelectorAll('.content-display > div').forEach(block => {
                block.classList.add('hidden');
            });

            // Show block if it exists in html-file
            if (content) {
                content.classList.remove('hidden');
            }
        }
    }
});
