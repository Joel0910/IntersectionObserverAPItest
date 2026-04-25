const boxes = document.querySelectorAll('.boxes');
const observer = new IntersectionObserver((grab) => {
    grab.forEach((quit) => {
        if(quit.isIntersecting) {
            quit.target.classList.add('u');
        }
    });
});
boxes.forEach(seach => {
    observer.observe(seach);
});