function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function clearCurrentUser() {
    localStorage.removeItem('currentUser');
}

function findUserByEmail(email) {
    const normalizedEmail = email.trim().toLowerCase();
    return getUsers().find(user => user.email === normalizedEmail);
}

function registerUser(name, email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getUsers();

    if (!name || !normalizedEmail || !password) {
        return { error: 'Please fill in all registration fields.' };
    }

    if (findUserByEmail(normalizedEmail)) {
        return { error: 'This email is already registered.' };
    }

    const newUser = {
        name: name.trim(),
        email: normalizedEmail,
        password: password
    };

    users.push(newUser);
    saveUsers(users);
    setCurrentUser({ name: newUser.name, email: newUser.email });
    return { user: newUser };
}

function loginUser(email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = findUserByEmail(normalizedEmail);

    if (!user) {
        return { error: 'No account found with that email.' };
    }

    if (user.password !== password) {
        return { error: 'Incorrect password. Please try again.' };
    }

    setCurrentUser({ name: user.name, email: user.email });
    return { user };
}

function protectPage(redirectTo = 'Login.html') {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = redirectTo;
    }
}
