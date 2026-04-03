// Native fetch is available in Node 18+

async function createAdmin() {
    try {
        const response = await fetch('http://localhost:5000/api/admin/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'admin',
                password: 'password123'
            })
        });
        const data = await response.json();
        console.log("Admin Creation Response:", data);
    } catch (e) {
        console.error(e);
    }
}

createAdmin();
