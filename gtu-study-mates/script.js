// Data Simulation
const resourceData = {
    "1-2": [
        { subject: "Mathematics 1", notes: "#", pdf: "#", video: "#", lab: null },
        { subject: "Basic Electrical Engineering", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Programming for Problem Solving", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Engineering Graphics", notes: null, pdf: "#", video: null, lab: "#" }
    ],
    "3": [
        { subject: "Data Structures", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Database Management Systems", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Digital Fundamentals", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Probability and Statistics", notes: "#", pdf: "#", video: null, lab: null }
    ],
    "4": [
        { subject: "Operating System", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Computer Organization", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Object Oriented Programming", notes: "#", pdf: "#", video: "#", lab: "#" }
    ],
    "5": [
        { subject: "Design and Analysis of Algorithms", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Computer Networks", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Software Engineering", notes: "#", pdf: "#", video: "#", lab: null }
    ],
    "6": [
        { subject: "Web Technologies", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Theory of Computation", notes: "#", pdf: "#", video: "#", lab: null },
        { subject: "Advanced Java", notes: "#", pdf: "#", video: "#", lab: "#" }
    ],
    "7": [
        { subject: "Machine Learning", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Compiler Design", notes: "#", pdf: "#", video: "#", lab: null },
        { subject: "Information Security", notes: "#", pdf: "#", video: "#", lab: "#" }
    ],
    "8": [
        { subject: "Artificial Intelligence", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Cloud Computing", notes: "#", pdf: "#", video: "#", lab: "#" },
        { subject: "Project", notes: null, pdf: null, video: null, lab: null }
    ],
    "100": [
        { subject: "NPTEL Courses", notes: null, pdf: "#", video: null, lab: null },
        { subject: "Sports/Hackathon Certificates", notes: null, pdf: "#", video: null, lab: null },
        { subject: "NGO Work", notes: null, pdf: "#", video: null, lab: null }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    // 1. Loading Animation
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 3. Sticky Navbar & Active Link Update on Scroll
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }
        
        // Fade in animation trigger
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                el.classList.add('visible');
            }
        });
    });

    // Initial trigger for elements already in view
    setTimeout(() => {
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight - 50) {
                el.classList.add('visible');
            }
        });
    }, 100);

    // 4. Semester Cards Modal Logic
    const modal = document.getElementById('resourceModal');
    const closeBtn = document.querySelector('.close-btn');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const semesterCards = document.querySelectorAll('.semester-card');

    semesterCards.forEach(card => {
        card.addEventListener('click', () => {
            const sem = card.getAttribute('data-sem');
            const semText = card.innerText.replace('\n', ' ');
            
            modalTitle.innerText = `${semText} Resources`;
            modalBody.innerHTML = ''; // Clear previous content

            const resources = resourceData[sem];
            
            if (resources && resources.length > 0) {
                resources.forEach(res => {
                    const item = document.createElement('div');
                    item.className = 'resource-item';
                    
                    let linksHTML = '';
                    if (res.notes) linksHTML += `<a href="${res.notes}" title="Notes"><i class="fas fa-file-alt"></i></a>`;
                    if (res.pdf) linksHTML += `<a href="${res.pdf}" title="GTU Paper"><i class="fas fa-file-pdf"></i></a>`;
                    if (res.video) linksHTML += `<a href="${res.video}" title="Playlist"><i class="fas fa-video"></i></a>`;
                    if (res.lab) linksHTML += `<a href="${res.lab}" title="Lab Manual"><i class="fas fa-flask"></i></a>`;

                    // Default to just a dot if no resources
                    if(linksHTML === '') linksHTML = '<span style="color:#ccc">Coming Soon</span>';

                    item.innerHTML = `
                        <div class="resource-info">
                            <h4>${res.subject}</h4>
                            <p>Study Materials & Resources</p>
                        </div>
                        <div class="resource-links">
                            ${linksHTML}
                        </div>
                    `;
                    modalBody.appendChild(item);
                });
            } else {
                modalBody.innerHTML = '<p>No resources available for this section yet.</p>';
            }

            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // 5. Search Functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    const performSearch = () => {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) return;

        let foundResults = [];
        
        // Search through all semesters and subjects
        for (const [sem, subjects] of Object.entries(resourceData)) {
            subjects.forEach(sub => {
                if (sub.subject.toLowerCase().includes(query)) {
                    foundResults.push({
                        sem: sem === '1-2' ? 'First Year' : (sem === '100' ? '100 Points Activity' : `Semester ${sem}`),
                        data: sub
                    });
                }
            });
        }

        // Display results in modal
        modalTitle.innerText = `Search Results for "${query}"`;
        modalBody.innerHTML = '';

        if (foundResults.length > 0) {
            foundResults.forEach(res => {
                const item = document.createElement('div');
                item.className = 'resource-item';
                
                let linksHTML = '';
                if (res.data.notes) linksHTML += `<a href="${res.data.notes}" title="Notes"><i class="fas fa-file-alt"></i></a>`;
                if (res.data.pdf) linksHTML += `<a href="${res.data.pdf}" title="GTU Paper"><i class="fas fa-file-pdf"></i></a>`;
                if (res.data.video) linksHTML += `<a href="${res.data.video}" title="Playlist"><i class="fas fa-video"></i></a>`;
                if (res.data.lab) linksHTML += `<a href="${res.data.lab}" title="Lab Manual"><i class="fas fa-flask"></i></a>`;

                if(linksHTML === '') linksHTML = '<span style="color:#ccc">Coming Soon</span>';

                item.innerHTML = `
                    <div class="resource-info">
                        <h4>${res.data.subject}</h4>
                        <p>${res.sem}</p>
                    </div>
                    <div class="resource-links">
                        ${linksHTML}
                    </div>
                `;
                modalBody.appendChild(item);
            });
        } else {
            modalBody.innerHTML = '<p>No matching resources found. Please try another search term.</p>';
        }

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // 6. Contact Form Logic (LocalStorage)
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Simple validation
        if (!name || !email || !subject || !message) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }

        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Save to LocalStorage to simulate backend
        const submission = {
            id: Date.now(),
            name,
            email,
            subject,
            message,
            date: new Date().toISOString()
        };

        let submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
        submissions.push(submission);
        localStorage.setItem('contactSubmissions', JSON.stringify(submissions));

        // Show success message and clear form
        showMessage('Thank you! Your message has been sent successfully.', 'success');
        contactForm.reset();
        
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });

    function showMessage(msg, type) {
        formMessage.textContent = msg;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
    }
});
