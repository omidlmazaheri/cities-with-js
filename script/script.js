let img = document.getElementById("myImage");
function turnon() {
    img.src = 'https://www.w3schools.com/js/pic_bulbon.gif';
    img.style.width = '300px';
    img.style.backgroundColor = 'black';
}
function turnoff() {
    img.src = 'https://www.w3schools.com/js/pic_bulboff.gif';
    img.style.width = '500px';
    img.style.backgroundColor = 'red';

}
