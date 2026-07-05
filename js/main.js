var i = -1;
var allMeals = [
    {
        img : "photo-1546069901-eacef0df6022.jpg",
        rate1 : "4.7",
        rate2 : "(367 reviews)",
        prepTime : "15 min",
        cookTime : "20 min",
        servings : "2 people",
        span1 : "Easy",
        span2 : "Asian",
        name : "Teriyaki Chicken Bowl",
        desc : "Sweet and savory chicken over rice with vegetables",
        ingredients1 : "400g chicken thighs, sliced",
        ingredients2 : "1/2 cup teriyaki sauce",
        ingredients3 : "2 cups cooked rice",
        ingredients4 : "1 broccoli head, florets",
        ingredients5 : "1 carrot, julienned",
        ingredients6 : "Sesame seeds",
        ingredients7 : "Green onions, sliced",
        ingredients8 : "1 tablespoon sesame oil",
    },

    {
        img : "photo-1546069901-ba9599a7e63c.jpg",
        rate1 : "4.5",
        rate2 : "(156 reviews)",
        prepTime : "20 min",
        cookTime : "35 min",
        servings : "2 people",
        span1 : "Easy",
        span2 : "Mediterranean",
        name : "Mediterranean Quinoa Bowl",
        desc : "Healthy bowl with quinoa, vegetables, and tahini dressing",
        ingredients1 : "1 cup quinoa",
        ingredients2 : "Cherry tomatoes, halved",
        ingredients3 : "Cucumber, diced",
        ingredients4 : "Red onion, sliced",
        ingredients5 : "Kalamata olives",
        ingredients6 : "Feta cheese, crumbled",
        ingredients7 : "Fresh parsley",
        ingredients8 : "Tahini dressing",
    },

    {
        img : "photo-1565299585323-38d6b0865b47.jpg",
        rate1 : "4.6",
        rate2 : "(278 reviews)",
        prepTime : "15 min",
        cookTime : "20 min",
        servings : "4 people",
        span1 : "Easy",
        span2 : "American",
        name : "Beef Tacos",
        desc : "Flavorful Mexican tacos with seasoned ground beef",
        ingredients1 : "500g ground beef",
        ingredients2 : "8 taco shells",
        ingredients3 : "1 onion, diced",
        ingredients4 : "2 tablespoons taco seasoning",
        ingredients5 : "Shredded lettuce",
        ingredients6 : "Diced tomatoes",
        ingredients7 : "Shredded cheddar cheese",
        ingredients8 : "Sour cream",
    },

    {
        img : "photo-1467003909585-2f8a72700288.jpg",
        rate1 : "4.9",
        rate2 : "(187 reviews)",
        prepTime : "10 min",
        cookTime : "15 min",
        servings : "2 people",
        span1 : "Easy",
        span2 : "Seafood",
        name : "Honey Garlic Salmon",
        desc : "Pan-seared salmon with a sweet and savory glaze",
        ingredients1 : "2 salmon fillets (6oz each)",
        ingredients2 : "3 tablespoons honey",
        ingredients3 : "2 tablespoons soy sauce",
        ingredients4 : "4 cloves garlic, minced",
        ingredients5 : "1 tablespoon olive oil",
        ingredients6 : "1 teaspoon fresh ginger, grated",
        ingredients7 : "Sesame seeds for garnish",
        ingredients8 : "Green onions, sliced",
    },

    {
        img : "photo-1509722747041-616f39b57569.jpg",
        rate1 : "4.5",
        rate2 : "(189 reviews)",
        prepTime : "10 min",
        cookTime : "5 min",
        servings : "2 people",
        span1 : "Easy",
        span2 : "Italian",
        name : "Caprese Sandwich",
        desc : "Fresh Italian sandwich with mozzarella, tomato, and basil",
        ingredients1 : "1 ciabatta bread",
        ingredients2 : "200g fresh mozzarella, sliced",
        ingredients3 : "2 large tomatoes, sliced",
        ingredients4 : "Fresh basil leaves",
        ingredients5 : "3 tablespoons pesto",
        ingredients6 : "2 tablespoons balsamic glaze",
        ingredients7 : "Olive oil",
        ingredients8 : "Salt and pepper",
    },

    {
        img : "photo-1574071318508-1cdbab80d002.jpg",
        rate1 : "4.9",
        rate2 : "(512 reviews)",
        prepTime : "90 min",
        cookTime : "12 min",
        servings : "2 people",
        span1 : "Intermediate",
        span2 : "Italian",
        name : "Margherita Pizza",
        desc : "Classic Italian pizza with fresh mozzarella and basil",
        ingredients1 : "300g pizza dough",
        ingredients2 : "200g crushed tomatoes",
        ingredients3 : "250g fresh mozzarella",
        ingredients4 : "Fresh basil leaves",
        ingredients5 : "2 tablespoons olive oil",
        ingredients6 : "2 cloves garlic, minced",
        ingredients7 : "Salt and pepper to taste",
        ingredients8 : "Parmesan cheese for topping",
    },

    {
        img : "photo-1529692236671-f1f6cf9683ba.jpg",
        rate1 : "4.7",
        rate2 : "(412 reviews)",
        prepTime : "15 min",
        cookTime : "240 min",
        servings : "4 people",
        span1 : "Easy",
        span2 : "American",
        name : "BBQ Pulled Pork",
        desc : "Slow-cooked tender pork in smoky barbecue sauce",
        ingredients1 : "1kg pork shoulder",
        ingredients2 : "1 cup BBQ sauce",
        ingredients3 : "1/2 cup apple cider vinegar",
        ingredients4 : "2 tablespoons brown sugar",
        ingredients5 : "1 tablespoon paprika",
        ingredients6 : "1 tablespoon garlic powder",
        ingredients7 : "Burger buns",
        ingredients8 : "Coleslaw for serving",
    },
] 

