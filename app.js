
function getLifeStageInfo(species, ageYears) {

    if (species === "Dog") {

        if (ageYears < 1) {
            return {
                stage: "Puppy",
                meals: "3–4 meals/day",
                recommendation:
                    "Growth phase. Feed a high-quality puppy diet rich in protein, energy, calcium and phosphorus."
            };
        }

        if (ageYears <= 7) {
            return {
                stage: "Adult Dog",
                meals: "2 meals/day",
                recommendation:
                    "Maintain a balanced diet and regular exercise routine."
            };
        }

        return {
            stage: "Senior Dog",
            meals: "2 meals/day",
            recommendation:
                "Monitor body weight and joint health. Senior diets may be beneficial."
            };
    }

    if (species === "Cat") {

        if (ageYears < 1) {
            return {
                stage: "Kitten",
                meals: "3–4 meals/day",
                recommendation:
                    "Growth phase. Feed a nutrient-dense kitten diet with adequate protein."
            };
        }

        if (ageYears <= 10) {
            return {
                stage: "Adult Cat",
                meals: "2 meals/day",
                recommendation:
                    "Provide a balanced diet and adequate hydration."
            };
        }

        return {
            stage: "Senior Cat",
            meals: "2 meals/day",
            recommendation:
                "Monitor kidney health, hydration and body condition regularly."
            };
    }
}

const species = document.getElementById("species");
const dietType = document.getElementById("dietType");
const feedBrandBox =
document.getElementById("feedBrandBox");
const sex =
document.getElementById("sex");

const reproductive =
document.getElementById("reproductive");
function updateReproductiveOptions() {

    reproductive.innerHTML = "";

    if (sex.value === "Male") {

        reproductive.innerHTML = `
        <option>Intact</option>
        <option>Neutered</option>
        `;

    }

    else {

        reproductive.innerHTML = `
        <option>Intact</option>
        <option>Spayed</option>
        <option>Pregnant</option>
        <option>Lactating</option>
        `;

    }

}
updateReproductiveOptions();
function updatePetImage() {

    const petImage =
    document.getElementById("petImage");

    if (!petImage) return;

    petImage.src = "image/hero.png";

}

function updateDietOptions() {


const vegOption =
    Array.from(dietType.options)
    .find(opt => opt.value === "Vegetarian");

if (species.value === "Cat") {

    if (vegOption) {
        vegOption.style.display = "none";
    }

    if (dietType.value === "Vegetarian") {
        dietType.value = "Chicken Based";
    }

} else {

    if (vegOption) {
        vegOption.style.display = "";
    }

}



}

species.addEventListener("change", updateDietOptions);

updateDietOptions();
dietType.addEventListener(
    "change",
    updateFeedBrandVisibility
);

updateFeedBrandVisibility();
species.addEventListener(
    "change",
    updatePetImage
);
function updateFeedBrandVisibility() {

    const feedBrand =
    document.getElementById("feedBrand");

    if (dietType.value !== "Commercial Feed") {

        feedBrandBox.style.display = "none";
        return;

    }

    feedBrandBox.style.display = "block";

    if (species.value === "Dog") {

        feedBrand.innerHTML = `
        <option value="Pedigree">Pedigree</option>
        <option value="Drools">Drools</option>
        <option value="Royal Canin">Royal Canin</option>
        <option value="Farmina">Farmina</option>
        `;

    }

    else {

        feedBrand.innerHTML = `
        <option value="Whiskas">Whiskas</option>
        <option value="Me-O">Me-O</option>
        <option value="Royal Canin Cat">Royal Canin Cat</option>
        <option value="Farmina Cat">Farmina Cat</option>
        `;

    }

}

const breed = document.getElementById("breed");

function loadBreeds() {


breed.innerHTML = "";

let list = species.value === "Dog"
    ? dogBreeds
    : catBreeds;

list.forEach(item => {

    let option = document.createElement("option");

    option.value = item;
    option.textContent = item;

    breed.appendChild(option);

})

}

species.addEventListener("change", loadBreeds);
species.addEventListener(
    "change",
    updateFeedBrandVisibility
);

loadBreeds();
updatePetImage();
sex.addEventListener(
    "change",
    updateReproductiveOptions
);

updateReproductiveOptions();
 

const foods = {

    Chicken:{
        protein:27,
        fat:3,
        carbs:0,
        kcal:165
    },

    Fish:{
        protein:22,
        fat:5,
        carbs:0,
        kcal:140
    },

    Egg:{
        protein:13,
        fat:11,
        carbs:1,
        kcal:155
    },

    Curd:{
        protein:3.5,
        fat:3,
        carbs:4,
        kcal:61
    },

    Rice:{
        protein:2.7,
        fat:0.3,
        carbs:28,
        kcal:130
    },

    Pumpkin:{
        protein:1,
        fat:0.1,
        carbs:7,
        kcal:26
    },
    SweetPotato:{
    protein:1.6,
    fat:0.1,
    carbs:20,
    kcal:86
},

Oats:{
    protein:17,
    fat:7,
    carbs:66,
    kcal:389
},

    Paneer:{
        protein:18,
        fat:20,
        carbs:2,
        kcal:265
    },

    Soybean:{
        protein:18,
        fat:9,
        carbs:10,
        kcal:173
    },
    

};
function proteinToGrams(
    targetProtein,
    foodProtein
){

    return Math.round(
        (targetProtein / foodProtein) * 100
    );

}


function generatePlan () 

