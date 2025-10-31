
# Table of contents
1. [Setup](#Setup)
2. [Running the application](#Running the application)
3. [Usage](#Usage)
4. [Database](#Database)

# Setup
- Clone the repository


- install project dependencies:
 ```js
 npm install
 ```
- This project uses postgresql database. The database connection should be configured in the app.module.ts file.

# Running the application
```js
npm run start
```

# Usage

The application offers following REST endpoints:
```
[POST]: localhost:3000/cocktails/create
```
which should be followed by the body with parameters for creation:
```
{
	name: "name",
	category: "category",
	instructions: "instructions",
	ingredients: "{[2,4], [4,2]}"
}
```
In the ingredients the first value should be the ingredient_id, and the second is value (in milliliter)

To get all of the cocktails:
```
[GET]: localhost:3000/cocktails
```
To get cocktail with the given id:
```
[GET]: localhost:3000/cocktails/{id}
```
To update a cocktail with given id:
```
[PATCH]: localhost:3000/cocktails/{id}
```
To delete a cocktail with a given id:
```
[DELETE]: localhost:3000/cocktails/{id}
```
It is the same for the ingredients endpoint; the body for the create endpoint should be:
```
{
    "name": "someName",
    "description": "someDescription",
    "isAlcohol": true,
    "image": "pathToImage"
}
```
# Database
Cocktail table:

![Cocktails Table screenshot](DatabaseImages/CocktailTable.png)

Ingredient table:

![Ingredients Table screenshot](DatabaseImages/IngredientTable.png)
