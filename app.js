const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const city = document.getElementById("city");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feels = document.getElementById("feels");

const weatherIcon =
document.getElementById("weatherIcon");

const dateElement =
document.getElementById("date");

const statusBadge =
document.getElementById("statusBadge");

const newsBox =
document.getElementById("newsBox");

const umbrellaBox =
document.getElementById("umbrellaBox");

const clothBox =
document.getElementById("clothBox");

const travelBox =
document.getElementById("travelBox");

const summaryBox =
document.getElementById("summaryBox");

const aiResponse =
document.getElementById("aiResponse");

const smartRecommendation =
document.getElementById("smartRecommendation");

// ================= API =================

const NEWS_API_KEY =
"2551951ca28e078237028c2d8f84568e";

const OPENROUTER_API_KEY =
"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";

// ================= VARIABLES =================

let latestNewsUrl = "#";

// ================= SEARCH =================

searchBtn.addEventListener("click",()=>{

const cityName =
cityInput.value.trim();

if(cityName===""){

alert("Please enter city name");

return;

}

getWeather(cityName);

});

cityInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

getWeather(cityInput.value.trim());

}

});

// ================= WEATHER =================

async function getWeather(cityName){

try{

const response =
await fetch(
`https://wttr.in/${cityName}?format=j1`
);

const data =
await response.json();

const current =
data.current_condition[0];

city.innerText =
cityName;

temp.innerText =
current.temp_C + "°C";

condition.innerText =
current.weatherDesc[0].value;

humidity.innerText =
current.humidity + "%";

wind.innerText =
current.windspeedKmph + " km/h";

feels.innerText =
current.FeelsLikeC + "°C";

const today =
new Date();

dateElement.innerText =
today.toLocaleDateString(
"en-US",
{
weekday:"long",
day:"numeric",
month:"long",
year:"numeric"
}
);

updateWeatherIcon(
current.weatherDesc[0].value
);

updateBadge();

generateSuggestions();

generateSmartRecommendation();

getNews(cityName);

}

catch(error){

console.log(error);

alert("Weather API Error");

}

}

// ================= WEATHER ICON =================

function updateWeatherIcon(weather){

const text =
weather.toLowerCase();

if(text.includes("rain")){

weatherIcon.innerHTML="🌧️";

}

else if(text.includes("sun")){

weatherIcon.innerHTML="☀️";

}

else if(text.includes("cloud")){

weatherIcon.innerHTML="☁️";

}

else if(text.includes("storm")){

weatherIcon.innerHTML="⛈️";

}

else{

weatherIcon.innerHTML="🌤️";

}

}
// =====================================
// NEWS API
// =====================================

async function getNews(cityName){

try{

const response = await fetch(
`https://gnews.io/api/v4/search?q=${cityName}&lang=en&max=5&apikey=${NEWS_API_KEY}`
);

const data = await response.json();

newsBox.innerHTML="";

if(!data.articles || data.articles.length===0){

newsBox.innerHTML="<h3>No News Found</h3>";

return;

}

data.articles.forEach(article=>{

latestNewsUrl=article.url;

newsBox.innerHTML+=`

<div class="news-item">

<img
src="${article.image || 'https://via.placeholder.com/300'}"
onerror="this.src='https://via.placeholder.com/300'">

<div class="news-content">

<div class="news-source">

${article.source.name}

</div>

<div class="news-title">

${article.title}

</div>

<div class="news-date">

${new Date(article.publishedAt).toLocaleDateString()}

</div>

</div>

</div>

`;

});

}

catch(error){

console.log(error);

newsBox.innerHTML="<h3>News API Error</h3>";

}

}

// =====================================
// READ MORE BUTTON
// =====================================

document
.getElementById("moreNewsBtn")
.addEventListener("click",()=>{

if(latestNewsUrl!=="#"){

window.open(latestNewsUrl,"_blank");

}

});

// =====================================
// WEATHER STATUS BADGE
// =====================================

