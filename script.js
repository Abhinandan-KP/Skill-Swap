// State Management
let walletBalance = 500;
let mealsBalance = 3;
let isVerified = false;
let bookedSessions = [];
let currentBookingSkill = null;
let currentDisputeSession = null;
let badges = [];

const MY_USER_NAME = "Me (You)";
const MY_AVATAR = "M";

// Mock Data for Skills
let skillsData = [
    { id: 1, title: "Advanced Python Tutoring", category: "tech", provider: "Alex Sharma", avatarImg: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop", bgImg: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=200&fit=crop", verified: true, desc: "Struggling with assignments? I'll teach you Python basics to advanced CP concepts. Passed with O grade.", price: "200 Credits", rating: 4.9, reviews: 24, badge: "Top Earner", isMine: false, locationName: "Tech Park, Room 402", coords: [12.824, 80.045], socialLink: "https://github.com/alexsharma" },
    { id: 2, title: "Figma UI/UX Design", category: "design", provider: "Priya Desai", avatarImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop", bgImg: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=200&fit=crop", verified: true, desc: "Need an app mockup for your club project? I can design a complete 5-screen flow.", price: "Barter: 2 Meals", rating: 5.0, reviews: 12, badge: "Portfolio Verified", isMine: false, locationName: "Oori Hostel, Room 112", coords: [12.821, 80.044], socialLink: "https://linkedin.com/in/priyadesai" },
    { id: 3, title: "Engineering Math (M2) Prep", category: "academics", provider: "Rahul Verma", avatarImg: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=150&h=150&fit=crop", bgImg: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=200&fit=crop", verified: true, desc: "Mid-terms coming up? Join my midnight exam help group. Guaranteed to pass.", price: "150 Credits", rating: 4.8, reviews: 45, badge: "Senior Vouched", isMine: false, locationName: "University Building, Room 201", coords: [12.823, 80.042], socialLink: "" },
    { id: 4, title: "Acoustic Guitar Basics", category: "hobbies", provider: "Kabir Singh", avatarImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop", bgImg: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&h=200&fit=crop", verified: false, desc: "Learn to play 5 popular songs in one week. Guitars provided during the session.", price: "100 Credits", rating: 4.5, reviews: 8, badge: "New Listing", isMine: false, locationName: "Nelson Mandela Hostel, Room 304", coords: [12.822, 80.046], socialLink: "https://spotify.com" }
];

const quizzesData = {
    "Advanced Python Tutoring": [
        { q: "What is the output of `print(2 ** 3)`?", options: ["6", "8", "9", "Error"], a: 1 },
        { q: "Which keyword is used to define a function in Python?", options: ["func", "define", "def", "function"], a: 2 },
        { q: "What data type is mutable?", options: ["Tuple", "String", "List", "Integer"], a: 2 },
        { q: "How do you insert a comment in Python?", options: ["//", "/*", "&lt;!--", "#"], a: 3 },
        { q: "Which method adds an element to the end of a list?", options: ["add()", "append()", "push()", "insert()"], a: 1 }
    ],
    "Figma UI/UX Design": [
        { q: "What is the shortcut to create a Frame in Figma?", options: ["R", "F", "A", "T"], a: 1 },
        { q: "What does 'Auto Layout' do?", options: ["Automatically saves the file", "Automatically resizes and aligns elements", "Automatically generates CSS", "Automatically selects colors"], a: 1 },
        { q: "Which tool is used to draw vector paths?", options: ["Pen tool", "Pencil tool", "Slice tool", "Move tool"], a: 0 },
        { q: "What is the purpose of 'Components' in Figma?", options: ["To export assets", "To create reusable design elements", "To animate layers", "To write code"], a: 1 },
        { q: "How can you share a prototype in Figma?", options: ["Export as PDF", "Share button link", "Download as ZIP", "Print it"], a: 1 }
    ],
    "Engineering Math (M2) Prep": [
        { q: "What is the Laplace transform of 1?", options: ["s", "1/s", "s^2", "1"], a: 1 },
        { q: "If the determinant of a matrix is 0, what does it mean?", options: ["It is invertible", "It is a unit matrix", "It is singular", "It is symmetric"], a: 2 },
        { q: "The solution to a linear differential equation consists of?", options: ["Complementary function and Particular integral", "Sine and Cosine", "Roots and Poles", "Real and Imaginary parts"], a: 0 },
        { q: "What is the integral of e^x?", options: ["x*e^x", "e^x + C", "ln(x)", "x^2"], a: 1 },
        { q: "Fourier series represents a periodic function as a sum of?", options: ["Polynomials", "Sines and Cosines", "Exponentials", "Logarithms"], a: 1 }
    ],
    "Acoustic Guitar Basics": [
        { q: "What are the standard tuning notes of a 6-string guitar from thickest to thinnest?", options: ["EADGBE", "DADGAD", "EBGDAE", "ABCDEF"], a: 0 },
        { q: "Which hand usually presses the strings on the fretboard for a right-handed player?", options: ["Right hand", "Left hand", "Both", "Neither"], a: 1 },
        { q: "What is a 'capo' used for?", options: ["To tune the guitar", "To change the pitch/key of the open strings", "To clean the strings", "To hold the pick"], a: 1 },
        { q: "How many strings does a standard acoustic guitar have?", options: ["4", "5", "6", "7"], a: 2 },
        { q: "What does 'strumming' mean?", options: ["Plucking a single string", "Sweeping across multiple strings", "Tuning the peg", "Tapping the body"], a: 1 }
    ]
};

