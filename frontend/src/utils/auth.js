const USERS_KEY = "stockiq_users";
const SESSION_KEY = "stockiq_session";
export const demoUsers = [
    {
        name: "Hotel Manager",
        email: "manager@kitcheniq.com",
        password: "PASSWORD123",
        role: "Hotel Manager",
        branch: "All Branches"
    },
    {
        name: "Storekeeper",
        email: "storekeeper@kitcheniq.com",
        password: "PASSWORD123",
        role: "Storekeeper",
        branch: "Main Branch"
    },
    {
        name: "Executive Chef",
        email: "chef@kitcheniq.com",
        password: "PASSWORD123",
        role: "Executive Chef",
        branch: "Main Branch"
    },
    {
        name: "Kitchen Staff",
        email: "kitchen@kitcheniq.com",
        password: "PASSWORD123",
        role: "Kitchen Staff",
        branch: "Main Branch"
    },
    {
        name: "Purchase Manager",
        email: "purchase@kitcheniq.com",
        password: "PASSWORD123",
        role: "Purchase Manager",
        branch: "All Branches"
    }
];

export function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

export function saveUser(user) {
    const users = getUsers();
    const exists = users.find(
        (item)=>item.email.toLowerCase()===user.email.toLowerCase()
    );

    if(exists){
        return false;
    }
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return true;
}

export function authenticateUser(email, password) {
    const users = [...demoUsers, ...getUsers()];
    return users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );
}

export function saveSession(user) {
    const sessionUser = {
        name: user.name,
        email: user.email,
        role: user.role,
        branch: user.branch
    };

    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify(sessionUser)
    );
}

export function getSession() {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
}

export function logout() {
    localStorage.removeItem(SESSION_KEY);
}
