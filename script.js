
$(document).ready(function () {

    // Handle recipe search
    $("#searchForm").submit(function (event) {
        event.preventDefault();

        let mealName = $("#searchInput").val().trim();

        $("#results").empty();

        if (mealName === "") {
            $("#searchMessage").text("Please enter a meal name.");
            return;
        }

        $("#searchMessage").text("Searching for recipes...");

        // Retrieve live data from TheMealDB API
        $.ajax({
            url: "https://www.themealdb.com/api/json/v1/1/search.php",
            method: "GET",
            data: { s: mealName },
            dataType: "json",

            success: function (data) {

                if (!data.meals) {
                    $("#searchMessage").text(
                        "No recipes found. Try another meal name."
                    );
                    return;
                }

                $("#searchMessage").text(
                    data.meals.length + " recipe(s) found."
                );

                $.each(data.meals, function (index, meal) {

                    let ingredients = "";

                    // Collect ingredients and measurements
                    for (let i = 1; i <= 20; i++) {
                        let ingredient = meal["strIngredient" + i];
                        let measure = meal["strMeasure" + i];

                        if (ingredient && ingredient.trim() !== "") {
                            ingredients += "<li>" +
                                (measure || "") + " " +
                                ingredient + "</li>";
                        }
                    }

                    // Create a recipe card
                    let card = `
                        <div class="col-md-6 col-lg-4">
                            <div class="card h-100 recipe-card">
                                <img src="${meal.strMealThumb}"
                                     class="card-img-top"
                                     alt="${meal.strMeal}">

                                <div class="card-body">
                                    <h4 class="card-title">
                                        ${meal.strMeal}
                                    </h4>

                                    <p>
                                        <strong>Category:</strong>
                                        ${meal.strCategory}
                                    </p>

                                    <p>
                                        <strong>Cuisine:</strong>
                                        ${meal.strArea}
                                    </p>

                                    <button class="btn btn-success"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#recipe${index}">
                                        View Recipe
                                    </button>

                                    <div class="collapse mt-3"
                                         id="recipe${index}">

                                        <h5>Ingredients</h5>
                                        <ul>${ingredients}</ul>

                                        <h5>Instructions</h5>
                                        <p>${meal.strInstructions}</p>

                                    </div>
                                </div>
                            </div>
                        </div>
                    `;

                    $("#results").append(card);
                });
            },

            error: function () {
                $("#searchMessage").text(
                    "Unable to load recipes. Please try again later."
                );
            }
        });
    });

    // Handle contact form
    $("#contactForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let message = $("#message").val().trim();

        if (name === "" || email === "" || message === "") {
            $("#contactMessage").text("Please complete all fields.");
            return;
        }

        $("#contactMessage").text(
            "Thank you, " + name +
            "! Your form has been completed successfully. " +
            "This demo does not send or store messages."
        );

        this.reset();
    });

});
