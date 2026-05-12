function upDate(previewPic){
    console.log(previewPic.alt, previewPic.src);
    document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById("image").innerHTML = previewPic.alt;
    document.getElementById("image").style.color = "#fff";
    document.getElementById("image").style.fontWeight = "bold";
    document.getElementById("image").style.textShadow = "#000 0px 0px 5px, #000 0px 0px 10px, #000 0px 0px 15px, #000 0px 0px 20px, #000 0px 0px 30px, #000 0px 0px 40px, #000 0px 0px 50px, #000 0px 0px 75px";
}

function unDo(){
    document.getElementById("image").style.backgroundImage = "url('')";
    document.getElementById("image").innerHTML = "Hover over an image below to display here.";
    document.getElementById("image").style.color = "#ABA6A6";
    document.getElementById("image").style.fontWeight = "normal";
    document.getElementById("image").style.textShadow = "none";
}

function addFocus(){
    console.log("Event Triggered")
    let imgs = document.querySelectorAll(".preview")
    for (let i = 0; i < imgs.length; i++){
        imgs[i].setAttribute("tabindex", "0")
    }
}