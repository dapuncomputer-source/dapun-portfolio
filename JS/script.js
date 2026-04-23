// search btn
const searchBtn = document.getElementById('searchBtn');
const inputSearch = document.getElementById('inputsearch');

searchBtn.onclick = function(e) {
    e.stopPropagation();

    inputSearch.classList.toggle('active');

    e.preventDefault();
}

inputSearch.onclick = (e) => {
    e.stopPropagation();
};


// Hamburger Menu
const menu = document.querySelector('.hamburger');
const containerMain = document.querySelector('.container-main');
const bar1 = document.querySelector('.bar1');
const bar2 = document.querySelector('.bar2');
const bar3 = document.querySelector('.bar3');

containerMain.addEventListener('click', (e) => {
    // Berhenti di sini! Jangan beri tahu window kalau ada klik.
    e.stopPropagation(); 
});

menu.onclick = function(e) {
    e.stopPropagation();

    bar1.classList.toggle('active');
    bar2.classList.toggle('active');
    bar3.classList.toggle('active');
    containerMain.classList.toggle('active');

    e.preventDefault();
}

containerMain.onclick = (e) => {
    e.stopPropagation();
};

window.onclick = (e) => {
    containerMain.classList.remove('active');
    bar1.classList.remove('active');
    bar2.classList.remove('active');
    bar3.classList.remove('active');
    inputSearch.classList.remove('active');
}



// Photo Profile
// const photo = document.getElementById('myphoto');
// const querymedia = window.matchMedia('(max-width: 768px)');

// function handleImageChange(e) {
//     if (e.matches) {
//         photo.src = 'IMG/foto/dap2';
//     }else{
//         photo.src = 'IMG/foto/dap';
//     }
// }

// querymedia.addEventListener('change', handleImageChange);

// handleImageChange(querymedia);