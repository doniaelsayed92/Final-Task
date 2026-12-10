// التفاعل في صفحة البحث
const welcomeButton = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const themeButton = document.getElementById("themeBtn");

welcomeButton.addEventListener("click", function () {
    welcomeMessage.textContent = "أهلاً بك في صفحة البحث! نتمنى لك قراءة ممتعة ومفيدة.";
});

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "العودة إلى المظهر الفاتح";
    } else {
        themeButton.textContent = "تغيير المظهر";
    }
});
