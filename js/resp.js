burger = document.querySelector('.hamburger')
navbar = document.querySelector('.nav-bar')
navList = document.querySelector('.nav-list')
rightNav = document.querySelector('.rightNav')



burger.addEventListener('click', ()=>{
rightNav.classList.toggle('v-class-resp');
navList.classList.toggle('v-class-resp');
navbar.classList.toggle('h-nav-resp');

})

function searchFestival() {

    let festival = document.getElementById("search").value.toLowerCase().trim();

    if (festival === "holi") {
        window.location.href = "Holi.html";
    }

    else if (festival === "diwali") {
        window.location.href = "Diwali.html";
    }

    else if (festival === "ramadan") {
        window.location.href = "Ramadan.html";
    }

    else if (festival === "christmas" || festival === "merry christmas") {
        window.location.href = "Marry christmis.html";
    }

    else {
    window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(festival + " festival");
}
}

