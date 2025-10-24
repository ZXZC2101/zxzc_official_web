document.addEventListener('DOMContentLoaded', function () {
    // Typing animation
    const textElement = document.getElementById('typing-text');
    if (textElement) {
        const textToType = "知行智创+";
        let index = 0;
        let isDeleting = false;

        function type() {
            const currentText = textToType.substring(0, index);
            textElement.textContent = currentText;

            if (isDeleting) {
                index--;
            } else {
                index++;
            }

            if (index > textToType.length) {
                isDeleting = true;
                setTimeout(type, 2000); // Wait before deleting
            } else if (index === 0 && isDeleting) {
                isDeleting = false;
                setTimeout(type, 500); // Wait before re-typing
            } else {
                setTimeout(type, isDeleting ? 100 : 200);
            }
        }

        type();
    }

    // Swiper initialization
    var mySwiper = new Swiper('.certificate-swiper', {
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
    });
});