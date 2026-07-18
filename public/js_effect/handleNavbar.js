const links = document.querySelectorAll("#navbarNav ul li a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.classList.add("active");
        console.log(link.classList);
    }
});
