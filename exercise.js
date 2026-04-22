// Exercise 1
function changeText() {
    document.getElementById("text").innerHTML = "Hello kiswa"
}

// Exercise 2

function showme() {
    let textshow = document.getElementById("input").value

    if (textshow === "") {
        alert("Please Enter a value")

    } else {
        document.getElementById("result").innerHTML = textshow
    }
}



// Exercise 3

function changeImage() {
    let image = document.getElementById("img1")
    image.src = './handi.jpg'


}



// Exercise 4 

function changeLink() {
    window.open("https://google.com", "_blank")
}



// Exercise 5

let changeImg = document.getElementById("before")


changeImg.addEventListener("mouseover", function() {
    changeImg.src = './handi.jpg'
})

changeImg.addEventListener("mouseout", function() {
    changeImg.src = './burger.jpg'
})



// Exercise 6


function changeColor() {

    document.getElementById("button").style.backgroundColor = 'red'
    document.getElementById("button").style.color = 'white'
}