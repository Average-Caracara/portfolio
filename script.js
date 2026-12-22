


console.log("JavaScript file OPENED");

const fullImageDisplay = document.getElementsByClassName('full-image-display')[0];
fullImageDisplay.style.display = 'none';


fullImageDisplay.onclick = function(){
    console.log("quack");
    fullImageDisplay.style.display = 'none';
}

const gallery2 = document.getElementsByClassName('gallery2')[0];
const gallery2Elements = gallery2.getElementsByTagName('li');
for (let i = 0; i < gallery2Elements.length; i++) {
    console.log('element found');
    const hoverBox = gallery2Elements[i].getElementsByClassName('image-content')[0]
    const galleryImg = gallery2Elements[i].getElementsByTagName('img')[0];
    const galleryImgSrc = galleryImg.getAttribute('src');
    hoverBox.onmouseover = function(){
        hoverBox.style.opacity = 1
    }
    hoverBox.onmouseout = function(){
        hoverBox.style.opacity = 0
    }
    hoverBox.onclick = function() {
        fullImageDisplay.style.display = 'flex';
        const img = fullImageDisplay.getElementsByTagName('img')[0];
        img.setAttribute('src', galleryImgSrc)
    }
}

