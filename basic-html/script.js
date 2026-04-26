let p = document.getElementById('welcome-message');
p.addEventListener('click', function() {
    p.style.color = 'red';
    p.style.fontSize = '30px';
    p.innerHTML = 'You clicked the welcome message!';
});