{

const weight = parseFloat(document.getElementById("weight").value);
const age = parseFloat(document.getElementById("age").value);
if (isNaN(age) || age <= 0) {
    alert("Please enter a valid age");
    return;
}

if (!weight) {
    alert("Enter weight");
    return;
}
if (species.value ==="Cat")
if (age < 0 || age > 20) {
    alert("Please enter a valid age (0–20 years)");
    return;
}

if (species.value ==="Dog")
if (age < 0 || age > 25) {
    alert("Please enter a valid age (0–25 years)");
    return;
}


if (species.value === "Dog") {

    if (weight < 0.5 || weight > 110) {
        alert("Dog weight must be between 0.5 and 110 kg");
        return;
    }

}

if (species.value === "Cat") {

    if (weight < 0.2 || weight > 15) {
        alert("Cat weight must be between 0.2 and 15 kg");
        return;
    }

}

const sex = document.getElementById("sex").value;
const activity = document.getElementById("activity").value;
const health = document.getElementById("health").value;
const bcs =
document.getElementById("bcs").value;
const dietType =
document.getElementById("dietType").value;
const feedBrandElement =
document.getElementById("feedBrand");

const feedBrand =
feedBrandElement ? feedBrandElement.value : "Pedigree";

let kcalPerGram = 3.5;

if (feedBrand === "Pedigree")
    kcalPerGram = 3.5;

if (feedBrand === "Drools")
    kcalPerGram = 3.8;

if (feedBrand === "Royal Canin")
    kcalPerGram = 4.0;

if (feedBrand === "Farmina")
    kcalPerGram = 4.1;

if (feedBrand === "Whiskas")
    kcalPerGram = 3.7;

if (feedBrand === "Me-O")
    kcalPerGram = 3.8;

const reproductive = document.getElementById("reproductive").value;



const rer = calculateRER(weight);
let stage = "Adult";

if (species.value === "Dog") {
    if (age < 1) {
        stage = "Puppy";
    } else if (age > 7) {
        stage = "Senior";
    }
} else {
    if (age < 1) {
        stage = "Kitten";
    } else if (age > 10) {
        stage = "Senior";
    }
}

let mer = rer;
if (species.value === "Dog") {

    if (stage === "Puppy") {
        mer = rer * 3.0;
    }

    else if (stage === "Adult") {
        mer = rer * 1.8;
    }

    else if (stage === "Senior") {
        mer = rer * 1.4;
    }

}

if (species.value === "Cat") {

    if (stage === "Kitten") {
        mer = rer * 2.5;
    }

    else if (stage === "Adult") {
        mer = rer * 1.4;
    }

    else if (stage === "Senior") {
        mer = rer * 1.2;
    }

}

if (reproductive === "Neutered") {
    mer = rer * 0.9;
}

if (reproductive === "Pregnant") {
    mer = rer * 1.2;
}

if (reproductive === "Lactating") {
    mer = rer * 1.8;
}
if (activity === "Low") {
    mer = mer * 0.9;
}

if (activity === "Moderate") {
    mer = mer * 1.0;
}

if (activity === "High") {
    mer = mer * 1.2;
}

const breedModifier =
breedModifiers[breed.value] || 1.0;

mer = mer * breedModifier;
if (health === "Weight Loss required") {
mer = mer * 0.85;
}

if (health === "Weight Gain required") {
mer = mer * 1.15;
}

if (health === "CKD") {
mer = mer * 0.95;
}

if (health === "Liver Disease") {
mer = mer * 1.05;
}
if (bcs === "Underweight") {
    mer = mer * 1.15;
}

if (bcs === "Overweight") {
    mer = mer * 0.90;
}

if (bcs === "Obese") {
    mer = mer * 0.80;
}


let feedingFrequency = "";

if (species.value === "Dog") {


if (stage === "Puppy") {

    if (age < 0.5) {
        feedingFrequency = "4 meals/day";
    } else {
        feedingFrequency = "3 meals/day";
    }

} else {

    feedingFrequency = "2 meals/day";

}


}

if (species.value === "Cat") {


if (stage === "Kitten") {
    feedingFrequency = "4 meals/day";
} else {
    feedingFrequency = "2 meals/day";
}


}
let feedingSchedule = "";

if (species.value === "Dog") {

    if (age < 0.5) {
        feedingSchedule =
        "Morning 7 AM, Noon 12 PM, Evening 5 PM, Night 9 PM";
    }

    else if (age < 1) {
        feedingSchedule =
        "Morning 7 AM, Afternoon 2 PM, Night 8 PM";
    }

    else {
        feedingSchedule =
        "Morning 8 AM, Evening 7 PM";
    }

}

if (species.value === "Cat") {

    if (age < 1) {
        feedingSchedule =
        "Morning 7 AM, Noon 12 PM, Evening 5 PM, Night 9 PM";
    }

    else {
        feedingSchedule =
        "Morning 8 AM, Evening 7 PM";
    }

}
 

let protein;
let fat;
let carbs;

if (species.value === "Cat") {

    protein = Math.round((mer * 0.50) / 4);

    fat = Math.round((mer * 0.40) / 9);

    carbs = Math.round((mer * 0.10) / 4);

}

else {

    protein = Math.round((mer * 0.30) / 4);

    fat = Math.round((mer * 0.20) / 9);

    carbs = Math.round((mer * 0.50) / 4);

}

   

if (health === "CKD") {

    chickenProtein = protein * 0.50;

    eggProtein = protein * 0.40;

    curdProtein = protein * 0.10;


}

if (health === "Weight Loss required") {

    protein = Math.round(protein * 1.15);

    carbs = Math.round(carbs * 0.85);

}

if (health === "Weight Gain required") {

    protein = Math.round(protein * 1.10);

    carbs = Math.round(carbs * 1.15);

}

if (health === "Liver Disease") {

    protein = Math.round(protein * 0.90);

}
const water = Math.round(weight * 60);
let hydrationNote = "";

if (health === "CKD") {
    hydrationNote =
    "Ensure  access to fresh water. water intake depend on the stage of ckd.";
}

else if (reproductive === "Lactating") {
    hydrationNote =
    "Water requirement is increased during lactation.";
}

else if (activity === "High") {
    hydrationNote =
    "High activity level may increase daily water requirements.";
}

else {
    hydrationNote =
    "Provide clean fresh water at all times.";
}
let nrcNote = "";

if (species.value === "Cat") {

    nrcNote =
    "Cats require a high-protein, low-carbohydrate diet. Animal protein should form the major portion of the diet.";

} else {

    nrcNote =
    "Dogs require balanced protein, fat and carbohydrate intake according to life stage and activity level.";

}
const today =
new Date().toLocaleDateString(); 

let healthNote = "";
if (health === "Healthy") {
    healthNote = "Balanced diet, fresh water and regular exercise recommended.";
}

if (health === "CKD") {
healthNote = "Low phosphorus, moderate protein diet recommended.";
}

if (health === "Liver Disease") {
healthNote = "Highly digestible protein and frequent feeding recommended.Acute diffuse liver disease: High carbohydrate diet with high biological value protein recommended. Chronic diffuse liver disease: Avoid high fat and high protein diets; provide moderate highly digestible protein.";
}

if (health === "Weight Loss required") {
healthNote =
"Goal: Controlled weight reduction. Calorie restriction and regular exercise recommended.";
}

if (health === "Weight Gain required") {
healthNote =
"Goal: Healthy weight gain. Higher calorie density diet and regular weight monitoring recommended.";
}
let speciesNote = "";

if (species.value === "Cat") {


speciesNote =
"Cats are obligate carnivores. High-quality animal protein and taurine are essential.";


}
let breedWeightWarning = "";

if (age >= 1) {

    const range =
    breedWeightRanges[breed.value];

    if (range) {

        if (weight < range.min) {

            breedWeightWarning =
            `⚠ Typical adult weight range for ${breed.value} is ${range.min}-${range.max} kg. Current weight appears below the typical range.`;

        }

        else if (weight > range.max) {

            breedWeightWarning =
            `⚠ Typical adult weight range for ${breed.value} is ${range.min}-${range.max} kg. Current weight appears above the typical range.`;

        }

        else {

            breedWeightWarning =
            `✅ Weight falls within the typical adult breed range (${range.min}-${range.max} kg).`;

        }

    }

}
else {

    breedWeightWarning =
    "🐾 Weight assessment is not available for puppies and kittens due to growth-related variation.";

}
let breedNote = "";

if (breed.value === "Labrador Retriever") {
    breedNote = "Prone to obesity. Monitor calorie intake and maintain regular exercise.";
}

if (breed.value === "German Shepherd") {
    breedNote = "Monitor hip and joint health. Maintain ideal body condition.";
}

if (breed.value === "Golden Retriever") {
    breedNote = "Prone to obesity and joint disorders. Regular exercise recommended.";
}

if (breed.value === "Beagle") {
    breedNote = "Highly food motivated. Monitor body weight carefully.";
}

if (breed.value === "Persian") {
    breedNote = "Encourage water intake and regular grooming.";
}

if (breed.value === "Maine Coon") {
    breedNote = "Monitor growth and cardiac health.";
}
    
if (breed.value === "Indian Domestic cat") {
    breedNote =
    "Generally hardy and adaptable. Maintain balanced nutrition, vaccination and parasite control.";
}

let clinicalAlert = "";

if (health === "CKD") {
    clinicalAlert =
    "Low phosphorus diet recommended. Maintain hydration and monitor kidney function regularly.";
}

if (health === "Liver Disease") {
    clinicalAlert =
    "Provide highly digestible diet. Monitor liver parameters and avoid excessive fat intake.";
}

if (health === "Weight Loss required") {
healthNote =
"Goal: Controlled weight reduction. Calorie restriction and regular exercise recommended.";
}

if (health === "Weight Gain Required") {
healthNote =
"Goal: Healthy weight gain. Higher calorie density diet and regular weight monitoring recommended.";
}

if (health === "Healthy") {
    clinicalAlert =
    "Continue balanced nutrition, regular exercise and preventive healthcare.";
}
let ckdNotes = "";

if (health === "CKD") {

    ckdNotes = `

✓ Moderate high-quality protein

✓ Restricted phosphorus

✓ Increased hydration

✓ Omega-3 supplementation

✓ Regular renal monitoring

`;

}
let nutritionScore = 100;

if (bcs === "Underweight") {
    nutritionScore -= 5;
}

if (bcs === "Overweight") {
    nutritionScore -= 10;
}

if (bcs === "Obese") {
    nutritionScore -= 20;
}

if (health === "CKD") {
    nutritionScore -= 15;
}

if (health === "Liver Disease") {
    nutritionScore -= 15;
}

if (health === "Weight Loss required") {
    nutritionScore -= 10;
}

if (health === "Weight Gain required") {
    nutritionScore -= 5;
}
let bcsNote = "";

if (bcs === "Underweight") {
    bcsNote =
    "Increase calorie intake gradually and monitor weight gain.";
}

if (bcs === "Ideal") {
    bcsNote =
    "Maintain current nutrition and activity level.";
}

if (bcs === "Overweight") {
    bcsNote =
    "Reduce calorie intake and increase exercise.";
}

if (bcs === "Obese") {
    bcsNote =
    "Structured weight reduction program recommended.";
}
let proteinFactor = 1;

if(health === "CKD"){
    proteinFactor = 0.75;
}

if(health === "Liver Disease"){
    proteinFactor = 0.85;
}

if(health === "Weight Gain required"){
    proteinFactor = 1.15;
}

if(health === "Weight Loss required"){
    proteinFactor = 0.90;
}



let dietPlan = "";

if (dietType === "Chicken Based") {

if (species.value === "Cat") {

dietPlan = `
Chicken:
${Math.round((protein * proteinFactor)/0.27)} g/day
Boiled Egg: ${Math.max(0.5, (weight / 8).toFixed(1))} egg/day<br>
Commercial Cat Food (Optional): ${Math.round(weight * 4)} g/day<br>

<hr>

<b>Optional Foods</b><br>
Pumpkin: ${Math.round(weight)} g/day<br>

⚠ Cats are obligate carnivores. Animal protein should form the major portion of the diet.
`;

} else {

let chickenProtein = protein * 0.70;
let eggProtein = protein * 0.25;
let curdProtein = protein * 0.05;

if (health === "CKD") {

    chickenProtein = protein * 0.50;

    eggProtein = protein * 0.40;

    curdProtein = protein * 0.10;

}
const chickenGrams =
Math.round((chickenProtein / 27) * 100);

const curdGrams =
Math.round((curdProtein / 3.5) * 100);

const eggGrams =
Math.round((eggProtein / 13) * 100);

const eggsPerDay =
Math.max(1, Math.ceil(eggGrams / 50));

const riceCarbs = carbs * 0.50;
const sweetPotatoCarbs = carbs * 0.30;
const oatsCarbs = carbs * 0.15;
const pumpkinCarbs = carbs * 0.05;

const riceGrams =
Math.round((riceCarbs / foods.Rice.carbs) * 100);

const sweetPotatoGrams =
Math.round((sweetPotatoCarbs / foods.SweetPotato.carbs) * 100);

const oatsGrams =
Math.round((oatsCarbs / foods.Oats.carbs) * 100);

const pumpkinGrams =
Math.min(
50,
Math.round((pumpkinCarbs / foods.Pumpkin.carbs) * 100)
);
dietPlan = `

<h4>🐔 Protein Sources</h4>

Chicken: ${chickenGrams} g/day<br>

Eggs: ${eggsPerDay}/day<br>

Curd: ${curdGrams} g/day<br>

<hr>

<h4>🍚 Carbohydrate Sources</h4>

Rice: ${riceGrams} g/day<br>

SweetPotato: ${sweetPotatoGrams} g/day<br>

Oats: ${oatsGrams} g/day<br>

Pumpkin: ${pumpkinGrams} g/day<br>
<hr>

<h4>🐟 Fat Source</h4>

Fish Oil (Optional): 5 ml/day

`;

}

}

if (dietType === "Fish Based") {

    if (species.value === "Cat") {

        dietPlan = `
Fish:
${Math.round((protein * proteinFactor)/0.22)} g/day<br>

Boiled Eggs:
${Math.max(1, Math.round(weight / 5))}/day<br>

Commercial Cat Food (Optional):
${Math.round(weight * 4)} g/day<br>

<hr>

<b>Optional Foods</b><br>

Pumpkin:
${Math.min(30, Math.round(weight))} g/day<br>

⚠ Cats are obligate carnivores. Animal protein should form the major portion of the diet.
`;

    }

    else {

        let fishProtein = protein * 0.70;
let eggProtein = protein * 0.25;
let curdProtein = protein * 0.05;

if (health === "CKD") {

    fishProtein = protein * 0.50;

    eggProtein = protein * 0.40;

    curdProtein = protein * 0.10;

}
        const fishGrams =
        Math.round((fishProtein / 22) * 100);

        const curdGrams =
        Math.round((curdProtein / 3.5) * 100);

        const eggGrams =
        Math.round((eggProtein / 13) * 100);

        const eggsPerDay =
        Math.max(1, Math.ceil(eggGrams / 50));

        const riceCarbs = carbs * 0.50;
const sweetPotatoCarbs = carbs * 0.30;
const oatsCarbs = carbs * 0.15;
const pumpkinCarbs = carbs * 0.05;

const riceGrams =
Math.round((riceCarbs / foods.Rice.carbs) * 100);

const sweetPotatoGrams =
Math.round((sweetPotatoCarbs / foods.SweetPotato.carbs) * 100);

const oatsGrams =
Math.round((oatsCarbs / foods.Oats.carbs) * 100);

const pumpkinGrams =
Math.min(
50,
Math.round((pumpkinCarbs / foods.Pumpkin.carbs) * 100)
);

        dietPlan = `

<h4>🐟 Protein Sources</h4>

Fish: ${fishGrams} g/day<br>

Eggs: ${eggsPerDay}/day<br>

Curd: ${curdGrams} g/day<br>

<hr>

<h4>🍚 Carbohydrate Sources</h4>

Rice: ${riceGrams} g/day<br>
Sweet Potato: ${sweetPotatoGrams} g/day<br>
Oats: ${oatsGrams} g/day<br>
Pumpkin: ${pumpkinGrams} g/day<br>
<hr>

<h4>🐟 Fat Source</h4>

Fish Oil (Optional): 5 ml/day

`;

    }

}

if (dietType === "Egg Based") {

    if (species.value === "Cat") {

        dietPlan = `
Boiled Eggs:
${Math.max(1, Math.round(weight / 3))}/day<br>

Chicken:
${Math.round((protein * proteinFactor)/0.27)} g/day<br>

Commercial Cat Food (Optional):
${Math.round(weight * 4)} g/day<br>

<hr>

<b>Optional Foods</b><br>

Pumpkin:
${Math.min(30, Math.round(weight))} g/day<br>

⚠ Eggs should always be cooked before feeding.
`;

    }

    else {

        let eggProtein = protein * 0.60;
let chickenProtein = protein * 0.30;
let curdProtein = protein * 0.10;

if (health === "CKD") {

    eggProtein = protein * 0.70;

    chickenProtein = protein * 0.20;

    curdProtein = protein * 0.10;

}
        const eggGrams =
        Math.round((eggProtein / 13) * 100);

        const eggsPerDay =
        Math.max(1, Math.ceil(eggGrams / 50));

        const chickenGrams =
        Math.round((chickenProtein / 27) * 100);

        const curdGrams =
        Math.round((curdProtein / 3.5) * 100);

        const riceCarbs = carbs * 0.50;
const sweetPotatoCarbs = carbs * 0.30;
const oatsCarbs = carbs * 0.15;
const pumpkinCarbs = carbs * 0.05;

const riceGrams =
Math.round((riceCarbs / foods.Rice.carbs) * 100);

const sweetPotatoGrams =
Math.round((sweetPotatoCarbs / foods.SweetPotato.carbs) * 100);

const oatsGrams =
Math.round((oatsCarbs / foods.Oats.carbs) * 100);

const pumpkinGrams =
Math.min(
    50,
    Math.round((pumpkinCarbs / foods.Pumpkin.carbs) * 100)
);

        dietPlan = `

<h4>🥚 Protein Sources</h4>

Eggs: ${eggsPerDay}/day<br>

Chicken: ${chickenGrams} g/day<br>

Curd: ${curdGrams} g/day<br>

<hr>

<h4>🍚 Carbohydrate Sources</h4>

Rice: ${riceGrams} g/day<br>

Sweet Potato: ${sweetPotatoGrams} g/day<br>

Oats: ${oatsGrams} g/day<br>

Pumpkin: ${pumpkinGrams} g/day<br>
<hr>

<h4>🥚 Fat Sources</h4>

Egg Yolk Contribution Included<br>

Fish Oil (Optional): 5 ml/day

`;

    }

}
if (dietType === "Vegetarian") {

   let soybeanProtein = protein * 0.50;
let paneerProtein = protein * 0.35;
let curdProtein = protein * 0.15;

if (health === "CKD") {

    soybeanProtein = protein * 0.35;

    paneerProtein = protein * 0.45;

    curdProtein = protein * 0.20;

}

    const soybeanGrams =
    Math.round((soybeanProtein / 18) * 100);

    const paneerGrams =
    Math.round((paneerProtein / 18) * 100);

    const curdGrams =
    Math.round((curdProtein / 3.5) * 100);

    const riceCarbs = carbs * 0.50;
const sweetPotatoCarbs = carbs * 0.30;
const oatsCarbs = carbs * 0.15;
const pumpkinCarbs = carbs * 0.05;

const riceGrams =
Math.round((riceCarbs / foods.Rice.carbs) * 100);

const sweetPotatoGrams =
Math.round((sweetPotatoCarbs / foods.SweetPotato.carbs) * 100);

const oatsGrams =
Math.round((oatsCarbs / foods.Oats.carbs) * 100);

const pumpkinGrams =
Math.min(
    50,
    Math.round((pumpkinCarbs / foods.Pumpkin.carbs) * 100)
);

    dietPlan = `

<h4>🌱 Protein Sources</h4>

Soybean: ${soybeanGrams} g/day<br>

Paneer: ${paneerGrams} g/day<br>

Curd: ${curdGrams} g/day<br>

<hr>

<h4>🍚 Carbohydrate Sources</h4>

Rice: ${riceGrams} g/day<br>

Sweet Potato: ${sweetPotatoGrams} g/day<br>

Oats: ${oatsGrams} g/day<br>

Pumpkin: ${pumpkinGrams} g/day<br>

<hr>

<h4>🧀 Fat Sources</h4>

Paneer and Soybean contribute dietary fats.<br>

Psyllium Husk (Optional): 2-5 g/day

`;

}
if (dietType === "Commercial Feed") {

    const feed = Math.round(mer / kcalPerGram);
    const monthlyFeed =
((feed * 30) / 1000).toFixed(1);

    if (feedingFrequency === "4 meals/day") {

        const meal = Math.round(feed / 4);

        dietPlan = `
        Commercial Feed: ${feed} g/day<br>
        Meal 1: ${meal} g<br>
        Meal 2: ${meal} g<br>
        Meal 3: ${meal} g<br>
        Meal 4: ${meal} g<br>
        Water: ${water} ml/day
        `;

    }

    else if (feedingFrequency === "3 meals/day") {

        const meal = Math.round(feed / 3);

        dietPlan = `
        Commercial Feed: ${feed} g/day<br>
        Meal 1: ${meal} g<br>
        Meal 2: ${meal} g<br>
        Meal 3: ${meal} g<br>
        Water: ${water} ml/day
        `;

    }

    else {

        const morning = Math.round(feed / 2);
        const evening = feed - morning;

        dietPlan = `
        Commercial Feed: ${feed} g/day<br>
        Brand: ${feedBrand}<br>
Monthly Feed Requirement: ${monthlyFeed} kg/month<br>
        Morning Feeding: ${morning} g<br>
        Evening Feeding: ${evening} g<br>
        Water: ${water} ml/day
        `;

    }
   
}






document.getElementById("results").innerHTML = `
    <div class="result-card">
        <div style="
background:#d4edda;
color:#155724;
padding:10px;
border-radius:8px;
margin-bottom:15px;
font-weight:bold;
">
✅ Nutrition Plan Generated Successfully
</div>

<h2>Nutrition Report</h2>
        <p><b>⭐ Nutrition Score:</b> ${nutritionScore}/100</p>
        <p><b>Generated On:</b> ${today}</p>
        <p><b>Breed:</b> ${breed.value}</p>
        <p><b>Life Stage:</b> ${stage}</p>
        <p><b>Recommended Meals:</b> ${getLifeStageInfo(species.value, age).meals}</p>

<p><b>Stage Advice:</b> ${getLifeStageInfo(species.value, age).recommendation}</p>
        <p><b>Age:</b> ${age}</p>
        <p><b>Debug Feeding:</b> ${feedingFrequency}</p>
        <p><b>Sex:</b> ${sex}</p>
        <p><b>Reproductive Status:</b> ${reproductive}</p>
        <p><b>Activity:</b> ${activity}</p>
        <p><b>Health:</b> ${health}</p>
        <p><b>Body Condition:</b> ${bcs}</p>
        <p><b>Diet Type:</b> ${dietType}</p>
        

        <hr>
        <p><b>Feeding Frequency:</b> ${feedingFrequency}</p>
        <p><b>Feeding Schedule:</b> ${feedingSchedule}</p>

        <details class="report-section">

<summary>📊 Energy & Nutrition</summary>

<p><b>RER:</b> ${Math.round(rer)} kcal/day</p>

<p><b>Energy Requirement:</b> ${Math.round(mer)} kcal/day</p>

<p><b>Protein:</b> ${protein} g/day</p>

<p><b>Fat:</b> ${fat} g/day</p>

<p><b>Carbohydrates:</b> ${carbs} g/day</p>

</details>
<h3>📚 NRC Nutrition Guidelines</h3>

<p><b>Recommended Protein:</b> ${protein} g/day</p>

<p><b>Recommended Fat:</b> ${fat} g/day</p>

<details class="report-section">

<summary>📚 NRC Guidelines</summary>

<p><b>Recommended Protein:</b> ${protein} g/day</p>

<p><b>Recommended Fat:</b> ${fat} g/day</p>

<p><b>NRC Note:</b> ${nrcNote}</p>

</details>
<details class="report-section">

<summary>💧 Hydration</summary>

<p><b>Water:</b> ${water} ml/day</p>

<p><b>Hydration Advice:</b> ${hydrationNote}</p>

</details>

<details class="report-section" open>

<summary>🥗 Diet Plan</summary>

<p>${dietPlan}</p>

</details>
<p><b>Species Note:</b> ${speciesNote}</p>
<p><b>Breed Note:</b> ${breedNote}</p>
<p><b>Breed Weight Assessment:</b> ${breedWeightWarning}</p>
<hr>

<details class="report-section">

<summary>🩺 Clinical Recommendations</summary>

<p>${clinicalAlert}</p>

</details>
${health === "CKD" ?

`<hr>

<h3>🩺 CKD Dietary Notes</h3>

<p>${ckdNotes}</p>`

: ""}
<hr>

<details class="report-section">

<summary>📊 Body Condition Advice</summary>

<p>${bcsNote}</p>

</details>





    </div>
    
    
`;
document.getElementById("results")
.scrollIntoView({
    behavior: "smooth"
});

document.getElementById("pdfBtn").style.display = "block";
}
async function downloadPDF() {


const { jsPDF } = window.jspdf;

const doc = new jsPDF();

const report =
document.getElementById("results").innerText;

doc.text(report, 10, 10);

doc.save("NutriVet_Report.pdf");


}
function scrollToCalculator() {

    document.querySelector(".card")
    .scrollIntoView({
        behavior: "smooth"
    });

}
function openNutrition() {

    document
    .getElementById("nutritionSection")
    .style.display = "block";

    document
    .getElementById("nutritionSection")
    .scrollIntoView({
        behavior: "smooth"

    });

}

