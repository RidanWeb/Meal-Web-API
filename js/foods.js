document.getElementById("searchBtn").addEventListener("click", function (){
  const searchKey = document.getElementById("searchValue").value;

  if(!searchKey){

    alert("Search key required");

    return;
  }

  const wordProduct = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${searchKey}`)
      .then((res) => res.json())
      .then((data) => {

        if (!Array.isArray(data.meals)){
          document.getElementById("meals").innerHTML = `<h1 class="text-danger">No product found.</h1>`;
          return;
        }
        showMeals(data.meals);
      });
  };

  wordProduct();
});




const showMeals = (meals) => {

//   console.log(meals.strMeal);
  const mealDiv = document.getElementById("meals");
  mealDiv.innerHTML = "";

  console.log(meals);

  meals.forEach((meal) => {
    const cardDiv = document.createElement("div");

    cardDiv.classList.add("card", "mb-3");

    cardDiv.innerHTML = `

        <a onclick="getDetails('${meal.idMeal}')" >

            <img src=${meal.strMealThumb} class="card-img-top" alt="...">
            <div class="card-body text-center">
                <h4 class="card-title fs-5">${meal.strMeal}</h4>
                <h6>Ingredient:</h6>
            </div>
        
        </a>


        `;

    mealDiv.appendChild(cardDiv);
  });



};



const getDetails = (meal) =>{

    // console.log(meals);

  fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal}`)
    .then((res) => res.json())
    .then((data) => {

       showDetails(data.meals[0]);
    });
};



const showDetails = (x) =>{

  const detailsDiv = document.getElementById('details-card');
  detailsDiv.innerHTML = "";

  const div = document.createElement('div');

  div.classList.add("card");
  div.style.width = '15rem';

  div.innerHTML = `
  
    <img src=${x.strMealThumb} class="card-img-top h-50" alt="No details image">
    <div class="card-body">
      <h6 class="card-title">${x.strMeal}</h6>
       <ul>
            <li>${x.strIngredient1}</li>
            <li>${x.strIngredient2}</li>
            <li>${x.strIngredient3}</li>
            <li>${x.strIngredient4}</li>
            <li>${x.strIngredient5}</li>
            <li>${x.strIngredient6}</li>
            <li>${x.strIngredient7}</li>
            <li>${x.strIngredient8}</li>
            <li>${x.strIngredient9}</li>
        </ul>
      
    </div>
  `

  detailsDiv.appendChild(div);

}