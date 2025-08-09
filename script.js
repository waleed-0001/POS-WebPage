const container=document.getElementById("menuContainer");
const cartPanel=document.getElementById("cartPanel");
const cartItems=document.getElementById("cartItems");
const totalPrice=document.getElementById("totalPrice");
const allButton=document.getElementById("all");
const meatButton=document.getElementById("Meat");
const bbqButton=document.getElementById("BBQ");
const fastFoodButton=document.getElementById("FastFood");
const saladButton=document.getElementById("Salad");
const categorytag=document.getElementById("Category");
const cartButton=document.getElementById("viewCartBtn");

    cartButton.addEventListener("click",()=>{
        if(document.getElementById("cartWrapper").style.display == "block"){
            document.getElementById("cartWrapper").style.display = "none";
            menuContainer.classList.remove("col-md-9");
        menuContainer.classList.add("col-md-12");
            
        }
        else{
            document.getElementById("cartWrapper").style.display = "block";
            cartButton.style.display="none";
            menuContainer.classList.remove("col-md-12");
            menuContainer.classList.add("col-md-9");
            
        }
    })

allButton.addEventListener("click",loadAllItems);
meatButton.addEventListener("click",()=>loadMenu("Meat"));
bbqButton.addEventListener("click",()=>loadMenu("BBQ"));
fastFoodButton.addEventListener("click",()=>loadMenu("FastFood"));
saladButton.addEventListener("click",()=>loadMenu("Salad"));

window.onload=loadAllItems;

let cart=[
   
];

function loadMenu(category){
    container.innerHTML="";
    categorytag.innerHTML=category;
    const filterItems=items.filter(e=>e.Category===category);
    filterItems.forEach(item=>{
        const mainDiv=document.createElement("div");
        mainDiv.style.padding="10px"
        const div=document.createElement("div");

        mainDiv.className="col-sm-4 menuCard";
        
        const img=document.createElement("img");
        img.className="img-responsive";
        img.src=item.loc;
        const name=document.createElement("h4");
        name.innerHTML=item.Name;

        const desc=document.createElement("h5");
        desc.innerHTML=item.Desc;
        const price=document.createElement("h2");
        price.innerHTML=item.Price+"$";
        const btn=document.createElement("button");
        btn.textContent="Add to cart";
        btn.className="btn btn-success";
        btn.addEventListener("click",()=>{
            addToCart(item.ID);
        })
        mainDiv.appendChild(img);
        mainDiv.appendChild(name);
        div.appendChild(desc);
        mainDiv.appendChild(price);
        div.appendChild(btn);
        
        mainDiv.appendChild(div);
        div.style.display="none";
        mainDiv.addEventListener("mouseover",()=>{ 
            div.style.display="block";
            mainDiv.style.height="400px";
        });
        mainDiv.addEventListener("mouseout",()=>{ 
            div.style.display="none";
            mainDiv.style.height="350px";
        });
        container.appendChild(mainDiv);
    });
}
function loadAllItems(){
    container.innerHTML="";
    categorytag.innerHTML="All";
    items.forEach(item=>{
        const mainDiv=document.createElement("div");
        mainDiv.style.padding="10px"
        const div=document.createElement("div");
        mainDiv.className="col-sm-4 menuCard";

        const img=document.createElement("img");
        img.className="img-responsive";
        img.src=item.loc;
        const name=document.createElement("h4");
        name.innerHTML=item.Name;

        const desc=document.createElement("h5");
        desc.innerHTML=item.Desc;
        const price=document.createElement("h2");
        price.innerHTML=item.Price+"$";
        const btn=document.createElement("button");
        btn.textContent="Add to cart";
        btn.className="btn btn-success";
        btn.addEventListener("click",()=>{
            addToCart(item.ID);
        })
        mainDiv.appendChild(img);
        mainDiv.appendChild(name);
        div.appendChild(desc);
        mainDiv.appendChild(price);
        div.appendChild(btn);
        mainDiv.appendChild(div);
        div.style.display="none";
        mainDiv.addEventListener("mouseover",()=>{ 
            div.style.display="block";
            mainDiv.style.height="400px";
        });
        mainDiv.addEventListener("mouseout",()=>{ 
            div.style.display="none";
            mainDiv.style.height="350px";    
        });
        container.appendChild(mainDiv);
    });
}