localStorage.setItem("all", JSON.stringify(allMeals));

function display(){
    i++;
    if(i == allMeals.length){
        i = 0;
    }
    var cartoona = "";
        cartoona += `
        <div class="row g-0 blog"> 
            <div class="col-md-5 position-relative overflow-hidden">
                <img src="./images/${allMeals[i].img}" class="img-fluid rounded-start-4 h-100 object-fit-cover" alt="...">
                <div class="position-absolute top-20 left-10 bg-white rounded-5 p-2 w-auto shadow-sm">
                <span class="text-warning">
                    <i class="fa-solid fa-star"></i>
                </span>
                <span>${allMeals[i].rate1}</span>
                <span class="text-secondary">${allMeals[i].rate2}</span>
            </div>
            <div class="position-absolute bottom-20 left-10 right-10 bg-white rounded-3 p-2 w-auto d-flex justify-content-around align-items-center">
                <div class="text-center">
                    <span class="fs-4 card-orange ">
                        <i class="fa-solid fa-clock"></i>
                    </span><br>
                    <span class="f-14">Prep Time</span><br>
                    <span class="fs-6 fw-bold">${allMeals[i].prepTime}</span>
                </div>
                <div class="text-center">
                    <span class="fs-4 text-danger ">
                        <i class="fa-solid fa-fire-burner"></i>
                    </span><br>
                    <span class="f-14">Cook Time</span><br>
                    <span class="fs-6 fw-bold">${allMeals[i].cookTime}</span>
                </div>
                <div class="text-center">
                    <span class="fs-4 text-primary ">
                        <i class="fa-solid fa-users"></i>
                    </span><br>
                    <span class="f-14">Servings</span><br>
                    <span class="fs-6 fw-bold">${allMeals[i].servings}</span>
                </div>
            </div>
        </div>
            
            <div class="col-md-7">
                <div class="card-body pe-5 ps-4 py-5">
                    <span class="text-success text-bg-success bg-opacity-10 px-2 pb-1 rounded-5 fw-semibold me-2">${allMeals[i].span1}</span>
                    <span class="text-primary text-bg-primary bg-opacity-10 px-2 pb-1 rounded-5 fw-semibold">${allMeals[i].span2}</span>
                    <div class="d-flex justify-content-between">
                        <h5 class="card-title mt-2 fs-3 fw-bold">${allMeals[i].name}</h5>
                        <div>
                            <span class="p-2 rounded-3 bg-orange-100 me-2 pe-1">
                                <i class="fa-solid fa-bookmark"></i>
                            </span>
                            <span class="p-2 rounded-3 bg-orange-100 ">
                                <i class="fa-solid fa-share-nodes"></i>
                            </span>
                        </div>
                    </div>
                    <p class="f-18">${allMeals[i].desc}</p>
                    
                    
                    
                    <ul class="nav nav-underline">
                        <li class="nav-item">
                            <a class="nav-link text-gray fw-semibold active" aria-current="page" href="#">
                                <span>
                                    <i class="fa-solid fa-list-check"></i>
                                </span>
                                Ingredients
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-gray fw-semibold" href="#">
                                <span>
                                    <i class="fa-solid fa-book-open"></i>
                                </span>
                                Instructions
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-gray fw-semibold" href="#">
                                <span>
                                    <i class="fa-solid fa-chart-pie"></i>
                                </span>
                                Nutrition
                            </a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-gray fw-semibold" href="#">
                                <span>
                                    <i class="fa-solid fa-lightbulb"></i>
                                </span>
                                Chef's Tips
                            </a>
                        </li>
                    </ul>
                    <hr>

                    <div class="bg-orange p-4 rounded-4 item overflow-y-auto">
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">1</span>
                            <span class="f-16">${allMeals[i].ingredients1}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">2</span>
                            <span class="f-16">${allMeals[i].ingredients2}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">3</span>
                            <span class="f-16">${allMeals[i].ingredients3}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">4</span>
                            <span class="f-16">${allMeals[i].ingredients4}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">5</span>
                            <span class="f-16">${allMeals[i].ingredients5}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">6</span>
                            <span class="f-16">${allMeals[i].ingredients6}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">7</span>
                            <span class="f-16">${allMeals[i].ingredients7}</span>
                        </div>
                        <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">8</span>
                            <span class="f-16">${allMeals[i].ingredients8}</span>
                        </div>
                        
                    </div>
                    <hr>

                    <button onclick="display()" class="px-4 py-3 rounded-4 text-white bg-btn border-0">
                        <i class="fa-solid fa-rotate"></i>
                        Try Another Recipe
                    </button>
                </div>
            </div>
        </div>
        `
    document.getElementById("demo").innerHTML = cartoona;
}





/*
<div class="bg-danger bg-opacity-10 border-start border-4 border-danger rounded-3 d-flex justify-content-evenly align-items-center mb-4">
<div class="text-red fs-4">
                            <i class="fa-solid fa-triangle-exclamation"></i>
                        </div>
                        
                        <div>
                            <p class="mb-1 mt-2 text-danger-emphasis fw-semibold">Extended Preparation Time</p>
                            <p class=" f-14 text-red mb-2">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                        </div>
                    </div>

                    <div class="d-flex mb-3">
                            <span class="bg-num text-white px-2 py-0 rounded-5 fw-bold me-4">9</span>
                            <span class="f-16">Fresh cilantro for garnish</span>
                        </div>
*/