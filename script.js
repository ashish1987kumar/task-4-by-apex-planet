const menuButton = document.getElementById('menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        // Add a click event listener to the menu button
        menuButton.addEventListener('click', () => {
            // Toggle the 'hidden' class on the mobile menu
            mobileMenu.classList.toggle('hidden');
        });

        // Get all navigation links
        const navLinks = document.querySelectorAll('a[href^="#"]');

        // Loop through each link and add a click event listener for smooth scrolling
        navLinks.forEach(link => {
            link.addEventListener('click', (event) => {
                // Prevent the default anchor link behavior
                event.preventDefault();

                // Get the href attribute (the section ID)
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                // Check if the target section exists
                if (targetSection) {
                    // Scroll to the target section smoothly
                    targetSection.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Get the contact form element
        const contactForm = document.getElementById('contact-form');

        // Add a submit event listener to the form
        contactForm.addEventListener('submit', (event) => {
            // Prevent the default form submission
            event.preventDefault();

            // Get form data
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Log the data to the console (in a real-world scenario, you would send this to a backend)
            console.log("Form submitted!");
            console.log("Name:", name);
            console.log("Email:", email);
            console.log("Message:", message);

            // You can also display a success message to the user here
            const successMessage = document.createElement('p');
            successMessage.textContent = 'Thank you for your message! I will get back to you shortly.';
            successMessage.classList.add('text-green-600', 'mt-4');
            contactForm.appendChild(successMessage);

            // Clear the form after submission
            contactForm.reset();
        });