function openVaccine() {

    document.querySelector(".container").style.display = "none";

    document.getElementById("vaccinePage").style.display = "block";

}

function goHome() {

    document.querySelector(".container").style.display = "block";

    document.getElementById("vaccinePage").style.display = "none";

}
function showSchedule() {

    const species =
    document.getElementById("vaccineSpecies").value;

    let html = "";

    if (species === "Dog") {

        html = `
        <div class="result-card">

        <h3>💉 Dog Vaccination Schedule</h3>

        <p>6–8 Weeks → DHPPi (1st Dose)</p>

        <p>10–12 Weeks → Booster</p>

        <p>14–16 Weeks → Final Booster</p>

        <p>12 Weeks or Older → Rabies</p>

        <hr>
        

<p style="font-size:14px;color:#666;">

📚 Note: Some vaccination protocols may
include Leptospirosis (DHPPiL) depending on
geographic location, lifestyle, and veterinary
recommendations.

</p>

        <h3>🪱 Deworming Schedule</h3>

        <p>0–12 Weeks → Every 2 Weeks</p>

        <p>3–6 Months → Monthly</p>

        <p>Above 6 Months → Every 3 Months</p>

        <hr>

        <p>
        📚 Based on WSAVA & ESCCAP Guidelines
        </p>

        </div>
        `;

    }

    else {

        html = `
        <div class="result-card">

        <h3>💉 Cat Vaccination Schedule</h3>

        <p>6–8 Weeks → FVRCP (1st Dose)</p>

        <p>10–12 Weeks → Booster</p>

        <p>14–16 Weeks → Final Booster</p>

        <p>12 Weeks or Older → Rabies</p>

        <hr>

        <h3>🪱 Deworming Schedule</h3>

        <p>0–12 Weeks → Every 2 Weeks</p>

        <p>3–6 Months → Monthly</p>

        <p>Above 6 Months → Every 3 Months</p>

        <hr>

        <p>
        📚 Based on WSAVA & ESCCAP Guidelines
        </p>

        </div>
        `;

    }

    document.getElementById(
        "scheduleResult"
    ).innerHTML = html;

}
function openDrugLibrary() {

    document.querySelector(".container").style.display = "none";

    document.getElementById("drugPage").style.display = "block";

}

