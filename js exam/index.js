let rowData=document.getElementById("rowData");
let searchBtn=document.getElementById("searchBtn")
let searchSection=document.getElementById("searchSection")
let searchByNameBtn=document.getElementById("searchByName")
let searchByLetterBtn=document.getElementById("searchByLetter")
let searchData=document.getElementById('searchData')
let categoriesBtn=document.getElementById('categoriesBtn')
let categoriesData=document.getElementById('categoriesData')
let areaBtn=document.getElementById('areaBtn')
let areaData=document.getElementById('areaData')
let ingredientsBtn=document.getElementById('ingredientsBtn')
let ingredientsData=document.getElementById('ingredientsData')
let sidebarWrapper = document.getElementById("sidebarWrapper");
let toggleBtn = document.getElementById("toggleBtn");
let toggleIcon = toggleBtn.querySelector("i");
let contactBtn=document.getElementById('contactBtn')
let detalsData=document.getElementById('detalsData')
let nameInput = document.getElementById('name');
let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let ageInput = document.getElementById('age');
let phoneInput = document.getElementById('phone');
let repasswordInput = document.getElementById('repassword');
let submitBtn = document.getElementById('submitBtn');
let nameError = document.getElementById('nameError');
let emailError = document.getElementById('emailError');
let passwordError = document.getElementById('passwordError');
let ageError = document.getElementById('ageError');
let phoneError = document.getElementById('phoneError');
let repasswordError = document.getElementById('repasswordError');
let spinner=document.getElementById('spinner')


// //Side Navbar
toggleBtn.addEventListener("click", function () {
    sidebarWrapper.classList.toggle("open");
  
    if (sidebarWrapper.classList.contains("open")) {
      toggleIcon.classList.remove("fa-bars");
      toggleIcon.classList.add("fa-xmark");
    } else {
      toggleIcon.classList.remove("fa-xmark");
      toggleIcon.classList.add("fa-bars");
    }
  });
  
// // //GetHomeBageMaels
async function getHomeBageMaels(){
    spinner.classList.remove('d-none')
    try {
        let res=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=')
        let data=await res.json()
        console.log(data)
       
        displayHomeBageMaels(data.meals)
    } catch (error) {
        console.log(error)
    }
    finally{
        spinner.classList.add('d-none')
    }
}
getHomeBageMaels()
// // //DisplayHomeBageMeals
function displayHomeBageMaels(data){
    htmlMarkup="";
    for (let i=0; i<data.length;i++){
htmlMarkup+=`
<div class="p-2 col-md-3" >
 <div class=" position-relative rounded-3 meal-card mycard p-0" data-id=${data[i].idMeal}>
        <img src="${data[i].strMealThumb}" class="card-img-top rounded-3" alt="...">
          <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0  d-flex align-items-center px-3 rounded-3 ">
        <p class="fw-medium text-dark fs-4">${data[i].strMeal}</p>
       </div>
      </div> 
      </div>`
    }
    rowData.innerHTML=htmlMarkup
    let MealCards = document.querySelectorAll('.meal-card')
    MealCards.forEach(card => {
        card.addEventListener('click', function() {
            let mealId = this.dataset.id;
            showDetalsSection();
            getMealDetales(mealId); 
        });
    });

}


 //Searching Section
 searchBtn.addEventListener('click',function(){
    rowData.classList.add('d-none')
    searchSection.classList.remove('d-none')
    searchData.classList.remove('d-none')
    categoriesData.classList.add('d-none')
    ingredientsData.classList.add('d-none')
    areaData.classList.add('d-none')
    contactData.classList.add('d-none')   
    detalsData.classList.add('d-none');
    
    sidebarWrapper.classList.toggle("open");
    if (sidebarWrapper.classList.contains("open")) {
      toggleIcon.classList.remove("fa-bars");
      toggleIcon.classList.add("fa-xmark");
    } else {
      toggleIcon.classList.remove("fa-xmark");
      toggleIcon.classList.add("fa-bars");
    }
    })
    
 //Get Search Meals By Name
