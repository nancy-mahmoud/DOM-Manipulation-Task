//main body elements
let header = document.createElement('h1');
header.innerHTML = 'DOM Manipulation Task';
header.style.textAlign = 'center';
let boxContainer = document.createElement('div');
let list = document.createElement('ul');
let item1 = document.createElement('li');
addlistItemClass(item1)
item1.innerHTML = 'Item 1';
let item2 = document.createElement('li');
addlistItemClass(item2);
item2.innerHTML = 'Item 2';
list.append(item1, item2);

document.body.append(header, boxContainer, list);

let box1 = document.createElement('div');
addBoxClass(box1);
let p1 = document.createElement('p');
addParagraphClass(p1);
p1.innerHTML = 'Updated Box 1';
box1.appendChild(p1);

let box2 = document.createElement('div');
addBoxClass(box2);
let p2 = document.createElement('p');
addParagraphClass(p2);
p2.innerHTML = 'Updated Box 2';
box2.appendChild(p2);

let box3 = document.createElement('div');
addBoxClass(box3);
let p3 = document.createElement('p');
addParagraphClass(p3);
p3.innerHTML = 'Updated Box 3';
box3.appendChild(p3);

boxContainer.append(box1, box2, box3);


//styling
let boxes = document.querySelectorAll('.box');
boxes.forEach(box => {
    box.style.background = '#81A4CD';
    box.style.border = 'solid 5px #1a4d8fff';
    box.style.padding = '1.5rem';
    box.style.margin = '1.5rem 1rem';
    box.style.borderRadius = '1rem';
    box.style.cursor = 'pointer';
    box.addEventListener('mouseover', function(){
        box.style.background = '#87b37fff';
    });
    box.addEventListener('mouseout', function(){
        box.style.background = '#81A4CD';
    })
})

let boxParagraph = document.querySelectorAll('.box-paragraph');
boxParagraph.forEach(paragraph => {
    paragraph.style.fontSize = '1.5rem';
    paragraph.style.fontWeight = 'bold';
})

list.style.margin = '2em'

let listItems = document.querySelectorAll('.listItem');
listItems.forEach(item => {
    item.style.fontSize = '1.25rem';
    item.style.fontWeight = 'bold';
})

//Functions that adds a classes to some elements
function addBoxClass(element){
    element.setAttribute('class','box');
}

function addParagraphClass(element){
    element.setAttribute('class','box-paragraph');
}

function addlistItemClass(element){
    element.setAttribute('class','listItem');
}