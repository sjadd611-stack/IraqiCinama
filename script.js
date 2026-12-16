(function () {
    var contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            
            event.preventDefault();

            var nameInput = document.getElementById("fullName").value;
            var emailInput = document.getElementById("email").value;
            var messageInput = document.getElementById("message").value;
            var statusElement = document.getElementById("formStatus");

        
            if (nameInput.trim().length < 3) {
                statusElement.style.color = "#f87171";
                statusElement.textContent = "يرجى إدخال اسم لا يقل عن 3 أحرف.";
                return;
            }

            if (emailInput.indexOf("@") === -1 || messageInput.trim() === "") {
                statusElement.style.color = "#f87171";
                statusElement.textContent = "يرجى التأكد من صحة البريد الإلكتروني وكتابة الرسالة.";
                return;
            }

            statusElement.style.color = "#4ade80";
            statusElement.textContent = "شكراً لك يا " + nameInput + "، تم استلام رسالتك بنجاح!";

            
            contactForm.reset();
        });
    }
}());