// Router
let srmMap = null;
window.switchView = function(view) {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('wallet-view').classList.add('hidden');
    document.getElementById('map-view').classList.add('hidden');
    document.getElementById('history-view').classList.add('hidden');
    
    document.getElementById(view + '-view').classList.remove('hidden');
    if(view === 'wallet') renderWallet();
    if(view === 'history') renderHistory();
    if(view === 'map') {
        if(!srmMap) {
            // Initialize Leaflet Map centered on SRM Kattankulathur
            srmMap = L.map('mock-map').setView([12.823, 80.044], 16);
            
            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; OpenStreetMap contributors'
            }).addTo(srmMap);

            // Add pins for skills
            skillsData.forEach(skill => {
                if(skill.coords) {
                    const marker = L.marker(skill.coords).addTo(srmMap);
                    marker.bindPopup(`
                        <div style="text-align: center;">
                            <strong>${skill.locationName}</strong><br>
                            ${skill.provider} - ${skill.title}<br>
                            <button onclick="openBooking(${skill.id})" style="margin-top: 5px; padding: 3px 8px; font-size: 12px;" class="btn-primary">View Skill</button>
                        </div>
                    `);
                }
            });
        }
        setTimeout(() => srmMap.invalidateSize(), 100);
    }
    window.scrollTo(0,0);
}

// Verification Modal
window.openVerifyModal = function() {
    if(isVerified) return alert("You are already verified!");
    document.getElementById('verify-modal').classList.add('active');
}
window.closeVerifyModal = function() {
    document.getElementById('verify-modal').classList.remove('active');
}
window.processVerification = function() {
    let regNum = document.getElementById('verify-reg-num').value;
    if(!regNum) regNum = "RA2411003010249"; // Default fallback
    
    document.querySelector('#verify-modal .btn-primary').innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking University DB...';
    
    setTimeout(() => {
        isVerified = true;
        const btn = document.getElementById('verify-btn');
        btn.innerHTML = '<i class="fa-solid fa-check-circle"></i> Verified';
        btn.style.color = 'var(--accent)';
        btn.style.borderColor = 'var(--accent)';
        
        skillsData.forEach(s => { if (s.isMine) s.verified = true; });
        if(document.getElementById('home-view').classList.contains('hidden') === false) {
            renderSkills(document.querySelector('.filter-btn.active').dataset.filter);
        }
        
        closeVerifyModal();
        alert("Success: Zero Fake Profiles! Your College ID is now verified in the system.");
    }, 1500);
}