function goHomeDrug() {

    document.querySelector(".container").style.display = "block";

    document.getElementById("drugPage").style.display = "none";

}
function showAntibiotics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🦠 Antibiotics</h3>

    <button onclick="showBetaLactams()">
        Beta Lactams
    </button>

   <button onclick="showAminoglycosides()">
    Aminoglycosides
</button>

    <button onclick="showTetracyclines()">
    Tetracyclines
</button>

    <button onclick="showFluoroquinolones()">
    Fluoroquinolones
</button>

  <button onclick="showMacrolides()">
    Macrolides
</button>

   <button onclick="showSulfonamides()">
    Sulfonamides
</button>
<button onclick="showLincosamides()">
    Lincosamides
</button>

<button onclick="showPhenicols()">
    Phenicols
</button>

<button onclick="showNitroimidazoles()">
    Nitroimidazoles
</button>
<button onclick="showPolymyxins()">
    Polymyxins
</button>






    `;

}
function showBetaLactams() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🦠 Beta Lactams</h3>

    <button onclick="showPenicillins()">
        Penicillins
    </button>

   <button onclick="showCephalosporins()">
    Cephalosporins
</button>

      <button onclick="showCarbapenems()">
        Carbapenems
    </button>

    <button onclick="showMonobactams()">
        Monobactams
    </button>

    `;

}
function showPenicillins() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Penicillins</h3>

    <button onclick="showDrug('Penicillin G')">
        Penicillin G
    </button>

    <button onclick="showDrug('Amoxicillin')">
        Amoxicillin
    </button>

    <button onclick="showDrug('Ampicillin')">
        Ampicillin
    </button>

    <button onclick="showDrug('Amoxicillin + Clavulanate')">
        Amoxicillin + Clavulanate
    </button>
    <button onclick="showDrug('Amoxicillin + Sulbactam')">
    Amoxicillin + Sulbactam
</button>

<button onclick="showDrug('Ampicillin + Sulbactam')">
    Ampicillin + Sulbactam
</button>

<button onclick="showDrug('Piperacillin + Tazobactam')">
    Piperacillin + Tazobactam
</button>

<button onclick="showDrug('Ticarcillin + Clavulanate')">
    Ticarcillin + Clavulanate
</button>

    `;

}


function showAmoxicillin() {

    document.getElementById("drugResult").innerHTML = `

    <div class="result-card">

    <h3>💊 Amoxicillin</h3>

    <p><b>Class:</b> Penicillin</p>

    <p><b>Dog Dose:</b> Data Coming Soon</p>

    <p><b>Cat Dose:</b> Data Coming Soon</p>

    <p><b>Route:</b> PO</p>

    <p><b>Frequency:</b> BID</p>

    <p><b>Uses:</b>
    Skin infections,
    Respiratory infections,
    Urinary tract infections
    </p>

    </div>

    `;

}

function showDrug(drugName) {

    const drug = drugs[drugName];

    document.getElementById("drugResult").innerHTML = `

    <div class="result-card">

        <h2>💊 ${drugName}</h2>

        <p><b>Class:</b> ${drug.class}</p>

        <p><b>Dog Dose:</b> ${drug.dogDose}</p>

        <p><b>Cat Dose:</b> ${drug.catDose}</p>

        <p><b>Route:</b> ${drug.route}</p>

        <p><b>Frequency:</b> ${drug.frequency}</p>

        <hr>

        <p><b>Uses:</b> ${drug.uses || "Coming Soon"}</p>

        <p><b>Side Effects:</b> ${drug.sideEffects || "Coming Soon"}</p>

        <p><b>Contraindications:</b> ${drug.contraindications || "Coming Soon"}</p>

        <p><b>Brands:</b> ${(drug.brands && drug.brands.length > 0)
        ? drug.brands.join(", ")
        : "Coming Soon"}</p>

        <p><b>Source:</b> ${drug.source || "Coming Soon"}</p>

    </div>

    `;

    // Smooth auto scroll to drug details
    setTimeout(() => {

        document.getElementById("drugResult").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);

}


function showCephalosporins() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Cephalosporins</h3>

    <button onclick="showDrug('Cefalexin')">
        Cefalexin
    </button>

    <button onclick="showDrug('Cefadroxil')">
        Cefadroxil
    </button>

    <button onclick="showDrug('Cefotaxime')">
        Cefotaxime
    </button>

    <button onclick="showDrug('Ceftriaxone')">
        Ceftriaxone
    </button>

    <button onclick="showDrug('Cefpodoxime')">
        Cefpodoxime
    </button>

    <button onclick="showDrug('Cefovecin')">
        Cefovecin
    </button>
    <button onclick="showDrug('Ceftriaxone + Sulbactam')">
    Ceftriaxone + Sulbactam
</button>

<button onclick="showDrug('Cefoperazone + Sulbactam')">
    Cefoperazone + Sulbactam
</button>

<button onclick="showDrug('Cefepime + Tazobactam')">
    Cefepime + Tazobactam
</button>

    `;

}
function showAminoglycosides() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Aminoglycosides</h3>

    <button onclick="showDrug('Gentamicin')">
        Gentamicin
    </button>

    <button onclick="showDrug('Amikacin')">
        Amikacin
    </button>

    <button onclick="showDrug('Neomycin')">
        Neomycin
    </button>

    <button onclick="showDrug('Streptomycin')">
        Streptomycin
    </button>
    <button onclick="showDrug('Tobramycin')">
    Tobramycin
</button>

<button onclick="showDrug('Kanamycin')">
    Kanamycin
</button>

<button onclick="showDrug('Paromomycin')">
    Paromomycin
