// START REGISTER
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener('submit', function(e){
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
            alert("Password must be at least 8 characters, include one uppercase letter and one number.");
            return;
        }


        let users = JSON.parse(localStorage.getItem('users')) || [];

        const userExits = users.some(user => user.email === email);
        if (userExits) {
            alert ('Email already registered');
            return;
        }

        users.push({name, email, password});
        localStorage.setItem('users', JSON.stringify(users));
        alert('Registeration Successfull');
        window.location.href= 'index.html';
    });
}
// END REGISTER

// START LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener('submit', function(e){
        e.preventDefault();

        const email = document.getElementById('email').value.trim().toLowerCase();
        const password = document.getElementById('password').value;

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            alert('Invalid email or password');
            return;
        }

        localStorage.setItem('loggedInUser', JSON.stringify(user));

        alert(`Welcome ${user.name}`);
        window.location.href = 'profile.html';
    });
}
// END LOGIN

// START PROFILE
if(window.location.pathname.includes('profile.html')) {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));

    if(!user) {
        window.location.href = 'index.html';
    } else {
        document.getElementById('username').textContent = user.name;
        document.getElementById('useremail').textContent = user.email;
    }
}

function logout () {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'index.html';
}
// END PROFILE