// Social Icon Generator Helper
function getSocialIconHtml(url) {
    if (!url) return '';
    let iconClass = 'fa-solid fa-link';
    let brandColor = 'var(--text-muted)';
    const lowerUrl = url.toLowerCase();
    
    if (lowerUrl.includes('github.com')) { iconClass = 'fa-brands fa-github'; brandColor = '#333'; }
    else if (lowerUrl.includes('linkedin.com')) { iconClass = 'fa-brands fa-linkedin'; brandColor = '#0077b5'; }
    else if (lowerUrl.includes('spotify.com')) { iconClass = 'fa-brands fa-spotify'; brandColor = '#1db954'; }
    else if (lowerUrl.includes('youtube.com')) { iconClass = 'fa-brands fa-youtube'; brandColor = '#ff0000'; }
    else if (lowerUrl.includes('instagram.com')) { iconClass = 'fa-brands fa-instagram'; brandColor = '#E1306C'; }
    
    return `<a href="${url}" target="_blank" title="View Portfolio/Profile" onclick="event.stopPropagation()" style="color: ${brandColor}; margin-left: 0.5rem; font-size: 1.1rem; text-decoration: none; display: inline-flex; align-items: center; justify-content: center;"><i class="${iconClass}"></i></a>`;
}

// Render Skills
function renderSkills(filter = 'all') {
    const container = document.getElementById('skills-container');
    container.innerHTML = '';
    const filtered = filter === 'all' ? skillsData : skillsData.filter(s => s.category === filter);

    filtered.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.innerHTML = `
            <div class="skill-header" style="background-image: url('${skill.bgImg}'); background-size: cover; background-position: center;">
                <div class="skill-badge">${skill.badge}</div>
                <div class="provider-avatar" style="background-image: url('${skill.avatarImg}'); background-size: cover; background-position: center;"></div>
            </div>
            <div class="skill-body">
                <div class="provider-name" style="display:flex; align-items:center;">
                    ${skill.provider} 
                    ${skill.verified ? '<i class="fa-solid fa-circle-check verified-icon" title="College ID Verified" style="margin-left: 0.25rem;"></i>' : ''}
                    ${skill.isMine ? '<span class="badge-me" style="margin-left: auto;">Your Listing</span>' : ''}
                </div>
                <h3 class="skill-title">${skill.title}</h3>
                <p class="skill-desc">${skill.desc}</p>
                <div class="skill-footer">
                    <span class="price"><i class="fa-solid fa-wallet"></i> ${skill.price}</span>
                    <span class="rating" onclick="alert('Trust Engine: ${skill.provider} has ${skill.reviews} reviews and mandatory senior vouching.')">
                        <i class="fa-solid fa-star"></i> ${skill.rating} (${skill.reviews})
                    </span>
                </div>
                ${skill.socialLink ? `
                    <button class="btn-outline full-width" style="margin-bottom: 0.5rem; font-size: 0.875rem; padding: 0.5rem;" onclick="document.getElementById('ids-${skill.id}').style.display = document.getElementById('ids-${skill.id}').style.display === 'none' ? 'block' : 'none'">Provider IDs</button>
                    <div id="ids-${skill.id}" style="display: none; padding: 0.5rem; background: var(--light-bg); border-radius: 8px; margin-bottom: 0.5rem; text-align: center;">
                        ${skill.socialLink.split(',').map(link => getSocialIconHtml(link.trim())).join(' ')}
                    </div>
                ` : ''}
                ${skill.isMine 
                    ? `<button class="btn-danger full-width" onclick="removeSkill(${skill.id})"><i class="fa-solid fa-trash"></i> Remove</button>`
                    : `
                      <div style="display: flex; gap: 0.5rem; width: 100%;">
                          <button class="btn-outline" style="flex: 1;" onclick="openChatModal('${skill.provider}')"><i class="fa-solid fa-comment"></i> Chat</button>
                          <button class="btn-primary" style="flex: 1;" onclick="openBooking(${skill.id})">Book Session</button>
                      </div>
                      `
                }
            </div>
        `;
        container.appendChild(card);
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderSkills(e.target.dataset.filter);
    });
});

// Offer Skill Logic
window.openOfferModal = function() { document.getElementById('offer-modal').classList.add('active'); }
window.closeOfferModal = function() { document.getElementById('offer-modal').classList.remove('active'); document.getElementById('offer-form').reset(); }

window.submitSkill = function(e) {
    e.preventDefault();
    skillsData.unshift({
        id: Date.now(),
        title: document.getElementById('offer-title').value,
        category: document.getElementById('offer-category').value,
        provider: MY_USER_NAME, avatarImg: MY_AVATAR, verified: isVerified,
        desc: document.getElementById('offer-desc').value,
        price: document.getElementById('offer-price').value,
        socialLink: document.getElementById('offer-social').value,
        rating: 5.0, reviews: 0, badge: "New Listing", isMine: true,
        bgImg: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=200&fit=crop",
        locationName: "TBD", coords: [12.823, 80.044]
    });
    
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
    renderSkills('all');
    closeOfferModal(); switchView('home'); window.scrollToExplore();
}

