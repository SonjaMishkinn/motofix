document.querySelectorAll('.hdr-nav a').forEach(function (a) {
            a.addEventListener('click', function () {
                document.getElementById('nav-toggle').checked = false;
            });
        });

const form = document.getElementById('contact-form');
const result = document.getElementById('form-result');

form.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    result.innerHTML = "Отправка...";

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
    .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
            result.innerHTML = "Заявка отправлена! Мы свяжемся с вами.";
            result.style.color = "#4CAF50"; 
            form.reset(); 
        } else {
            console.log(response);
            result.innerHTML = json.message || "Ошибка отправки. Попробуйте позже.";
            result.style.color = "#f44336"; 
        }
    })
    .catch(error => {
        console.log(error);
        result.innerHTML = "Что-то пошло не так. Проверьте соединение.";
        result.style.color = "#f44336";
    })
    .then(function() {
        setTimeout(() => {
            result.innerHTML = "";
        }, 5000);
    });
});