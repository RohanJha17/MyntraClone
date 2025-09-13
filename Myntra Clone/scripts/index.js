// let item = {
//     item_img:  'images/1.jpg',
//     rating: {
//         stars: 4.5,
//         noOfReveiws: 1400,
//     },
//     company_name: 'Cartlon London',
//     item_name: 'Rhodium-Plated CZ Floral Studs',
//     price: {
//         curr_price: 606,
//         actual_price: 1045,
//         discount_percentage: 42,
//     },
// };


let bagItems;
onload();

function onload(){
    let bagItemsStr = localStorage.getItem('bagItems');
    bagItems = bagItemsStr ? JSON.parse(bagItemsStr) : [];
    displayItemsOnHomePage();
    displayBagIcon();
}

function displayItemsOnHomePage(){
    let itemsContainerElement = document.querySelector('.items-container');
    if(!itemsContainerElement){
        return;
    }

    let innerHTML = '';
    items.forEach(item => {
        innerHTML += `
                <div class="item-container">
                    <img class="item-img" src="${item.image}" alt="Ring Image">
                    <div class="rating">${item.rating.stars}⭐ | ${item.rating.count}</div>
                    <div class="company-name">${item.company}</div>
                    <div class="item-name">${item.item_name}</div>
                    <div class="price">
                        <span class="current-price">Rs ${item.current_price}</span>
                        <span class="actual-price">Rs ${item.original_price}</span>
                        <span class="discount">(${item.discount_percentage}% OFF)</span>
                    </div>
                    <button class="item-bag-btn" onclick="addToBag(${item.id})">Add to Bag</button>
                </div>`;
    })

    itemsContainerElement.innerHTML = innerHTML;
}

function addToBag(itemID){
    bagItems.push(itemID);
    localStorage.setItem('bagItems', JSON.stringify(bagItems));
    displayBagIcon();
}

function displayBagIcon() {
    let bagItemCountElement = document.querySelector('.bag-item-count');
    if(bagItems.length > 0){
        bagItemCountElement.style.visibility = 'visible';
        bagItemCountElement.innerText = bagItems.length;
    }else{
        bagItemCountElement.style.visibility = 'hidden';
    }
}

