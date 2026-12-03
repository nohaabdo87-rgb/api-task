
const productsRow= document.querySelector("main .row")

function displayProduct(data){

 const products= data.products
        
        products.forEach((p) => {
productsRow.innerHTML += `
<div class="col-12 md:col-6 lg:col-4">
        <div class="product bg-info bg-20 rounded overflow-hidden">
            <img class="w-100" src="${p.images[0]}" alt="${p.title}"/>
            <div class="content d-flex flex-column gap-5 p-5">
                <h3 class="mb-0">${p.title}</h3>
                <p class="mb-0">${p.description}</p>
                <span>$${p.price}</span>
                <a href="./viewProduct.html" class="d-block">
                <button onclick="getProductId(${p.id})" class="btn-solid">
                    view product 
                </button>
                </a>
            </div>
        </div>
    </div>
`;
            
})
}

  function getProduct() {
    fetch("https://dummyjson.com/products")
    .then((response)=> response.json())
    .then((data) => {
        displayProduct(data)

        ;
    }
)
 
  }

  getProduct() 

  function getProductId(id){

localStorage.setItem("productId", JSON.stringify(id))
  }


    // <div class="col-12 md:col-6 lg:col-4">
    //     <div class="product bg-info bg-20 rounded overflow-hidden">
    //         <img class="w-100" src="${p.imageUrl}" alt="${p.title}"/>
    //         <div class="content d-flex flex-column gap-5 p-5">
    //             <h3 class="mb-0">${p.title}</h3>
    //             <p class="mb-0">${p.description}</p>
    //             <span>$${p.price}</span>
    //             <button onclick="addToCart(${p.id})" class="btn-solid">
    //                 Buy now
    //             </button>
    //         </div>
    //     </div>
    // </div>