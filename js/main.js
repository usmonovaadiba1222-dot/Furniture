

const searchBtn = document.getElementById('search-btn')
const xmarkBtn = document.getElementById('xmark-btn')
const mobilSearch = document.getElementById('mobilSearch')
searchBtn.addEventListener("click", () => {
    mobilSearch.classList.remove("hidden");
    mobilSearch.classList.add("flex");
});

xmarkBtn.addEventListener("click", () => {
    mobilSearch.classList.add('hidden');
    mobilSearch.classList.remove("flex");
});

const shoppingOpen = document.querySelectorAll('.shopping-open');
const shopXmark = document.getElementById('shop-xmark');
const shoppingClose = document.getElementById('shoppingClose');

shoppingOpen.forEach(btn => {
    btn.addEventListener("click", () => {
        shoppingClose.classList.remove("hidden");
        shoppingClose.classList.add("flex");
    });
});

if (shopXmark) {
    shopXmark.addEventListener("click", () => {
        shoppingClose.classList.add('hidden');
        shoppingClose.classList.remove("flex");
    });
}


const cardBtns = document.querySelectorAll('.card-btn');
const cartCountElement = document.getElementById('cart-count');

let count = 0;

cardBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if(!btn.classList.contains("active")){
            btn.classList.add("active");
            count ++;
        }
        else{
            btn.classList.remove("active");
            count -- ;
        }
       
        cartCountElement.innerText = Math.max(0, count);
    });

});

const btnHeard = document.querySelectorAll(".btn-heard");
const heartCount = document.getElementById("heart-count");

let countTwo = 0;

btnHeard.forEach(btn => {
    btn.addEventListener('click', () => {
        if(!btn.classList.contains("active")){
            btn.classList.add("active");
            countTwo ++ ;
        }
        else{
            btn.classList.remove("active");
            countTwo --;
        }

        heartCount.innerText = Math.max(0, countTwo);
        
    });
});

const formUser = document.querySelectorAll('.form-user')
const formXmark = document.getElementById('form-xmark')
const formControl = document.getElementById('formControl')
formUser.forEach(btns => {
    btns.addEventListener('click', () => {
        formControl.classList.remove("hidden");
        formControl.classList.add("flex")
    });

})

if (formXmark) {
    formXmark.addEventListener("click", () => {
        formControl.classList.add("hidden");
        formControl.classList.remove('flex');
    });
}

const navBars = document.querySelector(".nav-bars")
const navbarOffcanvas = document.querySelector(".navbar-offcanvas")
const navXmark = document.getElementById("nav-xmark")

navBars.addEventListener("click", () => {
    navbarOffcanvas.classList.remove('hidden');
});

navXmark.addEventListener('click', () => {
    navbarOffcanvas.classList.add('hidden');
});


const categoriesMenu = document.getElementById("categories-menu");
const categoriesBars = document.getElementById('categories-bars');
const categoriesXmark = document.getElementById('categories-xmark');
const dropdownControl = document.querySelector(".dropdown-control");

categoriesMenu.addEventListener("click", () => {
    categoriesBars.classList.toggle("hidden");
    categoriesXmark.classList.toggle("hidden")
    dropdownControl.classList.toggle("hidden")
})

const navActive = document.querySelectorAll('.nav-active')
const productCard = document.querySelectorAll('.cards')

function filterProducts(category){
    productCard.forEach(cards =>{
        cards.classList.remove("show");
        if(category == "all" || cards.dataset.category.includes(category)){
            cards.classList.add("show");
        }
    });
}

filterProducts("all");

navActive.forEach(item =>{
    item.addEventListener("click", ()=>{
        navActive.forEach(li => li.classList.remove("active"));
        item.classList.add("active");

        const category = item.dataset.category;
        filterProducts(category);
    });
});