// Quiz System Logic
let currentQuizTitle = "";
window.openQuizModal = function(title) {
    if (!quizzesData[title]) {
        alert("Quiz not available for this subject yet!");
        return;
    }
    currentQuizTitle = title;
    document.getElementById('quiz-title').innerText = title + " - Skill Quiz";
    const container = document.getElementById('quiz-questions-container');
    container.innerHTML = '';
    
    quizzesData[title].forEach((q, index) => {
        const qDiv = document.createElement('div');
        qDiv.style.marginBottom = "1.5rem";
        qDiv.style.padding = "1rem";
        qDiv.style.background = "var(--light-bg)";
        qDiv.style.borderRadius = "8px";
        
        let optionsHtml = '';
        q.options.forEach((opt, optIndex) => {
            optionsHtml += `
                <label style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.5rem; cursor:pointer;">
                    <input type="radio" name="quiz-q${index}" value="${optIndex}">
                    <span>${opt}</span>
                </label>
            `;
        });
        qDiv.innerHTML = `
            <p style="font-weight: 600; margin-bottom: 0.75rem;">Q${index + 1}: ${q.q}</p>
            ${optionsHtml}
        `;
        container.appendChild(qDiv);
    });
    
    document.getElementById('quiz-result').style.display = 'none';
    document.getElementById('quiz-submit-btn').style.display = 'block';
    document.getElementById('quiz-modal').classList.add('active');
}

window.closeQuizModal = function() {
    document.getElementById('quiz-modal').classList.remove('active');
}

window.submitQuiz = function() {
    let score = 0;
    const questions = quizzesData[currentQuizTitle];
    
    // Check answers
    questions.forEach((q, index) => {
        const selected = document.querySelector(`input[name="quiz-q${index}"]:checked`);
        if (selected && parseInt(selected.value) === q.a) {
            score++;
        }
    });
    
    const resultDiv = document.getElementById('quiz-result');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `🎯 You scored ${score} out of ${questions.length} correct!`;
    resultDiv.style.color = score >= 3 ? "var(--secondary)" : "var(--accent)";
    
    document.getElementById('quiz-submit-btn').style.display = 'none';
    
    if(score >= 3 && !badges.includes(currentQuizTitle)) {
        badges.push(currentQuizTitle);
        const badgeDiv = document.createElement('span');
        badgeDiv.className = 'badge';
        badgeDiv.style.background = 'rgba(16,185,129,0.1)';
        badgeDiv.style.color = 'var(--secondary)';
        badgeDiv.innerText = `🎓 Certified: ${currentQuizTitle}`;
        document.getElementById('earned-badges').appendChild(badgeDiv);
    }
}

window.removeSkill = function(id) {
    if(confirm("Are you sure you want to remove this skill listing?")) {
        skillsData = skillsData.filter(s => s.id !== id);
        renderSkills(document.querySelector('.filter-btn.active').dataset.filter);
    }
}

// Date Formatter Helper
function formatDateTime(dateStr, hour, min, ampm) {
    const dLocal = new Date(`${dateStr}T12:00:00`); 
    return dLocal.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + `, ${hour}:${min} ${ampm}`;
}

window.openBooking = function(id) {
    currentBookingSkill = skillsData.find(s => s.id === id);
    const modal = document.getElementById('booking-modal');
    
    document.getElementById('modal-provider').innerHTML = `
        <div><strong>${currentBookingSkill.title}</strong> <br> <span class="text-sm text-muted">Provider: ${currentBookingSkill.provider}</span></div>
        <div class="text-sm" style="color:var(--accent);"><i class="fa-solid fa-wallet"></i> ${currentBookingSkill.price}</div>
    `;
    document.getElementById('booking-date').value = '';
    document.getElementById('booking-hour').value = '10';
    document.getElementById('booking-minute').value = '00';
    document.getElementById('booking-ampm').value = 'AM';
    modal.classList.add('active');
}
window.closeModal = function() { document.getElementById('booking-modal').classList.remove('active'); }