</button>
    

    `;

}
function showTetracyclines() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Tetracyclines</h3>

    <button onclick="showDrug('Doxycycline')">
        Doxycycline
    </button>

    <button onclick="showDrug('Oxytetracycline')">
        Oxytetracycline
    </button>

    <button onclick="showDrug('Tetracycline')">
        Tetracycline
    </button>

    <button onclick="showDrug('Minocycline')">
        Minocycline
    </button>
    <button onclick="showDrug('Demeclocycline')">
    Demeclocycline
</button>

<button onclick="showDrug('Chlortetracycline')">
    Chlortetracycline
</button>

    `;

}
function showFluoroquinolones() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Fluoroquinolones</h3>

    <button onclick="showDrug('Enrofloxacin')">
        Enrofloxacin
    </button>

    <button onclick="showDrug('Marbofloxacin')">
        Marbofloxacin
    </button>

    <button onclick="showDrug('Orbifloxacin')">
        Orbifloxacin
    </button>

    <button onclick="showDrug('Pradofloxacin')">
        Pradofloxacin
    </button>

    <button onclick="showDrug('Ciprofloxacin')">
        Ciprofloxacin
    </button>
    <button onclick="showDrug('Levofloxacin')">
    Levofloxacin
</button>

<button onclick="showDrug('Ofloxacin')">
    Ofloxacin
</button>

<button onclick="showDrug('Danofloxacin')">
    Danofloxacin
</button>

<button onclick="showDrug('Difloxacin')">
    Difloxacin
</button>

    `;

}
function showMacrolides() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Macrolides</h3>

    <button onclick="showDrug('Azithromycin')">
        Azithromycin
    </button>

    <button onclick="showDrug('Erythromycin')">
        Erythromycin
    </button>

    <button onclick="showDrug('Clarithromycin')">
        Clarithromycin
    </button>

    <button onclick="showDrug('Tylosin')">
        Tylosin
    </button>

    <button onclick="showDrug('Tulathromycin')">
        Tulathromycin
    </button>
    <button onclick="showDrug('Spiramycin')">
    Spiramycin
</button>

<button onclick="showDrug('Tilmicosin')">
    Tilmicosin
</button>

<button onclick="showDrug('Gamithromycin')">
    Gamithromycin
</button>

    `;

}
function showSulfonamides() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Sulfonamides</h3>

    <button onclick="showDrug('Trimethoprim-Sulfamethoxazole')">
        Trimethoprim-Sulfamethoxazole
    </button>

    <button onclick="showDrug('Trimethoprim-Sulfadiazine')">
        Trimethoprim-Sulfadiazine
    </button>

    <button onclick="showDrug('Sulfadimethoxine')">
        Sulfadimethoxine
    </button>

    `;

}
function showLincosamides() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Lincosamides</h3>

    <button onclick="showDrug('Clindamycin')">
        Clindamycin
    </button>

    <button onclick="showDrug('Lincomycin')">
        Lincomycin
    </button>

    `;

}
function showPhenicols() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Phenicols</h3>

    <button onclick="showDrug('Chloramphenicol')">
        Chloramphenicol
    </button>

    <button onclick="showDrug('Florfenicol')">
        Florfenicol
    </button>

    `;

}
function showNitroimidazoles() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Nitroimidazoles</h3>

    <button onclick="showDrug('Metronidazole')">
        Metronidazole
    </button>

    <button onclick="showDrug('Ronidazole')">
        Ronidazole
    </button>

    `;

}
function showPolymyxins() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Polymyxins</h3>

    <button onclick="showDrug('Polymyxin B')">
        Polymyxin B
    </button>

    <button onclick="showDrug('Colistin')">
        Colistin
    </button>

    `;

}
function showCarbapenems() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Carbapenems</h3>

    <button onclick="showDrug('Imipenem')">
        Imipenem
    </button>

    <button onclick="showDrug('Meropenem')">
        Meropenem
    </button>

    <button onclick="showDrug('Ertapenem')">
        Ertapenem
    </button>

    `;

}
function showMonobactams() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Monobactams</h3>

    <button onclick="showDrug('Aztreonam')">
        Aztreonam
    </button>

    `;

}
function showAntifungals() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🍄 Antifungals</h3>

    <button onclick="showAzoles()">
        Azoles
    </button>

    <button onclick="showPolyenes()">
        Polyenes
    </button>

    <button onclick="showAllylamines()">
        Allylamines
    </button>

    <button onclick="showEchinocandins()">
        Echinocandins
    </button>

    `;

}
function showAzoles() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🍄 Azoles</h3>

    <button onclick="showDrug('Ketoconazole')">
        Ketoconazole
    </button>

    <button onclick="showDrug('Itraconazole')">
        Itraconazole
    </button>

    <button onclick="showDrug('Fluconazole')">
        Fluconazole
    </button>

    <button onclick="showDrug('Voriconazole')">
        Voriconazole
    </button>

    `;

}
function showPolyenes() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🍄 Polyenes</h3>

    <button onclick="showDrug('Amphotericin B')">
        Amphotericin B
    </button>

    <button onclick="showDrug('Nystatin')">
        Nystatin
    </button>

    `;

}
function showAllylamines() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🍄 Allylamines</h3>

    <button onclick="showDrug('Terbinafine')">
        Terbinafine
    </button>

    `;

}
function showEchinocandins() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🍄 Echinocandins</h3>

    <button onclick="showDrug('Caspofungin')">
        Caspofungin
    </button>

    <button onclick="showDrug('Micafungin')">
        Micafungin
    </button>

    `;

}
function showAnthelmintics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Anthelmintics</h3>

    <button onclick="showBenzimidazoles()">
        Benzimidazoles
    </button>

    <button onclick="showMacrocyclicLactones()">
        Macrocyclic Lactones
    </button>

    <button onclick="showTetrahydropyrimidines()">
        Tetrahydropyrimidines
    </button>

    <button onclick="showIsoquinolines()">
        Isoquinolines
    </button>
    <button onclick="showDrug('Levamisole')">
    Levamisole
</button>

<button onclick="showDrug('Febantel')">
    Febantel
</button>

<button onclick="showDrug('Nitazoxanide')">
    Nitazoxanide
</button>

<button onclick="showDrug('Closantel')">
    Closantel
</button>

<button onclick="showDrug('Rafoxanide')">
    Rafoxanide
</button>
    

    `;

}
function showBenzimidazoles() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Benzimidazoles</h3>

    <button onclick="showDrug('Fenbendazole')">
        Fenbendazole
    </button>

    <button onclick="showDrug('Albendazole')">
        Albendazole
    </button>

    <button onclick="showDrug('Mebendazole')">
        Mebendazole
    </button>

    <button onclick="showDrug('Oxfendazole')">
        Oxfendazole
    </button>

    `;

}
function showMacrocyclicLactones() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Macrocyclic Lactones</h3>

    <button onclick="showDrug('Ivermectin')">
        Ivermectin
    </button>

    <button onclick="showDrug('Doramectin')">
        Doramectin
    </button>

    <button onclick="showDrug('Moxidectin')">
        Moxidectin
    </button>

    <button onclick="showDrug('Selamectin')">
        Selamectin
    </button>

    <button onclick="showDrug('Milbemycin Oxime')">
        Milbemycin Oxime
    </button>

    `;

}
function showTetrahydropyrimidines() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Tetrahydropyrimidines</h3>

    <button onclick="showDrug('Pyrantel Pamoate')">
        Pyrantel Pamoate
    </button>

    <button onclick="showDrug('Pyrantel Tartrate')">
        Pyrantel Tartrate
    </button>

    <button onclick="showDrug('Morantel')">
        Morantel
    </button>

    `;

}
function showIsoquinolines() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Isoquinolines</h3>

    <button onclick="showDrug('Praziquantel')">
        Praziquantel
    </button>

    <button onclick="showDrug('Epsiprantel')">
        Epsiprantel
    </button>

    `;

}
function showOtherAnthelmintics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🪱 Other Anthelmintics</h3>

    <button onclick="showDrug('Emodepside')">
        Emodepside
    </button>

    <button onclick="showDrug('Nitroscanate')">
        Nitroscanate
    </button>

    `;

}

    function showNSAIDs() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💉 NSAIDs</h3>

    <button onclick="showDrug('Carprofen')">
        Carprofen
    </button>

    <button onclick="showDrug('Meloxicam')">
        Meloxicam
    </button>

    <button onclick="showDrug('Firocoxib')">
        Firocoxib
    </button>

    <button onclick="showDrug('Robenacoxib')">
        Robenacoxib
    </button>

    <button onclick="showDrug('Ketoprofen')">
        Ketoprofen
    </button>

    <button onclick="showDrug('Flunixin Meglumine')">
        Flunixin Meglumine
    </button>

    <button onclick="showDrug('Tolfenamic Acid')">
        Tolfenamic Acid
    </button>
    <button onclick="showDrug('Deracoxib')">
    Deracoxib
</button>

<button onclick="showDrug('Mavacoxib')">
    Mavacoxib
</button>

<button onclick="showDrug('Grapiprant')">
    Grapiprant
