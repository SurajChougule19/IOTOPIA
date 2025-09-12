console.log("JavaScript for login page is running.");

document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('loginForm');
    const socialLoginButtons = document.querySelectorAll('.social-btn');

    // Handle the standard login form submission
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const userId = document.getElementById('userId').value.trim();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        if (userId === '' || username === '' || password === '') {
            alert('Please fill in all fields.');
            return;
        }

        console.log('Simulating login...');
        alert('Login successful!');
        window.location.href = 'dashboard.html';
    });

    // Handle social login clicks
    socialLoginButtons.forEach(button => {
        button.addEventListener('click', function (event) {
            const provider = this.classList.contains('google') ? 'Google' :
                             this.classList.contains('microsoft') ? 'Microsoft' :
                             'LinkedIn';
            
            alert(`Redirecting to ${provider} for authentication...`);
        });
    });
});