function addToCart(id){
    const item=items[id-1];
    for(let i =0;i<cart.length;i++){
        if(cart[i].ID==id){
            return;
        }
    }
    item.quantity=1;
    cart.push(item);
    updateCart();

}
function updateCart(){
    cartItems.innerHTML="";
    let menuContainer = document.getElementById("menuContainer");
    let sum=0;

    if (cart.length === 0) {
        document.getElementById("cartWrapper").style.display="none";
        cartButton.style.display="none";
        menuContainer.classList.remove("col-md-9");
        menuContainer.classList.add("col-md-12");
        totalPrice.innerHTML = "0";
        return;
    }
    
    document.getElementById("cartWrapper").style.display = "block";
    menuContainer.classList.remove("col-md-12");
    menuContainer.classList.add("col-md-9");
    cart.forEach((item, index) => {
        if (item.quantity > 0) {
            const itemTotal = item.Price *item.quantity;
            sum=sum+ itemTotal;

            const name=document.createElement("h3");
            name.innerHTML=`${item.Name}`;
            name.className="cartItemName";
            const desc=document.createElement("h4");
            desc.style.fontSize="10px";
            desc.innerHTML=`${item.Desc}`;
            const img=document.createElement("img");
            img.className="img-responsive cartImg";
            img.src=item.loc;
            const li = document.createElement("li");
            const quantity=document.createElement("h5");
            quantity.style.display="inline";
            quantity.innerHTML=`${item.quantity}`;
            const price=document.createElement("h3");
            price.className="cartItemName";
            price.innerHTML=`$${item.Price}`;
            const mainDiv=document.createElement("div");
            mainDiv.className="cartItem";
            const contDiv=document.createElement("div");
            const priceDiv=document.createElement("div");
            priceDiv.className="cartControls";
            const quantityDiv=document.createElement("div");
            const incBtn = document.createElement("button");
            incBtn.textContent = "+";
            incBtn.className = "btn btn-xs btn-success";
            incBtn.style.margin="5px";
            incBtn.style.display="inline";
            incBtn.onclick =()=> {
                item.quantity++;
                updateCart();
            };
            const decBtn = document.createElement("button");
            decBtn.textContent = "-";
            decBtn.className = "btn btn-xs btn-warning";
            decBtn.style.display="inline";
            decBtn.onclick = () => {
                item.quantity--;
                if (item.quantity == 0) {
                    cart.splice(index, 1); 
                }
                updateCart();
            };
            mainDiv.appendChild(img);
            contDiv.appendChild(name);
            contDiv.appendChild(desc);
            priceDiv.appendChild(price);
            quantityDiv.appendChild(decBtn);
            quantityDiv.appendChild(quantity);
            quantityDiv.appendChild(incBtn);
            priceDiv.appendChild(quantityDiv);
            mainDiv.appendChild(contDiv);
            mainDiv.appendChild(priceDiv);
            li.appendChild(mainDiv);
            cartItems.appendChild(li);
        }
    });
    
    totalPrice.innerHTML = sum.toFixed(2);
    document.getElementById("cartWrapper").style.display = cart.length > 0 ? "block" : "none";
}
function closeCart(){
    document.getElementById("cartWrapper").style.display="none";
    let menuContainer = document.getElementById("menuContainer");
    menuContainer.classList.remove("col-md-9");
    menuContainer.classList.add("col-md-12");
    cartButton.style.display="block";
}
let items=[
     {
        ID: 1,
        loc:"images/1.webp",
        Category:"BBQ",
        Name:"Chiken Kebab",
        Desc:"Fresh barbeque chicken Kebabas",
        Price:2.99,
        quantity:0
    },
    {
        ID: 2,
        loc:"images/2.webp",
        Category:"FastFood",
        Name:"Chicken Pizza",
        Desc:"Freshly made Chicken Fajita Pizza",
        Price:6.99,
        quantity:0
    },
    {
        ID: 3,
        loc:"images/3.webp",
        Category:"Salad",
        Name:"Fruit Salad",
        Desc:"Fresh Fruit Salad",
        Price:18.99,
        quantity:0
    },
    {
        ID: 4,
        Category:"Salad",
        loc:"images/4.webp",
        Name:"Russian Salad",
        Desc:"Fresh Russian Salad",
        Price:10.99,
        quantity:0
    },
    {
        ID: 5,
        loc:"images/5.webp",
        Category:"FastFood",
        Name:"Chicken Fillet Burger",
        Desc:"Fresh Chicken Fillet Burger",
        Price:5.99,
        quantity:0
    },
    {
        ID: 6,
        loc:"images/6.webp",
        Category:"FastFood",
        Name:"Steak Burger",
        Desc:"Fresh Steak Burger with Fries",
        Price:8.99,
        quantity:0
    },
    {
        ID: 7,
        loc:"images/7.webp",
        Category:"Meat",
        Name:"Shrimp Soup",
        Desc:"Fresh Shrimp Soup",
        Price:9.99,
        quantity:0
    },
    {
        ID: 8,
        loc:"images/8.webp",
        Category:"BBQ",
        Name:"Chiken Patty Burger",
        Desc:"Fresh Chicken Steak Burger with Fries",
        Price:6.99,
        quantity:0
    },
    {
        ID: 9,
        loc:"images/9.webp",
        Category:"BBQ",
        Name:"Chiken Tikka",
        Desc:"Fresh barbeque chicken Tikka",
        Price:5.99,
        quantity:0
    },
    {
        ID: 10,
        loc:"images/10.webp",
        Category:"BBQ",
        Name:"Chiken Shawarma",
        Desc:"Fresh barbeque chicken Shawarma",
        Price:8.99,
        quantity:0
    },
    {
        ID: 11,
        loc:"images/11.webp",
        Category:"BBQ",
        Name:"Chiken Leg piece",
        Desc:"Fresh barbeque chicken Leg piece",
        Price:9.99,
        quantity:0
    },
    {
        ID: 12,
        loc:"images/12.webp",
        Category:"Meat",
        Name:"Fish soup",
        Desc:"Fresh Salmon soup",
        Price:11.99,
        quantity:0
    },
    {
        ID: 13,
        loc:"images/13.webp",
        Category:"Meat",
        Name:"Fried Sushi",
        Desc:"Fresh Fried Sushi",
        Price:11.99,
        quantity:0
    },
    {
        ID: 14,
        loc:"images/14.webp",
        Category:"Meat",
        Name:"Grilled Sausages",
        Desc:"Fresh Grilled Sausages",
        Price:12.99,
        quantity:0
    },
    {
        ID: 15,
        loc:"images/15.webp",
        Category:"Meat",
        Name:"Chiken DrumSticks",
        Desc:"Fresh Grilled Chicken Drum Sticks",
        Price:13.99,
        quantity:0
    }

];