const createElement = (arr) =>{
    const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
    return (htmlElements.join(" "));
}
///spacker 

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

// loding part
const manageSpinner = (status) =>{
    if(status == true){
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    }
    else{
        document.getElementById("word-container").classList.remove("hidden")
        document.getElementById("spinner").classList.add("hidden")
    }
}

const loadLessons = () =>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLessons(data.data))
};

const removeLesson = () =>{
    const lessonButtons = document.querySelectorAll('.lesson-btn')
    // console.log(lessonButtons);
    lessonButtons.forEach(btn =>btn.classList.remove("active"))
}
const loadlevelword = (id)=>{
    manageSpinner(true);
    console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
    .then((res) => res.json())
    .then((data) =>{
        removeLesson()//all remove active class
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        clickBtn.classList.add("active") // click the active class only
        displayLevelWord(data.data)
    });
};


const loadWordDetail = async(id) =>{
    const url= `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayWordDetails(details.data);
};

// {
//     "word": "Eager",
//     "meaning": "আগ্রহী",
//     "pronunciation": "ইগার",
//     "level": 1,
//     "sentence": "The kids were eager to open their gifts.",
//     "points": 1,
//     "partsOfSpeech": "adjective",
//     "synonyms": [
//         "enthusiastic",
//         "excited",
//         "keen"
//     ],
//     "id": 5
// }





const displayWordDetails = (word) =>{
    console.log( word);
    const detailsBox = document.getElementById('details-container');
    detailsBox.innerHTML = `
    <div class=" space-y-2">
                <h2 class="text-2xl font-bold ">${word.word} (<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
            </div>
            <div class=" space-y-2">
                <h2 class="font-bold">Meaning</h2>
                <p>${word.meaning}</p>
            </div>
            <div class=" space-y-2">
                <h2 class="font-bold">Example</h2>
                <p>${word.sentence}</p>
            </div>
            <div class=" space-y-2">
                <h2 class="font-bold">Synonym</h2>
                <div class="">${createElement(word.synonyms)}</div>
            </div>
            <div class=" space-y-2">
                <button class="btn btn-primary">Complete Learning</button>
            </div>
    `;
    document.getElementById('word_modal').showModal();
}


const displayLevelWord= (words) =>{
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML="";

    if(words.length == 0){
         wordContainer.innerHTML=`
         <div class="text-center col-span-full py-10 rounded-xl space-y-5 ">
            <img class="mx-auto" src="./assets/alert-error.png" alt="">
            <p class="text-lg font-medium text-gray-500 font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h1 class="text-4xl font-bold font-bangla">নেক্সট Lesson এ যান ।</h1>
        </div>
         `;
        manageSpinner(false);
        return;
    }

    words.forEach(word => {
        console.log(word);
        const card = document.createElement("div")
        card.innerHTML = `
        <div class="bg-white space-y-5 text-center rounded-lg shadow-sm py-10 px-5">
            <h2 class="text-2xl font-bold">${word.word ? word.word : "শব্দ পাওয়া যাইনি"}</h2>
            <p>Meaning /Pronounciation</p>
            <p class="font-bangla font-semibold text-xl">"${word.meaning ? word.meaning : "অর্থ পাওয়া যাইনি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যাইনি" }"</p>
            <div class="flex justify-between">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]"><i class="fa-solid fa-volume-high"></i></button>
            </div>

        </div>
        `;
        wordContainer.append(card);
    });
    manageSpinner(false);
};
const displayLessons = (lessons) => {
    // 1- get the container & empty

    const levelsContainer = document.getElementById("level-container");
    // 2- get into evey lessons 
    for(let lesson of lessons){
        console.log(lesson);
        //  3- create Element 
        const btnDiv =document.createElement("div");
        btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" 
            onclick="loadlevelword(${lesson.level_no})" class=" btn btn-outline btn-primary lesson-btn">
            <i class="fa-solid fa-book-open "></i> Lessons- ${lesson.level_no}
            </button>
        `;
        // append into container 
        levelsContainer.append(btnDiv)
    }
}


loadLessons();




document.getElementById("btn-search").addEventListener("click", ()=>{
    removeLesson()
    const input = document.getElementById("input-search");
    const searchValue = input.value.trim().toLowerCase();
    console.log(searchValue);
    fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res)=> res.json())
    .then((data)=> {
        const allwords = data.data;
        console.log(allwords);
        const fulterWords = allwords.filter(word =>word.word.toLowerCase().includes(searchValue)
        );
        displayLevelWord(fulterWords);

    })
})