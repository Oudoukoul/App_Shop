let products={
    date:[{
        productName:"Regular wite T-shrt",
        category:"Topwear",
        price:"30.000",
        image:"image/wite-T-shirt.jpg",
    },
    {
        productName:"Beige Short Skirt",
        category:"Bottomwear",
        price:"40.000",
        image:"image/short-skirt.jpg",
    },
    {
        productName:"Sporty Smartwatch",
        category:"Watch",
        price:"4000",
        image:"image/smartwatch.jpg",
    },
    {
        productName:"Basic knitted Top",
        category:"Topwear",
        price:"2000",
        image:"image/knitted-top.jpg",
    },
    {
        productName:"Black leather",
        category:"Jacket",
        price:"5000",
        image:"image/Black-leather-Jacket.jpg",
    },
    {
        productName:"Stylish Pink Tousers",
        category:"Bottomwear",
        price:"6000",
        image:"image/pink-trousers.jpg",
    },
    {
        productName:"Brown Men's Jacket",
        category:"Jacket",
        price:"7000",
        image:"image/brown-jacket.jpg",
    },
     {
        productName:"Comfy Gray Pants",
        category:"Bottomwear",
        price:"1000",
        image:"image/comfy-gray-pants.jpg",
    },
    {
        productName:"Regular wite T-shrt",
        category:"Topwear",
        price:"30.000",
        image:"image/wite-T-shirt.jpg",
    }
]
}
for(let i of products.date){
    // creation de div card
    let card=document.createElement("div");
    // la gateogorie de de card
    card.classList.add("card",i.category,'hide');
    // creaton de div image
    let imagContent=document.createElement("div");
    imagContent.classList.add("image-content");
    // creation de tag d'image
    let image=document.createElement("img");
    image.setAttribute("src",i.image);
    // ajout dans le div parent
    imagContent.appendChild(image);
    card.appendChild(imagContent);
    // creation de di contaner
    let container=document.createElement('div');
    container.classList.add("container");
    // create de div nom de prouit et price
    let name=document.createElement('h5');
    name.classList.add('product-name');
    name.innerText=i.productName;
    container.appendChild(name);
    // affiche prix
    let price=document.createElement('h6');
    price.classList.add('price');
    price.innerText=i.price+" FCFA";
    container.appendChild(price);
    // ajout de container dans card
    card.appendChild(container);
    // ajout de card dans product div
    document.getElementById("products").appendChild(card);  
}
let buttons=document.querySelectorAll('.btn-class');
buttons.forEach((button)=>{
    button.addEventListener('click',()=>{
        filterProduct(button.textContent);
    })
})
// creation de fonction filter
function filterProduct(value){
    // inialisation de botton
    let buttons=document.querySelectorAll('.btn-class');
    buttons.forEach((button)=> {
        if (value.toUpperCase()==button.textContent.toUpperCase()){
            button.classList.add("active");
        } else{
            button.classList.remove('active');
             // value.classList.toggle('active',value.toUpperCase()===button.textContent.toUpperCase());
        }
    });
    // selectionner les elements card
    let elements=document.querySelectorAll('.card');
    // parcourir les card
    elements.forEach((Element)=>{
    // afficher tous les eleements de card
        if (value=='All') {
            Element.classList.remove('hide');     
        }else{
            if (Element.classList.contains(value)) {
            Element.classList.remove('hide');
            }else{
                Element.classList.add('hide');
            }
        }
    })
    let rechercher=document.getElementById('rechercher');
    let searchInpt=document.getElementById('search');
    let searchInptVal=searchInpt.value;
    let element=document.querySelectorAll('.product-name');
    let cards=document.querySelectorAll('.card');
    rechercher.addEventListener('click',()=>{
        // if(searchInptVal==""){
        //     alert('veuillez entre le nom du produit');
        // }

        element.forEach((element,index)=>{
            if (element.innerText.includes(searchInptVal.toUpperCase())) {
                console.log(element);
                cards[index].classList.remove('hide');
            }
            else{
                cards[index].classList.add('hide');
            }
        })

    })
}
// affiche de produit des le chagement de la pge
window.onload= ()=>{
    filterProduct('All');
}
    