searchByNameBtn.addEventListener('input', async function(){
    spinner.classList.remove('d-none')
    try {
        let res=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchByNameBtn.value}`)
let data= await res.json()
console.log(data)
displaySearchMeals(data.meals)
    } catch (error) {
        console.log(error)
    }finally{
        spinner.classList.add('d-none')
    }
})
// Get Searsh Meals By First Letter
searchByLetterBtn.addEventListener('input', async function(){
    spinner.classList.remove('d-none')

    try {
        let res=await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${ searchByLetterBtn.value||"a"}`)
let data= await res.json()
// console.log(data)
displaySearchMeals(data.meals)
    } catch (error) {
        console.log(error)
    }finally{
        spinner.classList.add('d-none')
    }
})
//Display Serch Meals
function displaySearchMeals(data){
        htmlMarkup="";
        for (let i=0; i<data.length;i++){
    htmlMarkup+=`
    <div class="p-2 col-md-3" >
     <div class=" position-relative rounded-3 meal-card mycard p-0" data-id=${data[i].idMeal}>
            <img src="${data[i].strMealThumb}" class="card-img-top rounded-3" alt="...">
              <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0  d-flex align-items-center px-3 rounded-3 ">
            <p class="fw-medium text-dark fs-4">${data[i].strMeal}</p>
           </div>
          </div> 
          </div>`
        }
        searchData.innerHTML=htmlMarkup
        let MealCards = document.querySelectorAll('.meal-card')
        MealCards.forEach(card => {
            card.addEventListener('click', function() {
                let mealId = this.dataset.id;
                showDetalsSection()
                getMealDetales(mealId); 
            });
        });
    }

// //Get Categories
categoriesBtn.addEventListener('click', async function(){
    rowData.classList.add('d-none')
    searchSection.classList.add('d-none')
    searchData.classList.add('d-none')
    categoriesData.classList.remove('d-none')
    ingredientsData.classList.add('d-none')
    contactData.classList.add('d-none')   
    areaData.classList.add('d-none')
    detalsData.classList.add('d-none');

    sidebarWrapper.classList.toggle("open");
    if (sidebarWrapper.classList.contains("open")) {
      toggleIcon.classList.remove("fa-bars");
      toggleIcon.classList.add("fa-xmark");
    } else {
      toggleIcon.classList.remove("fa-xmark");
      toggleIcon.classList.add("fa-bars");
    }

        spinner.classList.remove('d-none')
  
    try {
        let res=await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
        let data=await res.json()
        console.log(data)
        displayCategories(data.categories)
    } catch (error) {
        console.log(error)
    }finally{
        spinner.classList.add('d-none')
    }


})
// //Display Categories
function displayCategories(data){
    htmlMarkup="";
    for (let i=0; i<data.length;i++){
htmlMarkup+=`
<div class="p-2 col-md-3 category-card" data-category="${data[i].strCategory}">
 <div class=" position-relative rounded-3 mycard p-0">
        <img src="${data[i].strCategoryThumb}" class="card-img-top rounded-3" alt="...">
          <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0 text-center px-3 rounded-3 ">
        <h2>${data[i].strCategory}</h2>
          <p class="fw-medium text-dark">${data[i].strCategoryDescription}</p>
       </div>
      </div> 
      </div>`
    }
    categoriesData.innerHTML=htmlMarkup
    
    let allCategories = document.querySelectorAll('.category-card');
    allCategories.forEach(cat => {
        cat.addEventListener('click', function(){
            let categoryName = this.dataset.category;
            console.log(categoryName);
            getMealsByCategory(categoryName);
        })
    })
}