window.confirmBooking = function() {
    const dateVal = document.getElementById('booking-date').value;
    const hourVal = document.getElementById('booking-hour').value;
    const minVal = document.getElementById('booking-minute').value;
    const ampmVal = document.getElementById('booking-ampm').value;
    if (!dateVal) return alert("Please select a date from the calendar.");
    
    const finalFormattedTime = formatDateTime(dateVal, hourVal, minVal, ampmVal);
    
    // Parse cost dynamically from the skill's price string
    const priceStr = currentBookingSkill.price.toLowerCase();
    let cost = parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
    const isBarter = priceStr.includes('meal') || priceStr.includes('barter');

    // Mathematical Validation
    if (isBarter) {
        if (mealsBalance < cost) {
            return alert(`Insufficient Canteen Meals! You need ${cost} meals but only have ${mealsBalance}.`);
        }
    } else {
        if (walletBalance < cost) {
            return alert(`Insufficient Escrow Credits! You need ${cost} credits but only have ${walletBalance}.`);
        }
    }
    
    const btn = document.querySelector('#booking-modal .btn-primary');
    const originalText = btn.innerText;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Securing Escrow Hold...';
    btn.disabled = true;

    setTimeout(() => {
        // Mathematical Subtraction
        if (isBarter) {
            mealsBalance -= cost;
        } else {
            walletBalance -= cost;
        }

        bookedSessions.push({
            id: Date.now(),
            title: currentBookingSkill.title, provider: currentBookingSkill.provider,
            time: finalFormattedTime, status: "Confirmed Escrow"
        });

        btn.innerHTML = '<i class="fa-solid fa-check"></i> Session Booked!';
        btn.style.background = 'var(--accent)';
        
        setTimeout(() => {
            closeModal();
            btn.innerHTML = originalText; btn.style.background = 'var(--primary)'; btn.disabled = false;
            switchView('wallet');
        }, 1500);
    }, 1500);
}

// Wallet Rendering & Disputes
window.renderWallet = function() {
    document.getElementById('wallet-balance').innerText = walletBalance;
    const mealsEl = document.getElementById('meals-balance');
    if(mealsEl) mealsEl.innerText = mealsBalance + " Meals";
    
    const list = document.getElementById('booked-sessions-list');
    
    if (bookedSessions.length === 0) {
        list.innerHTML = '<p class="text-muted">No upcoming sessions booked yet.</p>';
        return;
    }
    
    list.innerHTML = '';
    bookedSessions.forEach(session => {
        const div = document.createElement('div');
        div.className = 'session-item';
        div.innerHTML = `
            <div class="session-info">
                <h4>${session.title}</h4>
                <p>with ${session.provider}</p>
                <p style="color: var(--primary); margin-top: 4px;"><i class="fa-regular fa-clock"></i> ${session.time}</p>
            </div>
            <div class="session-status" style="display:flex; flex-direction:column; align-items:flex-end; gap:0.5rem;">
                <span style="color: var(--accent); font-size: 0.875rem;"><i class="fa-solid fa-lock"></i> ${session.status}</span>
                <div style="display:flex; gap:0.5rem; margin-top: 0.5rem;">
                    <button class="btn-primary btn-sm" onclick="openQuizModal('${session.title}')"><i class="fa-solid fa-graduation-cap"></i> Take Quiz</button>
                    <button class="btn-outline btn-sm" onclick="openChatModal('${session.provider}')"><i class="fa-solid fa-comment"></i> Chat</button>
                    <button class="btn-outline btn-sm" onclick="openRescheduleModal(${session.id})"><i class="fa-solid fa-calendar-day"></i> Reschedule</button>
                    <button class="btn-danger btn-sm" onclick="openDisputeModal(${session.id})"><i class="fa-solid fa-flag"></i> Dispute</button>
                </div>
            </div>
        `;
        list.appendChild(div);
    });
}

// Dispute Logic
window.openDisputeModal = function(sessionId) {
    currentDisputeSession = sessionId;
    document.getElementById('dispute-modal').classList.add('active');
}
window.closeDisputeModal = function() { document.getElementById('dispute-modal').classList.remove('active'); }
window.submitDispute = function() {
    alert("Dispute submitted. Admin moderation will review the escrow hold.");
    closeDisputeModal();
}