</button>

    `;

}
function showAnalgesics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Analgesics</h3>

    <button onclick="showDrug('Tramadol')">
        Tramadol
    </button>

    <button onclick="showDrug('Gabapentin')">
        Gabapentin
    </button>

    <button onclick="showDrug('Buprenorphine')">
        Buprenorphine
    </button>

    <button onclick="showDrug('Butorphanol')">
        Butorphanol
    </button>

    <button onclick="showDrug('Morphine')">
        Morphine
    </button>

    <button onclick="showDrug('Fentanyl')">
        Fentanyl
    </button>
    <button onclick="showDrug('Codeine')">
    Codeine
</button>

<button onclick="showDrug('Methadone')">
    Methadone
</button>

<button onclick="showDrug('Hydromorphone')">
    Hydromorphone
</button>
<button onclick="showDrug('Acetaminophen')">
    Acetaminophen
</button>


    `;

}
function showSedatives() {

    document.getElementById("drugResult").innerHTML = `

    <h3>😴 Sedatives & Anesthetics</h3>

    <button onclick="showDrug('Xylazine')">
        Xylazine
    </button>

    <button onclick="showDrug('Diazepam')">
        Diazepam
    </button>

    <button onclick="showDrug('Midazolam')">
        Midazolam
    </button>

    <button onclick="showDrug('Acepromazine')">
        Acepromazine
    </button>

    <button onclick="showDrug('Dexmedetomidine')">
        Dexmedetomidine
    </button>

    <button onclick="showDrug('Medetomidine')">
        Medetomidine
    </button>

    <button onclick="showDrug('Ketamine')">
        Ketamine
    </button>

    <button onclick="showDrug('Propofol')">
        Propofol
    </button>
    <button onclick="showDrug('Atipamezole')">
    Atipamezole
</button>

<button onclick="showDrug('Yohimbine')">
    Yohimbine
</button>

<button onclick="showDrug('Alfaxalone')">
    Alfaxalone
</button>

<button onclick="showDrug('Tiletamine + Zolazepam')">
    Tiletamine + Zolazepam
</button>

<button onclick="showDrug('Isoflurane')">
    Isoflurane
</button>

<button onclick="showDrug('Sevoflurane')">
    Sevoflurane
</button>

    `;

}

function showAntiemetics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🤢 Antiemetics</h3>

    <button onclick="showDrug('Maropitant')">
        Maropitant
    </button>

    <button onclick="showDrug('Ondansetron')">
        Ondansetron
    </button>

    <button onclick="showDrug('Metoclopramide')">
        Metoclopramide
    </button>

    <button onclick="showDrug('Dolasetron')">
        Dolasetron
    </button>

    `;

}


function showGastrointestinal() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🩺 Gastrointestinal Drugs</h3>

    <h4>Acid Reducers & Antiulcer Drugs</h4>

    <button onclick="showDrug('Omeprazole')">Omeprazole</button>
    <button onclick="showDrug('Pantoprazole')">Pantoprazole</button>
    <button onclick="showDrug('Famotidine')">Famotidine</button>
    <button onclick="showDrug('Cimetidine')">Cimetidine</button>
    <button onclick="showDrug('Ranitidine')">Ranitidine</button>
    <button onclick="showDrug('Nizatidine')">Nizatidine</button>
    <button onclick="showDrug('Sucralfate')">Sucralfate</button>
    <button onclick="showDrug('Misoprostol')">Misoprostol</button>

    <h4>Prokinetic & Antiemetic Drugs</h4>

    <button onclick="showDrug('Metoclopramide')">Metoclopramide</button>
    <button onclick="showDrug('Cisapride')">Cisapride</button>
    <button onclick="showDrug('Domperidone')">Domperidone</button>
    <button onclick="showDrug('Erythromycin')">Erythromycin</button>
    <button onclick="showDrug('Maropitant')">Maropitant</button>
    <button onclick="showDrug('Ondansetron')">Ondansetron</button>
    <button onclick="showDrug('Dolasetron')">Dolasetron</button>

    <h4>Laxatives & Stool Softeners</h4>

    <button onclick="showDrug('Lactulose')">Lactulose</button>
    <button onclick="showDrug('Bisacodyl')">Bisacodyl</button>
    <button onclick="showDrug('Polyethylene Glycol 3350')">Polyethylene Glycol 3350</button>
    <button onclick="showDrug('Docusate Sodium')">Docusate Sodium</button>
    <button onclick="showDrug('Magnesium Hydroxide')">Magnesium Hydroxide</button>

    <h4>Antidiarrheal Drugs</h4>

    <button onclick="showDrug('Loperamide')">Loperamide</button>
    <button onclick="showDrug('Diphenoxylate')">Diphenoxylate</button>
    <button onclick="showDrug('Bismuth Subsalicylate')">Bismuth Subsalicylate</button>
    <button onclick="showDrug('Kaolin-Pectin')">Kaolin-Pectin</button>

    `;
}

function showOpioids() {

    document.getElementById("drugResult").innerHTML = `

    <h3>💊 Opioids</h3>
    PART OF ANALGESICS 
`;
}



function showCardiovascular() {

    document.getElementById("drugResult").innerHTML = `

    <h3>❤️ Cardiovascular Drugs</h3>

    <h4>ACE Inhibitors</h4>

    <button onclick="showDrug('Enalapril')">Enalapril</button>
    <button onclick="showDrug('Benazepril')">Benazepril</button>
    <button onclick="showDrug('Captopril')">Captopril</button>

    <h4>Diuretics</h4>

    <button onclick="showDrug('Furosemide')">Furosemide</button>
    <button onclick="showDrug('Torsemide')">Torsemide</button>
    <button onclick="showDrug('Spironolactone')">Spironolactone</button>
    <button onclick="showDrug('Hydrochlorothiazide')">Hydrochlorothiazide</button>

    <h4>Cardiac Inotropes</h4>

    <button onclick="showDrug('Pimobendan')">Pimobendan</button>
    <button onclick="showDrug('Digoxin')">Digoxin</button>
    <button onclick="showDrug('Dobutamine')">Dobutamine</button>
    <button onclick="showDrug('Dopamine')">Dopamine</button>

    <h4>Beta Blockers</h4>

    <button onclick="showDrug('Atenolol')">Atenolol</button>
    <button onclick="showDrug('Propranolol')">Propranolol</button>
    <button onclick="showDrug('Metoprolol')">Metoprolol</button>
    <button onclick="showDrug('Carvedilol')">Carvedilol</button>
    <button onclick="showDrug('Sotalol')">Sotalol</button>

    <h4>Antiarrhythmic Drugs</h4>

    <button onclick="showDrug('Amiodarone')">Amiodarone</button>
    <button onclick="showDrug('Lidocaine')">Lidocaine</button>
    <button onclick="showDrug('Procainamide')">Procainamide</button>
    <button onclick="showDrug('Mexiletine')">Mexiletine</button>
    <button onclick="showDrug('Diltiazem')">Diltiazem</button>

    <h4>Calcium Channel Blockers</h4>

    <button onclick="showDrug('Amlodipine')">Amlodipine</button>

    <h4>Vasodilators & Vasopressors</h4>

    <button onclick="showDrug('Hydralazine')">Hydralazine</button>
    <button onclick="showDrug('Nitroglycerin')">Nitroglycerin</button>
    <button onclick="showDrug('Sodium Nitroprusside')">Sodium Nitroprusside</button>
    <button onclick="showDrug('Norepinephrine')">Norepinephrine</button>
    <button onclick="showDrug('Sildenafil')">Sildenafil</button>

    <h4>Anticoagulants & Antiplatelet Drugs</h4>

    <button onclick="showDrug('Clopidogrel')">Clopidogrel</button>
    <button onclick="showDrug('Enoxaparin')">Enoxaparin</button>
    <button onclick="showDrug('Rivaroxaban')">Rivaroxaban</button>

    `;

}



function showEmergencyAndAntidotes() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🚨 Emergency & Antidotes</h3>

    <h4>Cardiopulmonary Resuscitation (CPR)</h4>

    <button onclick="showDrug('Epinephrine')">Epinephrine</button>
    <button onclick="showDrug('Atropine')">Atropine</button>
    <button onclick="showDrug('Vasopressin')">Vasopressin</button>
    <button onclick="showDrug('Norepinephrine')">Norepinephrine</button>
    <button onclick="showDrug('Dopamine')">Dopamine</button>
    <button onclick="showDrug('Dobutamine')">Dobutamine</button>

    <h4>Emergency & Critical Care Drugs</h4>

    <button onclick="showDrug('Diazepam')">Diazepam</button>
    <button onclick="showDrug('Midazolam')">Midazolam</button>
    <button onclick="showDrug('Dextrose 50%')">Dextrose 50%</button>
    <button onclick="showDrug('Calcium Gluconate')">Calcium Gluconate</button>
    <button onclick="showDrug('Sodium Bicarbonate')">Sodium Bicarbonate</button>
    <button onclick="showDrug('Mannitol')">Mannitol</button>
    <button onclick="showDrug('Hypertonic Saline')">Hypertonic Saline</button>
    <button onclick="showDrug('Glycopyrrolate')">Glycopyrrolate</button>
    <button onclick="showDrug('Terbutaline')">Terbutaline</button>

    <h4>Anticonvulsants & Neurological Emergencies</h4>

    <button onclick="showDrug('Levetiracetam')">Levetiracetam</button>
    <button onclick="showDrug('Phenobarbital')">Phenobarbital</button>
    <button onclick="showDrug('Propofol')">Propofol</button>
    <button onclick="showDrug('Methocarbamol')">Methocarbamol</button>
    <button onclick="showDrug('Cyproheptadine')">Cyproheptadine</button>

    <h4>Poisoning & Specific Antidotes</h4>

    <button onclick="showDrug('Naloxone')">Naloxone</button>
    <button onclick="showDrug('Flumazenil')">Flumazenil</button>
    <button onclick="showDrug('Pralidoxime')">Pralidoxime</button>
    <button onclick="showDrug('Neostigmine')">Neostigmine</button>
    <button onclick="showDrug('N-Acetylcysteine')">N-Acetylcysteine</button>
    <button onclick="showDrug('Vitamin K1')">Vitamin K1</button>
    <button onclick="showDrug('Methylene Blue')">Methylene Blue</button>
    <button onclick="showDrug('Fomepizole')">Fomepizole</button>
    <button onclick="showDrug('Ethanol')">Ethanol</button>
    <button onclick="showDrug('Hydroxocobalamin')">Hydroxocobalamin</button>
    <button onclick="showDrug('Sodium Thiosulfate')">Sodium Thiosulfate</button>
    <button onclick="showDrug('Sodium Nitrite')">Sodium Nitrite</button>
    <button onclick="showDrug('Pyridoxine')">Pyridoxine</button>

    <h4>Heavy Metal Chelators</h4>

    <button onclick="showDrug('Deferoxamine')">Deferoxamine</button>
    <button onclick="showDrug('Calcium Disodium EDTA')">Calcium Disodium EDTA</button>
    <button onclick="showDrug('Succimer')">Succimer</button>
    <button onclick="showDrug('Dimercaprol')">Dimercaprol</button>
    <button onclick="showDrug('D-Penicillamine')">D-Penicillamine</button>

    <h4>Anticoagulant Reversal & Toxicity Management</h4>

    <button onclick="showDrug('Protamine Sulfate')">Protamine Sulfate</button>
    <button onclick="showDrug('Activated Charcoal')">Activated Charcoal</button>
    <button onclick="showDrug('Lipid Emulsion 20%')">Lipid Emulsion 20%</button>

    <h4>Other Emergency Drugs</h4>

    <button onclick="showDrug('Dantrolene')">Dantrolene</button>
    <button onclick="showDrug('Thiamine')">Thiamine</button>

    `;

}

function showAntineoplastics() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🧬 Antineoplastic Drugs</h3>

    <button onclick="showDrug('Cyclophosphamide')">
        Cyclophosphamide
    </button>

    <button onclick="showDrug('Vincristine')">
        Vincristine
    </button>

    <button onclick="showDrug('Vinblastine')">
        Vinblastine
    </button>

    <button onclick="showDrug('Doxorubicin')">
        Doxorubicin
    </button>

    <button onclick="showDrug('Carboplatin')">
        Carboplatin
    </button>

    <button onclick="showDrug('L-asparaginase')">
        L-Asparaginase
    </button>

    <button onclick="showDrug('Lomustine')">
        Lomustine
    </button>

    `;

}