// //Get Area Data
areaBtn.addEventListener('click',async function(){
    rowData.classList.add('d-none')
    areaData.classList.remove('d-none')
    searchSection.classList.add('d-none')
    searchData.classList.add('d-none')
    categoriesData.classList.add('d-none')
    ingredientsData.classList.add('d-none')
    contactData.classList.add('d-none')   
    sidebarWrapper.classList.toggle("open");
    detalsData.classList.add('d-none');
  
    if (sidebarWrapper.classList.contains("open")) {
      toggleIcon.classList.remove("fa-bars");
      toggleIcon.classList.add("fa-xmark");
    } else {
      toggleIcon.classList.remove("fa-xmark");
      toggleIcon.classList.add("fa-bars");
    }
    spinner.classList.remove('d-none')
    try {
        let res=await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
        let data=await res.json()
        // console.log(data)
        displayMealArea(data.meals)
    } catch (error) {
        console.log(error)
    }finally{
        spinner.classList.add('d-none')
    }


})
// //Diplay Area Data
function displayMealArea(data){
    htmlMarkup="";
    for (let i=0; i<data.length;i++){
htmlMarkup+=`
   <div class="col-md-3 text-white text-center p-2 area-card" data-area="${data[i].strArea}">
            <i class="fa-solid fa-house-laptop"></i>
            <h2>${data[i].strArea} </h2>

        </div> 
    `}
    areaData.innerHTML=htmlMarkup;

    let areaCards = document.querySelectorAll('.area-card');
    areaCards.forEach(card => {
        card.addEventListener('click', function(){
            let areaName = this.dataset.area;
            getMealsByArea(areaName);
        });
    });
}
// Get Meals By Area
async function getMealsByArea(areaName){
    spinner.classList.remove('d-none')
    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
        let data = await res.json();
        displayMealsByArea(data.meals);
    } catch(err){
        console.log(err);
    }finally{
        spinner.classList.add('d-none')
    }
}
//Display Meals By Area 
function displayMealsByArea(meals){
    let html = "";
    for(let i=0; i<meals.length; i++){
        html += `
        <div class="p-2 col-md-3 meal-card" data-id="${meals[i].idMeal}">
            <div class="position-relative rounded-3 mycard p-0">
                <img src="${meals[i].strMealThumb}" class="card-img-top rounded-3">
                <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center px-3 rounded-3">
                    <p class="fw-medium text-dark fs-4">${meals[i].strMeal}</p>
                </div>
            </div>
        </div>`;
    }
 areaData.innerHTML = html; 
 rowData.classList.add("d-none");
    searchSection.classList.add("d-none");
    searchData.classList.add("d-none");
    categoriesData.classList.add("d-none");
    areaData.classList.add("d-none");
    ingredientsData.classList.add("d-none");
    contactData.classList.add("d-none");

    areaData.classList.remove("d-none");
    let cards = document.querySelectorAll('.meal-card');
    cards.forEach(card=>{
        card.addEventListener('click', function(){
            let id = this.dataset.id;
            showDetalsSection();
            getMealDetales(id);
        });
    });
}
// //Get Ingredients Data
ingredientsBtn.addEventListener('click',async function(){
rowData.classList.add('d-none')
searchData.classList.add('d-none')
searchSection.classList.add('d-none')
categoriesData.classList.add('d-none')
areaData.classList.add('d-none')
ingredientsData.classList.remove('d-none')
contactData.classList.add('d-none') 
detalsData.classList.add('d-none');


 sidebarWrapper.classList.toggle("open");
    if (sidebarWrapper.classList.contains("open")) {
      toggleIcon.classList.remove("fa-bars");
      toggleIcon.classList.add("fa-xmark");
    } else {
      toggleIcon.classList.remove("fa-xmark");
      toggleIcon.classList.add("fa-bars");
    }
    spinner.classList.remove('d-none')
    try {
        let res=await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
        let data=await res.json()
        // console.log(data)
        displayIngredients(data.meals)
    } catch (error) {
        console.log(error)
    }finally{
        spinner.classList.add('d-none')
    }


})

