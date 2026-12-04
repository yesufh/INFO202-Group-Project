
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

        // Retrieve live data from DummyJSON Recipes API
        $.ajax({
            url: "https://dummyjson.com/recipes/search",
            method: "GET",
            data: { q: mealName },
            dataType: "json",

            success: function (data) {

                if (!data.recipes || data.recipes.length === 0) {
                    $("#searchMessage").text(
                        "No recipes found. Try another meal name."
                    );
                    return;
                }

                $("#searchMessage").text(
                    data.recipes.length + " recipe(s) found."
                );

                $.each(data.recipes, function (index, meal) {

                    let ingredients = "";
                    let instructions = "";

                    $.each(meal.ingredients, function (i, ingredient) {
                        ingredients += "<li>" + ingredient + "</li>";
                    });

                    $.each(meal.instructions, function (i, instruction) {
                        instructions += "<li>" + instruction + "</li>";
                    });

                    // Create recipe cards
                    let card = `
                        <div class="col-md-6 col-lg-4">
                            <div class="card h-100 recipe-card">
                                <img src="${meal.image}"
                                     class="card-img-top"
                                     alt="${meal.name}">

                                <div class="card-body">
                                    <h4 class="card-title">
                                        ${meal.name}
                                    </h4>

                                    <p>
                                        <strong>Cuisine:</strong>
                                        ${meal.cuisine}
                                    </p>

                                    <p>
                                        <strong>Difficulty:</strong>
                                        ${meal.difficulty}
                                    </p>

                                    <p>
                                        <strong>Cooking Time:</strong>
                                        ${meal.cookTimeMinutes} minutes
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
                                        <ol>${instructions}</ol>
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
