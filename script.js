document.addEventListener('DOMContentLoaded', function() {
    showPage('about'); // Tampilkan halaman beranda saat pertama kali dimuat
});

function showPage(pageId) {
    var pages = document.querySelectorAll('section.page');
    pages.forEach(function(page) {
        page.classList.remove('active');
    });

    var activePage = document.getElementById(pageId);
    activePage.classList.add('active');
}


function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    alert(`Login dengan username: ${username} dan password: ${password}`);
    return false; // Mencegah form submit untuk demonstrasi
}

function register() {
    const newUsername = document.getElementById('new-username').value;
    const newPassword = document.getElementById('new-password').value;
    alert(`Registrasi dengan username: ${newUsername} dan password: ${newPassword}`);
    return false; // Mencegah form submit untuk demonstrasi
}