// //Diplay Ingredients Data
function displayIngredients(data){
    htmlMarkup="";
    for (let i=0; i<20;i++){
htmlMarkup+=`
   <div class="col-md-3 text-white text-center p-2 ingredient-card" data-ingredient="${data[i].strIngredient}">
           <i class="fa-solid fa-drumstick-bite"></i>
            <h2>${data[i].strIngredient} </h2>
            <p>${data[i].strDescription.slice(0,150)}...</p>
        </div> 
    `}
    ingredientsData.innerHTML=htmlMarkup;

    let ingredientCards = document.querySelectorAll('.ingredient-card');
    ingredientCards.forEach(card => {
        card.addEventListener('click', function(){
            let ingredientName = this.dataset.ingredient;
            getMealsByIngredient(ingredientName);
        });
    });
}
//Get Meals By Ingredients
async function getMealsByIngredient(ingredientName){
    spinner.classList.remove('d-none')
    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`);
        let data = await res.json();
        displayMealsByIngredient(data.meals);
    } catch(err){
        console.log(err);
    }finally{
        spinner.classList.add('d-none')
    }
}
//Diplay Meals By Ingredients 
function displayMealsByIngredient(meals){
    let html = "";
    for(let i=0; i<meals.length; i++){
        html += `
        <div class="p-2 col-md-3 meal-card" data-id="${meals[i].idMeal}">
            <div class="position-relative rounded-3 mycard p-0">
                <img src="${meals[i].strMealThumb}" class="card-img-top rounded-3">
                <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center px-3 rounded-3">
                    <p class="fw-medium text-dark fs-4">${meals[i].strMeal}</p>
                </div>
            </div>
        </div>`;
    }

    ingredientsData.innerHTML = html;
    rowData.classList.add("d-none");
    searchSection.classList.add("d-none");
    searchData.classList.add("d-none");
    categoriesData.classList.add("d-none");
    areaData.classList.add("d-none");
    ingredientsData.classList.add("d-none");
    contactData.classList.add("d-none");

    ingredientsData.classList.remove("d-none");
    let cards = document.querySelectorAll('.meal-card');
    cards.forEach(card=>{
        card.addEventListener('click', function(){
            let id = this.dataset.id;
            showDetalsSection();
            getMealDetales(id);
        });
    });
}
//Contact Us
contactBtn.addEventListener('click',function(){
searchData.classList.add('d-none')    
searchSection.classList.add('d-none')    
categoriesData.classList.add('d-none')    
areaData.classList.add('d-none')    
ingredientsData.classList.add('d-none')    
contactData.classList.remove('d-none') 
detalsData.classList.add('d-none');

sidebarWrapper.classList.toggle("open");
if (sidebarWrapper.classList.contains("open")) {
  toggleIcon.classList.remove("fa-bars");
  toggleIcon.classList.add("fa-xmark");
} else {
  toggleIcon.classList.remove("fa-xmark");
  toggleIcon.classList.add("fa-bars");
}

})
//Get Meals Detals
async function getMealDetales(id){
    spinner.classList.remove('d-none')
try {
    let res= await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
    let data=await res.json()
     dilplayDetals(data.meals[0])
} catch (error) {
    console.log(error);
    
}finally{
    spinner.classList.add('d-none')
}

}
//showDetalsSection
function showDetalsSection() {
    rowData.classList.add('d-none');
    searchSection.classList.add('d-none');
    searchData.classList.add('d-none');
    categoriesData.classList.add('d-none');
    areaData.classList.add('d-none');
    ingredientsData.classList.add('d-none');
    contactData.classList.add('d-none');

    detalsData.classList.remove('d-none');
}
//dilplay mealDetals
function dilplayDetals(meal){
    htmlMarkup=`<div class="col-md-4 ">
  <img src="${meal.strMealThumb}" alt="" class="w-100 rounded-3">
  <h2>${meal.strMeal}</h2>
</div>
<div class="col-md-8">
  <h2>Instructions</h2>
  <p>${meal.strInstructions}</p>
  <h3>area:${meal.strArea}</h3>
  <h3>Category : ${meal.strCategory} </h3>
  <h3>Recipes: </h3>
  <ul class="d-flex">
    <li class="ms-3 bg-warning rounded-3 p-2">${meal.strIngredient1}</li>
    <li class="ms-3 bg-warning rounded-3 p-2">${meal.strIngredient2}</li>
    <li class="ms-3 bg-warning rounded-3 p-2">${meal.strIngredient3}</li>
    <li class="ms-3 bg-warning rounded-3 p-2">${meal.strIngredient4}</li>
    </ul>    
    <h3>tags: </h3>
    <button class="btn btn-success"><a href="${meal.strSource}">Source</a></button>
    <button class="btn btn-danger"><a href="${meal.strYoutube}">Youtube</a></button>
</div>`

detalsData.innerHTML=  htmlMarkup;
}
//Get meal By Category
async function getMealsByCategory(catName){
    spinner.classList.remove('d-none')
    try {
        let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${catName}`);
        let data = await res.json();
        displayMealsByCategory(data.meals);
    } catch(err){
        console.log(err);
    }finally{
        spinner.classList.add('d-none')
    }
}
//Display Meal By Category
function displayMealsByCategory(meals){
    let html = "";
    for(let i=0; i<20; i++){
        html += `
        <div class="p-2 col-md-3 meal-card" data-id="${meals[i].idMeal}">
            <div class="position-relative rounded-3 mycard p-0">
                <img src="${meals[i].strMealThumb}" class="card-img-top rounded-3">
                <div class="card-cover position-absolute top-0 start-0 end-0 bottom-0 d-flex align-items-center px-3 rounded-3">
                    <p class="fw-medium text-dark fs-4">${meals[i].strMeal}</p>
                </div>
            </div>
        </div>`;
    }
    categoriesData.innerHTML = html;
    rowData.classList.add("d-none");
    searchSection.classList.add("d-none");
    searchData.classList.add("d-none");
    areaData.classList.add("d-none");
    ingredientsData.classList.add("d-none");
    detalsData.classList.add("d-none");
    categoriesData.classList.remove("d-none"); 

    
    let cards = document.querySelectorAll('.meal-card');
    cards.forEach(card=>{
        card.addEventListener('click', function(){
            let id = this.dataset.id;
            showDetalsSection()
            getMealDetales(id);
        })
    })
}
//validate Form
function validateForm() {
    const nameRegex = /^[a-zA-Z]{3,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    const ageRegex = /^[1-9][0-9]?$/;
    const phoneRegex = /^01[0-9]{9}$/;
  
    const isNameValid = nameRegex.test(nameInput.value);
    const isEmailValid = emailRegex.test(emailInput.value);
    const isPasswordValid = passwordRegex.test(passwordInput.value);
    const isAgeValid = ageRegex.test(ageInput.value);
    const isPhoneValid = phoneRegex.test(phoneInput.value);
    const isRepasswordValid = passwordInput.value === repasswordInput.value && repasswordInput.value !== '';
  
    
    nameError.classList.toggle('d-none', isNameValid);
    emailError.classList.toggle('d-none', isEmailValid);
    passwordError.classList.toggle('d-none', isPasswordValid);
    ageError.classList.toggle('d-none', isAgeValid);
    phoneError.classList.toggle('d-none', isPhoneValid);
    repasswordError.classList.toggle('d-none', isRepasswordValid);
  

    submitBtn.disabled = !(isNameValid && isEmailValid && isPasswordValid && isAgeValid && isPhoneValid && isRepasswordValid);
  }
  
  [nameInput, emailInput, passwordInput, ageInput, phoneInput, repasswordInput].forEach(input => {
    input.addEventListener('input', validateForm);
  });
 

