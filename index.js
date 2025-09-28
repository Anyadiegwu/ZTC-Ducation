function showNot(item){
    const bell = item.parentNode
    const checkPH = bell.querySelector(".hideNav")
    checkPH.classList.toggle("showNav")
}
function toggleMode(id){
    const body = document.body;
    body.classList.toggle("light-mode");
    const checkLight = body.querySelector("#lightSvg")
    const checkDark = body.querySelector("#darkSvg")
    const checkLogoN = body.querySelector(".logoN")
    const checkLogo = body.querySelector(".logo")
    if (id == 1) {
        checkLight.classList.add("hideSvg")
        checkLight.classList.remove("showSvg")
        checkDark.classList.add("showSvg")
        checkDark.classList.remove("hideSvg")
        checkLogo.src = "logo.svg"
        checkLogoN.src = "logo.svg"
    } else if (id == 2) {
        checkDark.classList.add("hideSvg")
        checkDark.classList.remove("showSvg")
        checkLight.classList.add("showSvg")
        checkLight.classList.remove("hideSvg")
        checkLogo.src = "logoDark.svg"
        checkLogoN.src = "logoDark.svg"
    }
    
}