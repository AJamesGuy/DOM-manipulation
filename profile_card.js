const updateCard = document.getElementById("update-card");
const profileName = document.getElementById("profile-name");
const profileTitle = document.getElementById("profile-title");
const profileBio = document.getElementById("profile-bio");
const nameInput = document.getElementById('name-input');
const titleInput = document.getElementById('title-input');
const bioInput = document.getElementById('bio-input');
const counterDiv = document.getElementById("counter-div");
const container = document.getElementsByClassName('container')[0];
let counter = 0;

updateCard.addEventListener('click', (event => {
    profileName.innerText = nameInput.value || "Your Name";
    profileTitle.innerText = titleInput.value || "Your Title";
    profileBio.innerText = bioInput.value || "Your bio goes here...";
    if (nameInput.value == '' && titleInput.value == '' && bioInput.value == ''){

    } else{
        counter += 1;
        counterDiv.innerHTML = `<p>Update Count: ${counter}</p>`; 
    }
    nameInput.value = '';
    titleInput.value = '';
    bioInput.value = '';
}
));

const toggleThemeBtn = document.getElementById("toggle-theme");
const themeLink = document.querySelector('#theme-link');

toggleThemeBtn.addEventListener('click', (event) => {
    if (themeLink.href.endsWith('light_mode.css')){
        themeLink.href = 'dark_mode.css';
    } else {
        themeLink.href = 'light_mode.css';
    }
});