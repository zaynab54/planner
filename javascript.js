const dateInput = document.getElementById("datePicker");
const output = document.getElementById("dayOutput");

dateInput.addEventListener("change", function () {
    const selectedDate = new Date(this.value);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    output.textContent = selectedDate.toLocaleDateString('en-US', options);
});

function showSticker(weather) {
    let emoji = "";

    switch (weather) {
        case 'sunny':
        emoji = "☀️";  // Sunny
        break;
        case 'cloudy':
        emoji = "☁️";  // Cloudy
        break;
        case 'rainy':
        emoji = "🌧️"; // Rainy
        break;
        case 'snowy':
        emoji = "❄️";  // Snowy
        break;
        case 'hot':
        emoji = "🔥";  // Hot
        break;
        case 'cold':
        emoji = "🥶";  // Cold
        break;
    }

    document.getElementById("sticker").textContent = emoji;
};

function noteForYou (time){
    let note = '';
    if (time > 10 || undefined) { 
       note = 'Well Done , Keep Going !' 
    }else if (time < 10 && !undefined) {
       note = 'Try Your Best Tommorow'
    }

    document.getElementById("Note").textContent=note;
};


function checkNote() {
    let time = parseInt(document.getElementById("minutesNumber").value);
    noteForYou(time);

}; 

checkNote();

const addBtn1 = document.getElementById("addBtn1");


addBtn1.addEventListener("click" , function add1() {
    let added1 = prompt("add your Today's self care:"," ");
    if (added1 && added1.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = added1;
        document.getElementById("myList1").appendChild(li);
    };
});


const addBtn2 = document.getElementById("addBtn2");
addBtn2.addEventListener("click" ,function add2() {
    let added2 = prompt("add your Today's Duty:"," ");
    if (added2 && added2.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = added2;
        document.getElementById("myList2").appendChild(li);
    };
});


const addBtn3 = document.getElementById("addBtn3");
addBtn3.addEventListener("click" ,function add3() {
    let added3 = prompt("I am Grateful For :"," ");
    if (added3 && added3.trim() !== "") {
        let li = document.createElement("li");
        li.textContent = added3;
        document.getElementById("myList3").appendChild(li);
    };
});

add1();
add2();
add3();