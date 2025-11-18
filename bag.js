// let bagArray=[]
// localStorage.setItem('bag',JSON.stringify(bagArray))
let bag=JSON.parse(localStorage.getItem('bag'))
console.log(bag)

let list = document.querySelector('#productList')

function calcBag() {
    let total = JSON.parse(localStorage.getItem('bag'))
    .reduce((total, current) => total + current.totalOfProduct, 0)
    document.querySelector('#priceOfBag').innerText = total
    return total
}


function printList(item){
  let li=document.createElement('li')
  li.innerHTML=`<p>${item.product_name}<p>
  <p>${item.product_description}<p>
  <p>${item.product_price}<p>
  <p>${item.store_address}<p>
  <p>${item.store_name}<p>
  <p id='countTag'>count: ${item.count}<p>
    <p id="totalSumTag">total sum: ${item.totalOfProduct}</p>
    <button id="deleteProduct">DELETE</button>
    <button id="plusCount">+</button>
    <button id="minusCount">-</button>
`

  li.querySelector('#deleteProduct').addEventListener('click',function(){
    let bag=JSON.parse(localStorage.getItem('bag'))
    let productIndex=bag.findIndex((el)=> el.id===item.id)
    bag.splice(productIndex,1)
    li.remove()
    localStorage.setItem('bag',JSON.stringify(bag))
    calcBag()
  })
  li.querySelector("#plusCount").addEventListener('click', function () {
    let bag = JSON.parse(localStorage.getItem('bag'));
    let productIndex = bag.findIndex((el) => el.id === item.id);
    bag[productIndex].count++;
    bag[productIndex].totalOfProduct =
    bag[productIndex].product_price * bag[productIndex].count;
    li.querySelector('#countTag').innerHTML = `count: ${bag[productIndex].count}`;
    li.querySelector('#totalSumTag').innerHTML = `total sum: ${bag[productIndex].totalOfProduct}`;
    localStorage.setItem('bag', JSON.stringify(bag));
    calcBag();
});

  li.querySelector('#minusCount').addEventListener('click',function(){
    let bag=JSON.parse(localStorage.getItem('bag'))
    let productIndex=bag.findIndex((el)=>el.id===item.id)
    bag[productIndex].count=bag[productIndex].count-1
    bag[productIndex].totalOfProduct=bag[productIndex].product_price*bag[productIndex].count
    li.querySelector('#totalSumTag').innerHTML=`total sum: ${bag[productIndex].totalOfProduct}`
    li.querySelector('#countTag').innerHTML=`count: ${bag[productIndex].count}`
    if(bag[productIndex].count<1){
        bag.splice(productIndex,1)
        li.remove()
    }
    localStorage.setItem('bag',JSON.stringify(bag))
    calcBag()
  })
  list.appendChild(li)
}
bag.forEach(element => {
  printList(element)
});

document.querySelector('#orderButton').addEventListener('click', ()=>{  
    window.location.href = './order.html'
})

  