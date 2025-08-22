
document.addEventListener('DOMContentLoaded', function () {
    const tabs = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section');

    tabs.forEach(tab => {
        tab.addEventListener('click', function (event) {
            event.preventDefault();

            // Remove 'active' class from all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });

            // Add 'active' class to the clicked tab
            const targetSection = document.querySelector(`#${tab.id.replace('-tab', '-section')}`);
            targetSection.classList.add('active');
        });
    });

    document.getElementById('logout-btn').addEventListener('click', function () {
        window.location.href = 'homepage.html';
    });

    // Add book functionality
    document.getElementById('add-book-form').addEventListener('submit', function (event) {
        event.preventDefault();

        const bookName = document.getElementById('book-name').value;
        const isbn = document.getElementById('isbn').value;
        const category = document.getElementById('category').value;
        const author = document.getElementById('author').value;
        const price = document.getElementById('price').value;

        console.log('Book Name:', bookName);
        console.log('ISBN:', isbn);
        console.log('Category:', category);
        console.log('Author:', author);
        console.log('Price:', price);

        alert("Book added successfully");
        // Clear the form fields
        document.getElementById('add-book-form').reset();
    });

    // Issue book functionality
    document.getElementById('issue-book-form').addEventListener('submit', (event) => {
        event.preventDefault();

        const studentId = document.getElementById('student-id').value;
        const isbnNum = document.getElementById('isbn').value;

        console.log("Student ID: ", studentId);
        console.log("ISBN: ", isbnNum); // there is something wrong here, ISBN is not getting printed


        alert("Book issued successfully");
        document.getElementById('issue-book-form').reset();
    });


    // Function to fetch and display user data
    function fetchUserData() {
        fetch('users.json')
            .then(response => response.json())
            .then(data => {
                const userTableBody = document.getElementById('user-table-body');
                userTableBody.innerHTML = ''; // Clear existing rows

                data.forEach(user => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                            <td>${user.userId}</td>
                            <td>${user.userName}</td>
                            <td>${user.booksIssued}</td>
                            <td>${user.dateIssued}</td>
                            <td>${user.dateToReturn}</td>
                            <td>${user.returned}</td>
                         `;
                    userTableBody.appendChild(row);
                });
            })
            .catch(error => console.error('Error fetching user data:', error));
    }
    fetchUserData();
});
