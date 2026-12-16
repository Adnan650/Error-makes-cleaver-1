//1
let para = document.getElementById('para')
console.log(para)

//1
// para.innerText = 'Hello, Welcome Ramya S';

para.innerHTML = "<b>Hello, Welcome Ramya S</b>"


//2
const paras = document.getElementsByClassName('note');
console.log(paras);

// paras[0].style.color = 'red';
// paras[1].style.color = 'red';

console.log(paras.length);
for (let i = 0; i < paras.length; i++) {
    paras[i].style.color = 'red';
}


//3
// const li = document.getElementsByTagName('li');
// console.log(li);

// for (let i = 0; i < li.length; i++) {
//     li[i].style.display = 'inline';
// }


//4
const list = document.querySelector('li');
console.log(list);

//5
const list1 = document.querySelectorAll('li');
console.log(list1);
list1.forEach(function(li, index) {
    li.style.display = 'inline'; 
});

//6
// const button = document.createElement('button')
// button.textContent = 'Click Me'
// console.log(button)

// document.body.appendChild(button)
// document.body.removeChild(button)   //10



//7
const newLi = document.createElement('li')
newLi.textContent = 'Profile'
newLi.style.display = 'inline'
document.querySelector('ul').appendChild(newLi)


//8
const button = document.createElement('button')    //see both VScode n notes here after

button.textContent = 'Click Me'
button.setAttribute('id', 'btn')
button.setAttribute('class', 'btn')
button.setAttribute('class', 'btn1')  //overwriting
button.classList.add('btn2')
button.classList.add('btn3')
// button.classList.remove('btn3')  //remove
// button.classList.toggle('btn3') 
document.body.appendChild(button)

console.log(button)  


function submit() {
    alert('Form submitted successfully')
}

//Click addEventListener
// document.addEventListener('click',function(){
//     alert('Submitted successfully')
// })


//submit EventListener
document.getElementById('registerForm').addEventListener('submit',function(event){
    event.preventDefault()
    document.getElementById('formResult').textContent='Registration successfully'
})


//Mouseover EventListener
document.getElementById('email').addEventListener('mouseover',function(){
    email.setAttribute('title','email')    
})


//Mouseover EventListener (color change)
document.getElementById('register').addEventListener('mouseover',function(){
    document.getElementById('register').style.color ='blue'    
})

document.getElementById('register').addEventListener('mouseout',function(){
    document.getElementById('register').style.color =''    
})


//keyup keydown EventListener
// document.getElementById('email').addEventListener('keyup',function(event){
//     console.log(event.target.value)
// })

// document.getElementById('email').addEventListener('keydown',function(event){
//     console.log(event.target.value)
// })


// change EventListener
// document.getElementById('email').addEventListener('change',function(event){
//     console.log(event.target.value)
// })


//Named function EventListener
function handleChange(event){
    console.log(event.target.value)
}
document.getElementById('email').addEventListener('change',handleChange)
email.removeEventListener('change',handleChange)  //removes
