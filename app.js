let start = document.querySelector("#start")
let stop = document.querySelector("#start")
let reset = document.querySelector("#reset")
let m_s = document.querySelector("#m-s")
let ms = document.querySelector("#ms")
reset.addEventListener("click", function() {
     ms.innerText = ".00"
     m_s.innerText = "00:00"
})