function showDermatological() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🧴 Dermatological Drugs</h3>

    <button onclick="showDrug('Chlorhexidine')">
        Chlorhexidine
    </button>

    <button onclick="showDrug('Mupirocin')">
        Mupirocin
    </button>

    <button onclick="showDrug('Fusidic Acid')">
        Fusidic Acid
    </button>

    <button onclick="showDrug('Ketoconazole')">
        Ketoconazole
    </button>

    <button onclick="showDrug('Miconazole')">
        Miconazole
    </button>

    <button onclick="showDrug('Terbinafine')">
        Terbinafine
    </button>

    <button onclick="showDrug('Apoquel')">
        Apoquel
    </button>

    <button onclick="showDrug('Oclacitinib')">
        Oclacitinib
    </button>

    `;

}

function showOphthalmic() {

    document.getElementById("drugResult").innerHTML = `

    <h3>👁️ Ophthalmic Drugs</h3>

    <button onclick="showDrug('Atropine Eye Drops')">
        Atropine
    </button>

    <button onclick="showDrug('Tropicamide')">
        Tropicamide
    </button>

    <button onclick="showDrug('Ciprofloxacin Eye Drops')">
        Ciprofloxacin
    </button>

    <button onclick="showDrug('Ofloxacin Eye Drops')">
        Ofloxacin
    </button>

    <button onclick="showDrug('Artificial Tears')">
        Artificial Tears
    </button>

    <button onclick="showDrug('Timolol Eye Drops')">
        Timolol
    </button>

    <button onclick="showDrug('Dorzolamide')">
        Dorzolamide
    </button>

    <button onclick="showDrug('Prednisolone Eye Drops')">
        Prednisolone
    </button>

    `;

}

function showOtic() {

    document.getElementById("drugResult").innerHTML = `

    <h3>👂 Otic Drugs</h3>

    <button onclick="showDrug('Mometasone Otic')">
        Mometasone
    </button>

    <button onclick="showDrug('Gentamicin Otic')">
        Gentamicin
    </button>

    <button onclick="showDrug('Clotrimazole Otic')">
        Clotrimazole
    </button>

    <button onclick="showDrug('Enrofloxacin Otic')">
        Enrofloxacin
    </button>

    <button onclick="showDrug('Tris-EDTA')">
        Tris-EDTA
    </button>

    <button onclick="showDrug('Hydrocortisone Otic')">
        Hydrocortisone
    </button>

    `;

}

function showEndocrine() {

    document.getElementById("drugResult").innerHTML = `

    <h3>⚕️ Endocrine Drugs</h3>

    <button onclick="showDrug('Insulin')">
        Insulin
    </button>

    <button onclick="showDrug('Levothyroxine')">
        Levothyroxine
    </button>

    <button onclick="showDrug('Methimazole')">
        Methimazole
    </button>

    <button onclick="showDrug('Trilostane')">
        Trilostane
    </button>

    <button onclick="showDrug('Mitotane')">
        Mitotane
    </button>

    <button onclick="showDrug('Desoxycorticosterone Pivalate')">
        DOCP
    </button>

    <button onclick="showDrug('Prednisolone')">
        Prednisolone
    </button>

    `;

}

function showReproductiveHormonal() {

    document.getElementById("drugResult").innerHTML = `

    <h3>🐾 Reproductive & Hormonal Drugs</h3>

    <button onclick="showDrug('Oxytocin')">
        Oxytocin
    </button>

    <button onclick="showDrug('Prostaglandin F2 Alpha')">
        Prostaglandin F2α
    </button>

    <button onclick="showDrug('Cloprostenol')">
        Cloprostenol
    </button>

    <button onclick="showDrug('Dinoprost')">
        Dinoprost
    </button>

    <button onclick="showDrug('Gonadotropin Releasing Hormone')">
        GnRH
    </button>

    <button onclick="showDrug('hCG')">
        hCG
    </button>

    <button onclick="showDrug('Progesterone')">
        Progesterone
    </button>

    <button onclick="showDrug('Altrenogest')">
        Altrenogest
    </button>

    <button onclick="showDrug('Cabergoline')">
        Cabergoline
    </button>

    `;

}





function searchDrug() {

    let search = document
        .getElementById("drugSearch")
        .value
        .toLowerCase()
        .trim();

    let result = "";

    if (!search) {
        document.getElementById("drugResult").innerHTML = "";
        return;
    }

    for (let drug in drugs) {

        const drugData = drugs[drug];

        const drugName =
            drug.toLowerCase();

        const drugClass =
            (drugData.class || "").toLowerCase();

        const brands =
            (drugData.brands || [])
            .join(" ")
            .toLowerCase();

        const uses =
            (drugData.uses || "").toLowerCase();

        const sideEffects =
            (drugData.sideEffects || "").toLowerCase();

       const keywords =
    Array.isArray(drugData.keywords)
    ? drugData.keywords.join(" ").toLowerCase()
    : (drugData.keywords || "").toString().toLowerCase();

        const searchableText = [
            drugName,
            drugClass,
            brands,
            uses,
            sideEffects,
            keywords
        ].join(" ");

        if (searchableText.includes(search)) {

            result += `

            <div class="search-card">

                <h4>${drug}</h4>

                <p><b>Class:</b>
                ${drugData.class || "Not specified"}</p>

                <p><b>Uses:</b>
                ${drugData.uses || "Not specified"}</p>

                <button
                onclick="showDrug('${drug}')">

                Open Drug

                </button>

            </div>

            `;

        }

    }

    if (result === "") {

        result = `
        <div class="result-card">
            ❌ No drug found
        </div>
        `;

    }

    document
        .getElementById("drugResult")
        .innerHTML = result;

}

// =====================================
// GLOBAL DRUG LIBRARY BACK NAVIGATION
// =====================================

let drugNavigationStack = [];

function saveDrugPage() {
    const result = document.getElementById("drugResult");
    if (!result) return;

    drugNavigationStack.push(result.innerHTML);
}

function goBackDrugPage() {
    const result = document.getElementById("drugResult");

    if (drugNavigationStack.length > 0) {
        result.innerHTML = drugNavigationStack.pop();
    } else {
        goHomeAll();
    }
}

// Automatically save the previous drug screen
document.addEventListener("click", function (event) {
    const button = event.target.closest("#drugResult button");

    if (!button) return;

    // Do not save a Back button as a new page
    if (button.dataset.backButton === "true") {
        return;
    }

    saveDrugPage();
}, true);
// =====================================
// GO TO HOME FROM ANY SCREEN
// =====================================

function goHomeAll() {

    const vaccinePage = document.getElementById("vaccinePage");
    const drugPage = document.getElementById("drugPage");
    const nutritionSection = document.getElementById("nutritionSection");
    const doseCalculator = document.getElementById("doseCalculatorSection");
    const bcsSection = document.getElementById("bcsCalculatorSection");
    const vitalSignsSection = document.getElementById("vitalSignsSection");

    if (vaccinePage) vaccinePage.style.display = "none";
    if (drugPage) drugPage.style.display = "none";
    if (nutritionSection) nutritionSection.style.display = "none";
    if (doseCalculator) doseCalculator.style.display = "none";
    if (bcsSection) bcsSection.style.display = "none";
    if (vitalSignsSection) vitalSignsSection.style.display = "none";

    document.querySelectorAll(".container").forEach(function (container) {
        container.style.display = "block";
    });

    drugNavigationStack = [];

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Auto scroll for all Drug Library categories on mobile and desktop

document.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const action = button.getAttribute("onclick") || "";

    if (action.startsWith("show")) {

        setTimeout(() => {

            const result = document.getElementById("drugResult");

            if (result && result.innerHTML.trim() !== "") {

                result.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }, 150);

    }

});
// DOSE CALCULATOR

function openDoseCalculator() {

    document.querySelectorAll(".container").forEach(function (container) {
        container.style.display = "none";
    });

    document.getElementById("vaccinePage").style.display = "none";
    document.getElementById("drugPage").style.display = "none";

    document.getElementById("doseCalculatorSection").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function calculateDose() {

    const weight = parseFloat(document.getElementById("doseWeight").value);
    const dose = parseFloat(document.getElementById("prescribedDose").value);
    const concentration = parseFloat(document.getElementById("drugConcentration").value);
    const route = document.getElementById("doseRoute").value;

    const result = document.getElementById("doseResult");

    if (
        !Number.isFinite(weight) || weight <= 0 ||
        !Number.isFinite(dose) || dose <= 0 ||
        !Number.isFinite(concentration) || concentration <= 0
    ) {
        result.innerHTML = "<p style='color:red;'>Please enter valid positive values in all fields.</p>";
        return;
    }

    const totalDose = weight * dose;
    const volume = totalDose / concentration;

    result.innerHTML = `
        <div class="result-card">
            <h3>Calculation Result</h3>
            <p><strong>Total Dose:</strong> ${totalDose.toFixed(2)} mg</p>
            <p><strong>Required Volume:</strong> ${volume.toFixed(2)} mL</p>
            <p><strong>Route:</strong> ${route}</p>
        </div>
    `;
}

function openBCSCalculator() {

    document.querySelectorAll(".container").forEach(function (container) {
        container.style.display = "none";
    });

    document.getElementById("vaccinePage").style.display = "none";
    document.getElementById("drugPage").style.display = "none";
    document.getElementById("doseCalculatorSection").style.display = "none";

    document.getElementById("bcsCalculatorSection").style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}




function calculateBCS() {

    const species = document.getElementById("bcsSpecies").value;
    const score = Number(document.getElementById("bcsScore").value);
    const result = document.getElementById("bcsResult");

    if (!Number.isInteger(score) || score < 1 || score > 9) {
        result.innerHTML = "<p style='color:red;'>Please select a valid BCS score.</p>";
        return;
    }

    let category = "";
    let interpretation = "";
    let examination = "";

    if (score <= 3) {
        category = "Underweight";
        interpretation = "The animal has insufficient body fat. Assess nutritional intake and investigate possible underlying disease.";

    } else if (score <= 5) {
        category = "Ideal";
        interpretation = "The animal is within the ideal body condition range. Maintain balanced nutrition and regular activity.";

    } else if (score <= 7) {
        category = "Overweight";
        interpretation = "Excess body fat is present. Review calorie intake and consider a supervised weight-management plan.";

    } else {
        category = "Obese";
        interpretation = "Marked excess body fat is present. Veterinary assessment and supervised weight management are recommended.";
    }

    if (species === "Dog") {
        examination = "Palpate the ribs, assess the waist from above and check the abdominal tuck from the side.";
    } else {
        examination = "Palpate the ribs, assess the waist and examine the abdominal fat pad.";
    }

    result.innerHTML = `
        <div class="result-card">
            <h3>BCS Assessment Result</h3>
            <p><strong>Species:</strong> ${species}</p>
            <p><strong>BCS Score:</strong> ${score}/9</p>
            <p><strong>Category:</strong>
