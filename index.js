const startButton = document.getElementById('startBtn');
const header = document.getElementById('header');
const hero = document.getElementById('hero');
const question = document.getElementById('FAQ');
const middle = document.getElementById('middle');
const learnLeson = document.querySelector('.lernLesson');

learnLeson.classList.add('hidden');

startButton.addEventListener('click', () => {
    console.log('Start button clicked');

    const name = document.getElementById('nameInput').value;
    const password = document.getElementById('passInput').value;

    if (name === "" || password === "") {
        alert('Please enter your name and password');
    } else if (password !== '123456') {
        alert('Incorrect password');
    } else {
        hero.style.display = 'none';
        header.style.display = 'block';
        middle.style.display = 'block';
        learnLeson.classList.remove('hidden');
        question.style.display = 'block';
    }
});


function allButton() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then(data => {
            allButtonShow(data.data);

        })
};


function allButtonShow(btn) {
    const allButton = document.getElementById("allBtns");

    allButton.innerHTML = '';

    for (const b of btn) {
        const div = document.createElement("div");
        div.innerHTML = `
        <button class="border-2 border-indigo-600 text-indigo-600 font-semibold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-600 hover:text-white lesson-btn cursor-pointer" onclick="handleClick(${b.level_no})"> 
            <i class="fa-solid fa-book"></i> Lesson-${b.level_no}
        </button>
        `;
        allButton.appendChild(div);
    }

    const lessonBtn = document.querySelectorAll(".lesson-btn");
    lessonBtn.forEach((btn) => {
        btn.addEventListener("click", () => {
            lessonBtn.forEach(btn => btn.classList.remove("bg-indigo-600", "text-white"));
            btn.classList.add("bg-indigo-600", "text-white");
            loader();
        });
    });
};



allButton();

function handleClick(id) {
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
        .then(res => res.json())
        .then(data => {
            allWord(data.data);

        })
        .catch(error => console.error("Error fetching data:", error));
    loader();
}
const noLesson = document.getElementById("noLesson");

function allWord(words) {
    const lesson = document.getElementById("lesson");
    lesson.innerHTML = '';
    noLesson.style.display = 'none';


    const noVocab = document.getElementById("noVocab");
    noVocab.innerHTML = '';

    if (words.length === 0) {
        const noDataDiv = document.createElement("div");
        noDataDiv.innerHTML = `
            <div class="text-center mt-16 bg-gray-100 text-gray-800 p-8 rounded-lg shadow-lg space-y-3" >
                <i class="fa-solid fa-triangle-exclamation text-6xl text-red-500 "></i>
                 <p class="text-sm">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h1 class="text-2xl">নেক্সট Lesson এ যান</h1>
            </div>
        `;
        noVocab.appendChild(noDataDiv);
        return;
    }

    const limitword = words.slice(0, 6);

    for (const word of limitword) {
        const div = document.createElement("div");
        div.innerHTML = `
        <div class="bg-gray-100 p-4 rounded-lg shadow-lg h-52 w-[350px] space-y-4">
                    <p class="text-center">${word.word}</p>
                    <p  class="text-center">Meaning / Pronounciation</p>
                    <p  class="text-center">${!word.meaning ? "অর্থ নেই" : word.meaning} / ${word.pronunciation}</p>
                    <div class="flex justify-center gap-52 items-center">
                        <i class="fa-solid fa-exclamation text-xl font-bold text-gray-600 cursor-pointer border border-gray-300 rounded-full p-2 hover:bg-gray-300 " 
                        onclick="wordDetails(${word.id})"></i>
                        <i class="fa-solid fa-microphone text-xl text-blue-500 cursor-pointer hover:text-blue-700"></i>

                    </div>
                </div>
        `
        lesson.appendChild(div);
    }
};

function wordDetails(id) {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then(data => {
            nextLesson(data.data);
            console.log(data.data);

        })
};

function nextLesson(word) {
    const modalOpen = document.getElementById("word_details").showModal();
    const wordDetails = document.getElementById("details-container");
    wordDetails.innerHTML = `
   <div class="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6 border border-gray-200">
    <h3 class="text-xl font-bold text-gray-800 flex items-center gap-2">
        ${word.word} <span class="text-gray-500 text-lg"> ${word.pronunciation}</span>
    </h3>

    <div class="mt-4">
        <h2 class="text-lg font-semibold text-gray-700">Meaning</h2>
        <p class="text-gray-600 mt-1">${!word.meaning ? "Artho nai" : word.meaning}</p>
    </div>

    <div class="mt-4">
        <h2 class="text-lg font-semibold text-gray-700">Example</h2>
        <p class="text-gray-600 mt-1 italic">${word.sentence}</p>
    </div>

    <div class="mt-4 bg-gray-100 p-4 rounded-md shadow-sm">
        <h2 class="text-lg font-semibold text-gray-700">সমার্থক শব্দ গুলো</h2>
        <div class="flex flex-wrap gap-2 mt-2">
           ${word.synonyms.map(sym =>
        `<span class="bg-white border border-gray-300 shadow-md rounded-md px-3 py-1 text-gray-600"> 
            ${!sym ? "Artho nai" : sym}
            </span>`
    ).join('')}
        </div>
    </div>
</div>
    `;
}

function scrollToSection() {
    document.getElementById("FAQ").scrollIntoView({ behavior: "smooth" });
}
function scrollToTop() {
    document.getElementById("learn").scrollIntoView({ behavior: "smooth" });
}

function loader() {
    const loadingIcon = document.getElementById("loadingIcon");
    const learn = document.getElementById("learn");

        loadingIcon.classList.remove("hidden");  
        learn.classList.add("hidden");
        
        setTimeout(() => {
            loadingIcon.classList.add("hidden");
            learn.classList.remove("hidden");
        }, 400);
};


