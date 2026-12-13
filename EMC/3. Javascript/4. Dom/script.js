//1
let para = document.getElementById('para')
console.log(para);

//1
// para.innerText = 'Hello, Welcome Ramya S';

para.innerHTML = "<b>Hello, Welcome Ramya S</b>";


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
const button = document.createElement('button')
button.textContent = 'Click Me'
console.log(button)

document.body.appendChild(button)


//7
const newLi = document.createElement('li')
newLi.textContent = 'Profile'
newLi.style.display = 'inline'
document.querySelector('ul').appendChild(newLi)