<span class="bcs-category">${category}</span></p>
            <p><strong>Interpretation:</strong><br>${interpretation}</p>
            <p><strong>Clinical Examination:</strong><br>${examination}</p>
            <small>Use visual inspection and palpation together. BCS is not a substitute for a complete veterinary examination.</small>
        </div>
    `;
}
function openVitalSigns() {

    document.querySelectorAll(".container").forEach(function(container) {
        container.style.display = "none";
    });

    document.getElementById("vaccinePage").style.display = "none";
    document.getElementById("drugPage").style.display = "none";
    document.getElementById("doseCalculatorSection").style.display = "none";
    document.getElementById("bcsCalculatorSection").style.display = "none";

    document.getElementById("vitalSignsSection").style.display = "block";
    updateVSAnimal();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// VITAL SIGNS REFERENCE DATA - ADULT ANIMALS
const vitalSignsRanges = {

    Dog: {
        temp: [37.5, 39.2],
        heart: [70, 120],
        resp: [10, 30],
        icon: "🐕"
    },

    Cat: {
        temp: [38.1, 39.2],
        heart: [120, 140],
        resp: [20, 30],
        icon: "🐈"
    },

    Cattle: {
        temp: [38.0, 39.3],
        heart: [40, 80],
        resp: [12, 36],
        icon: "🐄"
    },

    Buffalo: {
        temp: [37.8, 39.0],
        heart: [42, 70],
        resp: [10, 24],
        icon: "🐃"
    },

    Sheep: {
        temp: [38.3, 39.9],
        heart: [60, 120],
        resp: [12, 72],
        icon: "🐑"
    },

    Goat: {
        temp: [38.5, 39.7],
        heart: [70, 110],
        resp: [15, 40],
        icon: "🐐"
    },

    Horse: {
        temp: [37.2, 38.2],
        heart: [28, 44],
        resp: [8, 15],
        icon: "🐎"
    }
};


// UPDATE ANIMAL VISUAL
function updateVSAnimal() {

    const species = document.getElementById("vsSpecies").value;
    const animal = vitalSignsRanges[species];

    document.getElementById("vsAnimalIcon").textContent = animal.icon;
    document.getElementById("vsAnimalLabel").textContent = species;
    // UPDATE NORMAL REFERENCE RANGE PREVIEW

document.getElementById("vsRefTemp").textContent =
    `${animal.temp[0]} – ${animal.temp[1]}`;

document.getElementById("vsRefHeart").textContent =
    `${animal.heart[0]} – ${animal.heart[1]}`;

document.getElementById("vsRefResp").textContent =
    `${animal.resp[0]} – ${animal.resp[1]}`;

    document.getElementById("vsFinalAssessment").innerHTML = "";
}


// CHECK PARAMETER STATUS
function getVSStatus(value, range) {

    if (value < range[0]) return "Low";
    if (value > range[1]) return "High";

    return "Normal";
}


// UPDATE VISUAL GAUGE
function updateVSGauge(gaugeId, valueId, statusId, rangeId, value, range, unit) {

    const status = getVSStatus(value, range);

    const gauge = document.getElementById(gaugeId);
    const valueElement = document.getElementById(valueId);
    const statusElement = document.getElementById(statusId);
    const rangeElement = document.getElementById(rangeId);

    valueElement.textContent = value + " " + unit;
    statusElement.textContent = status;
    rangeElement.textContent = "Normal: " + range[0] + " - " + range[1];

    const colors = {
        Low: "#3182ce",
        Normal: "#16a34a",
        High: "#dc2626"
    };

    statusElement.style.color = colors[status];
    statusElement.style.fontWeight = "bold";

    const min = range[0] * 0.7;
    const max = range[1] * 1.3;

    let percentage = ((value - min) / (max - min)) * 100;
    percentage = Math.max(0, Math.min(100, percentage));

    gauge.style.setProperty("--gauge-progress", percentage + "%");
    gauge.style.setProperty("--gauge-color", colors[status]);

    return status;
}


// CALCULATE VITAL SIGNS
function calculateVitalSigns() {

    const species = document.getElementById("vsSpecies").value;

    const rawTemperature = Number(document.getElementById("vsTemperature").value);

const tempUnit = document.getElementById("vsTempUnit").value;

const temperature = tempUnit === "F"
    ? (rawTemperature - 32) * 5 / 9
    : rawTemperature;
    const heartRate = Number(document.getElementById("vsHeartRate").value);
    const respRate = Number(document.getElementById("vsRespRate").value);

    const result = document.getElementById("vsFinalAssessment");

    if (
        document.getElementById("vsTemperature").value === "" ||
        document.getElementById("vsHeartRate").value === "" ||
        document.getElementById("vsRespRate").value === "" ||
        !Number.isFinite(temperature) ||
        !Number.isFinite(heartRate) ||
        !Number.isFinite(respRate) ||
        rawTemperature <= 0 ||
        heartRate <= 0 ||
        respRate <= 0 ||
        !Number.isInteger(heartRate) ||
        !Number.isInteger(respRate)
    ) {
        result.innerHTML = "<p style='color:red;'>Please enter valid readings for all three parameters.</p>";
        document.getElementById("vsMonitor").style.display = "block";
        return;
    }

    const ranges = vitalSignsRanges[species];

    const tempStatus = updateVSGauge(
        "vsTempGauge", "vsTempValue", "vsTempStatus",
        "vsTempRange", temperature, ranges.temp, "°C"
    );
    document.getElementById("vsTempValue").textContent =
    `${temperature.toFixed(1)} °C / ${((temperature * 9/5) + 32).toFixed(1)} °F`;

    const heartStatus = updateVSGauge(
        "vsHeartGauge", "vsHeartValue", "vsHeartStatus",
        "vsHeartRange", heartRate, ranges.heart, "BPM"
    );

    const respStatus = updateVSGauge(
        "vsRespGauge", "vsRespValue", "vsRespStatus",
        "vsRespRange", respRate, ranges.resp, "/min"
    );

    const statuses = [tempStatus, heartStatus, respStatus];

    const abnormalCount = statuses.filter(s => s !== "Normal").length;

    let assessment = "";
    let assessmentColor = "";

    if (abnormalCount === 0) {
        assessment = "All recorded parameters are within the selected reference ranges.";
        assessmentColor = "#16a34a";
    } else {
        assessment = abnormalCount + " parameter(s) are outside the selected reference ranges. Further clinical assessment is recommended.";
        assessmentColor = "#dc2626";
    }

    const animalName = document.getElementById("vsAnimalName").value.trim();

    result.innerHTML = `
        <div class="vs-assessment-card">
            <h3>Clinical Assessment</h3>
            <p><strong>Animal:</strong> ${animalName || species}</p>
            <p style="color:${assessmentColor};font-weight:bold;">
                ${assessment}
            </p>
            <small>Interpret results according to the animal's age,
            breed, activity, environment and clinical condition.</small>
        </div>
    `;

    document.getElementById("vsMonitor").style.display = "block";
}

