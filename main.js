const ul = document.querySelector('#gallery');
console.log(ul)

ul.className = 'gallery';


for (let i = 1; i <= 20; i++) {

  let randomNumber = Math.floor(Math.random() * 200 + 1);
  const li = document.createElement('li');
  const div = document.createElement('div');
  const img = document.createElement('img');
  img.src = `https://picsum.photos/id/${randomNumber}/300`;

  //overlay
  let overlayDiv = document.createElement('div');
  overlayDiv.classList.add('overlay');
  let span = document.createElement('span');
  span.textContent = `id #${randomNumber}`
  span.classList.add('spanEl')
  
  overlayDiv.appendChild(span);


  li.classList.add('item')
  div.classList.add('item-div');
  img.classList.add('li-img');

  div.appendChild(overlayDiv);
  div.appendChild(img);
  li.appendChild(div);
  ul.appendChild(li);
}