// Reschedule Logic
let currentRescheduleSessionId = null;

window.openRescheduleModal = function(sessionId) {
    currentRescheduleSessionId = sessionId;
    document.getElementById('reschedule-date').value = '';
    document.getElementById('reschedule-hour').value = '10';
    document.getElementById('reschedule-minute').value = '00';
    document.getElementById('reschedule-ampm').value = 'AM';
    document.getElementById('reschedule-modal').classList.add('active');
}

window.closeRescheduleModal = function() {
    document.getElementById('reschedule-modal').classList.remove('active');
}

window.confirmReschedule = function() {
    const dateVal = document.getElementById('reschedule-date').value;
    const hourVal = document.getElementById('reschedule-hour').value;
    const minVal = document.getElementById('reschedule-minute').value;
    const ampmVal = document.getElementById('reschedule-ampm').value;
    if (!dateVal) return alert("Please select a new date from the calendar.");
    
    let isHistory = false;
    let session = bookedSessions.find(s => s.id === currentRescheduleSessionId);
    if (!session) {
        session = historySessions.find(s => s.id === currentRescheduleSessionId);
        isHistory = true;
    }
    
    if(session) {
        session.time = formatDateTime(dateVal, hourVal, minVal, ampmVal);
        alert("Session successfully rescheduled!");
        if (isHistory) {
            session.status = "Rescheduled";
            renderHistory();
        } else {
            renderWallet();
        }
        closeRescheduleModal();
    }
}

window.cancelSession = function() {
    if(confirm("Are you sure you want to cancel this session? The exact credits/meals will be refunded to your wallet.")) {
        const session = bookedSessions.find(s => s.id === currentRescheduleSessionId);
        if(session) {
            // Refund logic
            const skill = skillsData.find(sk => sk.title === session.title);
            if(skill) {
                const priceStr = skill.price.toLowerCase();
                let cost = parseInt(priceStr.replace(/[^0-9]/g, '')) || 0;
                const isBarter = priceStr.includes('meal') || priceStr.includes('barter');
                if (isBarter) {
                    mealsBalance += cost;
                } else {
                    walletBalance += cost;
                }
            }
            
            bookedSessions = bookedSessions.filter(s => s.id !== currentRescheduleSessionId);
            renderWallet();
            closeRescheduleModal();
            alert("Session cancelled and funds have been refunded to your wallet!");
        }
    }
}

// Badges & Quizzes
window.takeQuiz = function() {
    if(confirm("Take the 'Campus Pro' skill assessment quiz to earn a badge?")) {
        badges.push("Campus Pro");
        renderBadges();
        alert("You passed! The 'Campus Pro' badge has been added to your Trust Engine profile.");
    }
}
function renderBadges() {
    const container = document.getElementById('earned-badges');
    container.innerHTML = '';
    badges.forEach(b => {
        container.innerHTML += `<div class="badge-item"><i class="fa-solid fa-check-circle"></i> ${b}</div>`;
    });
}

window.scrollToExplore = function() { document.getElementById('explore').scrollIntoView({ behavior: 'smooth' }); }

// History & Rating Functionality
let historySessions = [
    { id: 101, skillId: 1, title: "Advanced Python Tutoring", provider: "Alex Sharma", time: "Oct 12, 2025, 10:00 AM", status: "Completed", userRated: false },
    { id: 102, skillId: 2, title: "Figma UI/UX Design", provider: "Priya Desai", time: "Nov 05, 2025, 2:30 PM", status: "Completed", userRated: false },
    { id: 103, skillId: 3, title: "Engineering Math (M2) Prep", provider: "Rahul Verma", time: "Dec 01, 2025, 6:00 PM", status: "Completed", userRated: false },
    { id: 104, skillId: 4, title: "Acoustic Guitar Basics", provider: "Kabir Singh", time: "Jan 20, 2026, 4:15 PM", status: "Completed", userRated: false }
];

