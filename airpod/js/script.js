/*products*/
function showPopup(productName) {
    const modal = document.getElementById("popup-modal");
    const message = document.getElementById("popup-message");
    
    message.textContent = `You clicked "Buy Now" for ${productName}!`;
    modal.style.display = "flex"; // Use flex to center the modal content

    // Close the popup if the user clicks outside of the modal content
    window.onclick = function(event) {
        if (event.target == modal) {
            closePopup();
        }
    }
}

// Function to close the popup
function closePopup() {
    const modal = document.getElementById("popup-modal");
    modal.style.display = "none";
    window.onclick = null; // Remove the global click listener
}
/*personal*/
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('profile-form');
    const updateButton = document.getElementById('update-btn');

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevents the form from reloading the page

        // In a real-world application, you would collect form data and send it to a server
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            gender: document.getElementById('gender').value
        };

        console.log('Form Submitted!', formData);
        alert('Changes updated successfully!');
    });
});

/*password.html*/
document.addEventListener('DOMContentLoaded', () => {
    const passwordForm = document.getElementById('password-form');
    const passwordList = document.getElementById('password-list');

    let passwords = JSON.parse(localStorage.getItem('passwords')) || [];

    function savePasswords() {
        localStorage.setItem('passwords', JSON.stringify(passwords));
    }

    function renderPasswords() {
        passwordList.innerHTML = '';
        passwords.forEach((item, index) => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <div>
                    <strong>Website:</strong> <span>${item.website}</span><br>
                    <strong>Username:</strong> <span>${item.username}</span><br>
                    <strong>Password:</strong> <span>${item.password}</span>
                </div>
                <button data-index="${index}">Delete</button>
            `;
            passwordList.appendChild(listItem);
        });
    }

    passwordForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const website = document.getElementById('website').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        passwords.push({ website, username, password });
        savePasswords();
        renderPasswords();

        passwordForm.reset();
    });

    passwordList.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            const index = e.target.dataset.index;
            passwords.splice(index, 1);
            savePasswords();
            renderPasswords();
        }
    });

    renderPasswords();
});