function updateBadge(){

const t=parseInt(temp.innerText);

const w=condition.innerText.toLowerCase();

if(w.includes("rain")){

statusBadge.innerHTML="🌧 Rain Alert";
statusBadge.style.background="#2563eb";

}

else if(t>=40){

statusBadge.innerHTML="🔥 Extreme Heat";
statusBadge.style.background="#dc2626";

}

else if(t>=30){

statusBadge.innerHTML="☀ Hot";
statusBadge.style.background="#ea580c";

}

else{

statusBadge.innerHTML="🟢 Normal";
statusBadge.style.background="#16a34a";

}

}



// =====================================
// SMART RECOMMENDATION
// =====================================

function generateSmartRecommendation(){

const t=parseInt(temp.innerText);

const w=condition.innerText.toLowerCase();

let tips=[];

if(w.includes("rain")){

tips.push("☔ Carry an umbrella.");

tips.push("🚶 Walk carefully on wet roads.");

}

if(t>=35){

tips.push("🥤 Drink plenty of water.");

tips.push("🧴 Use sunscreen.");

tips.push("👕 Wear cotton clothes.");

}

if(w.includes("cloud")){

tips.push("🌤 Good weather for outdoor activities.");

}

if(w.includes("storm")){

tips.push("⚠ Stay indoors if possible.");

}

if(tips.length===0){

tips.push("✅ Weather looks pleasant today.");

}

smartRecommendation.innerHTML=

tips.join("<br>");

}

// =====================================
// WEATHER SUGGESTIONS
// =====================================

function generateSuggestions(){

const t=parseInt(temp.innerText);

const w=condition.innerText.toLowerCase();

umbrellaBox.innerText=

w.includes("rain")

?

"Carry an umbrella."

:

"No umbrella required.";

clothBox.innerText=

t>=35

?

"Wear light cotton clothes."

:

t<=15

?

"Wear jacket."

:

"Comfortable clothes.";

travelBox.innerText=

w.includes("storm")

?

"Travel not recommended."

:

"Weather is suitable for travel.";

summaryBox.innerHTML=

`
Temperature : ${temp.innerText}<br>

Condition : ${condition.innerText}<br>

Humidity : ${humidity.innerText}<br>

Wind : ${wind.innerText}

`;

}
// =====================================
// AI ASSISTANT (OpenRouter)
// =====================================

async function askAI(){

const question =
document.getElementById("aiQuestion").value.trim();

if(question===""){

aiResponse.innerHTML=
"Please enter your question.";

return;

}

aiResponse.innerHTML=
"🤖 Thinking...";

const prompt=`

You are an intelligent Weather AI Assistant.

Current Weather

City : ${city.innerText}

Temperature : ${temp.innerText}

Condition : ${condition.innerText}

Humidity : ${humidity.innerText}

Wind : ${wind.innerText}

User Question :

${question}

Give a friendly answer in 3-5 lines.
`;

try{

const response=await fetch(

"https://openrouter.ai/api/v1/chat/completions",

{

method:"POST",

headers:{

"Authorization":
`Bearer ${OPENROUTER_API_KEY}`,

"Content-Type":
"application/json",

"HTTP-Referer":
window.location.origin,

"X-Title":
"Weather News AI Dashboard"

},

body:JSON.stringify({

model:"google/gemini-2.5-flash",

messages:[

{

role:"system",

content:
"You are a helpful weather assistant."

},

{

role:"user",

content:prompt

}

],

temperature:0.7,

max_tokens:350

})

}

);

const data=
await response.json();

console.log(data);

if(!response.ok){

aiResponse.innerHTML=

data.error?.message ||

"AI Request Failed";

return;

}

if(!data.choices ||
!data.choices.length){

aiResponse.innerHTML=

"No AI Response";

return;

}

aiResponse.innerHTML=

data.choices[0].message.content.replace(/\n/g,"<br>");

}

catch(error){

console.log(error);

aiResponse.innerHTML=

"Unable to connect AI.";

}

}


getWeather("Mumbai");