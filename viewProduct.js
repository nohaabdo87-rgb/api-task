// selectors
const productContainer= document.querySelector("main")


// vars
const productId= localStorage.getItem("productId");

function displayProduct(data){

    productContainer.innerHTML= `
    <div class="col-12 md:col-6 lg:col-4">
        <div class="product bg-info bg-20 rounded overflow-hidden">
            <img class="w-100" src="${data.images[0]}" alt="${data.title}"/>
            <div class="content d-flex flex-column gap-5 p-5">
                <h3 class="mb-0">${data.title}</h3>
                <p class="mb-0">${data.description}</p>
                <span>$${data.price}</span>
                <button onclick="addToCart(${data.id})" class="btn-solid">
                    Buy now
                </button>
            </div>
        </div>
    </div>
    `

}


// functions
function singleProduct(){
if (productId){
fetch(`https://dummyjson.com/products/${productId}`)
    .then((response)=> response.json())
    .then((data) => displayProduct(data));

}
 
}

singleProduct()