window.renderHistory = function() {
    const list = document.getElementById('history-list');
    list.innerHTML = '';
    
    historySessions.forEach(session => {
        const div = document.createElement('div');
        div.className = 'session-item';
        div.style.flexDirection = 'column';
        div.style.alignItems = 'flex-start';
        
        let ratingHtml = '';
        if (session.userRated) {
            ratingHtml = `<button class="btn-primary btn-sm" disabled style="background:var(--success); border-color:var(--success); opacity:1;"><i class="fa-solid fa-star"></i> Rated</button>`;
        } else {
            ratingHtml = `
                <div style="display:flex; align-items:center; gap:0.25rem; background:var(--light-bg); padding: 0.25rem 0.5rem; border-radius: 8px;">
                    <span style="font-size: 0.75rem; margin-right: 0.5rem;">Rate:</span>
                    ${[1,2,3,4,5].map(star => `<i class="fa-solid fa-star" style="cursor:pointer; color:#ccc;" onclick="submitRating(${session.id}, ${session.skillId}, ${star})" onmouseover="this.style.color='gold'" onmouseout="this.style.color='#ccc'"></i>`).join('')}
                </div>`;
        }
        
        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; width: 100%; align-items:center;">
                <div class="session-info">
                    <h4>${session.title}</h4>
                    <p>with ${session.provider}</p>
                    <p style="color: var(--text-muted); margin-top: 4px;"><i class="fa-regular fa-clock"></i> ${session.time}</p>
                </div>
                <div class="session-status" style="display:flex; flex-direction:column; align-items:flex-end; gap:0.5rem;">
                    <span style="color: var(--success); font-size: 0.875rem;"><i class="fa-solid fa-check"></i> ${session.status}</span>
                </div>
            </div>
            
            <div style="display:flex; gap:0.5rem; margin-top: 1rem; width: 100%; flex-wrap: wrap; justify-content: space-between; align-items: center;">
                <div style="display:flex; gap: 0.5rem;">
                    <button class="btn-outline btn-sm" onclick="openChatModal('${session.provider}')"><i class="fa-solid fa-comment"></i> Chat</button>
                    <button class="btn-outline btn-sm" onclick="openRescheduleModal(${session.id})"><i class="fa-solid fa-calendar-day"></i> Reschedule</button>
                    <button class="btn-danger btn-sm" onclick="openDisputeModal(${session.id})"><i class="fa-solid fa-flag"></i> Dispute</button>
                </div>
                ${ratingHtml}
            </div>
        `;
        list.appendChild(div);
    });
}

window.submitRating = function(sessionId, skillId, score) {
    const session = historySessions.find(s => s.id === sessionId);
    if(session) session.userRated = true;
    
    const skill = skillsData.find(s => s.id === skillId);
    if(skill) {
        // Full mathematical calculation for new rating average
        const currentTotal = skill.rating * skill.reviews;
        const newTotal = currentTotal + score;
        skill.reviews += 1;
        skill.rating = parseFloat((newTotal / skill.reviews).toFixed(1));
    }
    
    alert(`You successfully rated ${session.provider} with ${score} stars! Rating average recalculated.`);
    renderHistory();
    renderSkills(); // Update the main dashboard with the new math
}

// Initialize
renderSkills();

// Chat Functionality
let currentChatProvider = "";

window.openChatModal = function(provider) {
    currentChatProvider = provider;
    document.getElementById('chat-title').innerText = `Chat with ${provider}`;
    document.getElementById('chat-messages').innerHTML = `
        <div style="align-self: center; font-size: 0.75rem; color: var(--text-muted); margin-bottom: 0.5rem;">Chat started</div>
    `;
    document.getElementById('chat-input').value = "";
    document.getElementById('chat-modal').classList.add('active');
}

window.closeChatModal = function() {
    document.getElementById('chat-modal').classList.remove('active');
}

window.sendChatMessage = function() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    const messagesDiv = document.getElementById('chat-messages');
    
    // Add user message
    messagesDiv.innerHTML += `
        <div style="align-self: flex-end; background: var(--primary); color: white; padding: 0.75rem 1rem; border-radius: 16px 16px 0 16px; max-width: 80%; word-break: break-word; font-size: 0.875rem;">
            ${text}
        </div>
    `;
    input.value = "";
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    
    // Auto-reply simulation
    setTimeout(() => {
        messagesDiv.innerHTML += `
            <div style="align-self: flex-start; background: var(--light-bg); color: var(--text); padding: 0.75rem 1rem; border-radius: 16px 16px 16px 0; border: 1px solid var(--border); max-width: 80%; word-break: break-word; font-size: 0.875rem;">
                Hello!
            </div>
        `;
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 1000);
}
