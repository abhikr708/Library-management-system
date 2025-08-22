
document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('.change-password').classList.remove('active');
    // Show and hide tabs
    const tabs = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('main section');

    // console.log(tabs);
    // console.log(sections);
    tabs.forEach(tab => {
        tab.addEventListener('click', function (event) {
            event.preventDefault();
            // console.log(event.target.innerHTML);
            // Remove 'active' class from all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });

            // Add 'active' class to the clicked tab's corresponding section
            const targetSection = document.querySelector(`#${tab.id.replace('-tab', '-section')}`);
            targetSection.classList.add('active');
        });
    });
    

    fetchIssuedBooks();

    function fetchIssuedBooks() {
        fetch('issuedBooks.json')
            .then(response => response.json())
            .then(data => {
                const issuedBooksBody = document.getElementById('issued-books-body');
                issuedBooksBody.innerHTML = ''; // Clear existing rows

                data.forEach(book => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${book.isbn}</td>
                        <td>${book.bookName}</td>
                        <td>${book.author}</td>
                        <td>${book.issuedDate}</td>
                        <td>${book.dateOfReturn}</td>
                        <td>${book.returned}</td>
                    `;
                    issuedBooksBody.appendChild(row);
                });
            })
            .catch(error => console.error('Error fetching issued book data:', error));
    }
  
    fetchBooks();
    // Function to fetch the all books data
    function fetchBooks() {
        fetch('books.json')
            .then(response => response.json())
            .then(data => {
                const booksTableBody = document.getElementById('books-table-body');
                booksTableBody.innerHTML = ''; // Clear existing rows

                data.forEach(book => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${book.title}</td>
                        <td>${book.author}</td>
                        <td>${book.category}</td>
                        <td>${book.isbn}</td>
                    `;
                    booksTableBody.appendChild(row);
                });
            })
            .catch(error => console.error('Error fetching books data:', error));
    }

        // fetch the book list
    const fetchBookList = async ()=>{
        try{
            // const result = await fetch('http://localhost/PHP-API/api/books/read.php');
            const result = await fetch('http://localhost/Library-Management-System/PHP-API/api/books/read.php');
            const output = await result.json();
            console.log(output?.result);
            // console.log(data)
            

        }
        catch(err){
            console.error(err);
        }
    }
    fetchBookList();

    // change passowrd button functionality
    document.querySelector("#change-password-btn").addEventListener('click', (event)=>{
        document.querySelector('.change-password').classList.add('active');
    })
    
    
    // logout
    document.getElementById('logout-btn').addEventListener('click', function () {
        window.location.href = 'homepage.html';
    });
});

