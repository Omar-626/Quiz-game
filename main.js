// Start DOM variables
const configMenu = document.getElementById(`configMenu`);
const quiz = document.getElementById(`quiz`);
const categories = document.querySelectorAll(`.categories li`);
const difficulties = document.querySelectorAll(`.difficulty li`);
const startBtn = document.getElementById(`startBtn`);
const categoryTitle = document.getElementById(`categoryTitle`);
const timer = document.getElementById(`timer`);
const question = document.getElementById(`question`);
const choices = document.querySelectorAll(`.choice`)
const choice1 = document.getElementById(`choice1`);
const choice2 = document.getElementById(`choice2`);
const choice3 = document.getElementById(`choice3`);
const choice4 = document.getElementById(`choice4`);
const questionNumText = document.getElementById(`questionNumText`);
const nextBtn = document.getElementById(`nextBtn`);
const rightAnswerSound = document.getElementById(`rightAnswerSound`);
const wrongAnswerSound = document.getElementById(`wrongAnswerSound`);
const endGame = document.getElementById(`endGame`);
const endGameHeading = document.getElementById(`endGameHeading`);
const answersResult = document.getElementById(`answersResult`);
const restartBtn = document.getElementById(`restartBtn`);
// End DOM variables

// disable start button before difficylty & category are chosen

window.addEventListener(`load`, () => {
    startBtn.setAttribute(`disabled`, `true`);
})

//  disable start button before difficylty & category are chosen


// start Category and difficulty selection
let questionsArr = [];
let categoryCheck = false;
let difficultyCheck = false;
let categoryText;

// start category selection

categories.forEach((category) => {
    category.addEventListener(`click`, () => {
        categories.forEach(category => {
            category.classList.remove(`bg-indigo-700`);
            category.classList.add(`hover:bg-blue-700`);
        })
        category.classList.add(`bg-indigo-700`);
        category.classList.remove(`hover:bg-blue-700`);
        categoryText = category.textContent;
        if(categoryText.toLocaleLowerCase() == "history") {
            questionsArr = historyQuestions
        }
        if(categoryText.toLocaleLowerCase() == "football") {
            questionsArr = footballQuestions
        }
        if(categoryText.toLocaleLowerCase() == "programming") {
            questionsArr = programmingQuestions
        }
        if(categoryText.toLocaleLowerCase() == "mathematics") {
            questionsArr = mathematicsQuestions
        }
        categoryCheck = true;
        // start button availability check

        if(categoryCheck && difficultyCheck) {
            startBtn.classList.remove(`cursor-not-allowed`, `text-zinc-500`);
            startBtn.classList.add(`cursor-pointer`, `hover:bg-green-700`,);

            startBtn.removeAttribute(`disabled`);
            // start button availability check
        }
    })
})

// end category selection

// start difficulty selection

let time = 0;
let numOfQuestions = 0;
let difficultyIndex;

difficulties.forEach((difficulty) => {
    difficulty.addEventListener(`click`, () => {
        difficulties.forEach(difficulty => {
            difficulty.classList.remove(`bg-indigo-700`);
            difficulty.classList.add(`hover:bg-blue-700`);
        })
        difficulty.classList.add(`bg-indigo-700`);
        difficulty.classList.remove(`hover:bg-blue-700`);
        let difficultyText = difficulty.textContent;
        if(difficultyText.toLocaleLowerCase() == "easy") {
            time = 25;
            numOfQuestions = 10;
            difficultyIndex = 0;
        }
        if(difficultyText.toLocaleLowerCase() == "medium") {
            time = 20;
            numOfQuestions = 15;
            difficultyIndex = 1;
        }
        if(difficultyText.toLocaleLowerCase() == "hard") {
            time = 15;
            numOfQuestions = 20;
            difficultyIndex = 2;
        }
        difficultyCheck = true;
        // start button availability check

        if(categoryCheck && difficultyCheck) {
            startBtn.classList.remove(`cursor-not-allowed`, `text-zinc-500`);
            startBtn.classList.add(`cursor-pointer`, `hover:bg-green-700`,);
            startBtn.removeAttribute(`disabled`);

            // start button availability check
        }
    })
})

// end difficulty selection

// end Category and difficulty selection 

// Start Quiz functionality

// start randomize func

        const shuffleArray = (arr) => {
            for (let i = arr.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
}
return arr;
};
// end randomize func

let questionNum = 0;
const choicesIndecies = [0, 1, 2, 3];
let randomizedChoices = shuffleArray(choicesIndecies);
let quizArr;

const changeQuestions = (arr) => {
        question.textContent = arr[questionNum].question;
        choice1.textContent = arr[questionNum].choices[randomizedChoices[0]];
        choice2.textContent = arr[questionNum].choices[randomizedChoices[1]];
        choice3.textContent = arr[questionNum].choices[randomizedChoices[2]];
        choice4.textContent = arr[questionNum].choices[randomizedChoices[3]];
}

startBtn.addEventListener(`click`, () => {
    questionsArr = questionsArr[difficultyIndex];
    if(categoryCheck && difficultyCheck) {
    configMenu.classList.add(`hidden`);
    quiz.classList.remove(`hidden`);
    }
    if(categoryText == "History") {
            categoryTitle.textContent = "History";
        }
        if(categoryText == "Football") {
            categoryTitle.textContent = "Football";
        }
        if(categoryText == "Programming") {
            categoryTitle.textContent = "Programming";
        }
        if(categoryText == "Mathematics") {
            categoryTitle.textContent = "Mathematics";
        }
        quizArr = shuffleArray(questionsArr).slice(0, numOfQuestions);
        changeQuestions(quizArr);
        questionNumText.textContent = `Question NO.${questionNum + 1} of ${numOfQuestions}`;   
})

// Start Next button functionality

nextBtn.addEventListener(`click`, (e) => {
    if(question.textContent != quizArr[numOfQuestions - 1].question){
    questionNum++;
    changeQuestions(quizArr);
    questionNumText.textContent = `Question NO.${questionNum + 1} of ${numOfQuestions}`;;
    randomizedChoices = shuffleArray(choicesIndecies);
    choices.forEach(choice => {
            choice.classList.remove(`after:float-right`, `after:mr-5`, `after:content-['✅️']`, `bg-green-700`,
            `after:float-right`, `after:mr-5`, `after:content-['❌']`, `bg-red-900`
        )
    })
        choices.forEach(choice => {
                choice.classList.remove(`pointer-events-none`);
        })
        e.currentTarget.classList.add(`hidden`);
    }
})

// End Next button functionality

// Start answer check
let rightAnswersCounter = 0;

choices.forEach(choice => {
    choice.addEventListener(`click`, (e) => {
        if(e.currentTarget.textContent === quizArr[questionNum].right_answer){
        rightAnswerSound.play();
        e.currentTarget.classList.add(`after:float-right`, `after:mr-5`, `after:content-['✅️']`, `bg-green-700`);
        rightAnswersCounter++;
        nextBtn.classList.remove(`hidden`);
        }else {
            wrongAnswerSound.play();
            e.currentTarget.classList.add(`after:float-right`, `after:mr-5`, `after:content-['❌']`, `bg-red-900`);
            choices.forEach(choice => {
                if(choice.textContent === quizArr[questionNum].right_answer){
                    choice.classList.add(`after:float-right`, `after:mr-5`, `after:content-['✅️']`, `bg-green-700`);
                }
            })
        nextBtn.classList.remove(`hidden`);            
        }
        choices.forEach(choice => {
                choice.classList.add(`pointer-events-none`);
        })
    })
})

// End answer check
// Start timer functionality

let storeTime;
let interval;
const countdown = () => {
        interval = setInterval(() => {
        time--;
        timer.textContent = `⌛ ${time}s`;
        if(time <= 0) {
            clearInterval(interval);
            timer.textContent = `Time's out!`;
            wrongAnswerSound.play();
            choices.forEach(choice => {
                if(choice.textContent === quizArr[questionNum].right_answer){
                    choice.classList.add(`after:float-right`, `after:mr-5`, `after:content-['✅️']`, `bg-green-700`);
                }
            })
        nextBtn.classList.remove(`hidden`);
        choices.forEach(choice => {
            choice.classList.add(`pointer-events-none`);
        })    
    }   
    }, 1000)
}

choices.forEach(choice => {
    choice.addEventListener(`click`, () => {
        clearInterval(interval);
    })
})

startBtn.addEventListener(`click`, () => {
    timer.textContent = `⌛ ${time}s`;
    storeTime = time;
    countdown();
})

// End game
nextBtn.addEventListener(`click`, () => {
if(question.textContent != quizArr[numOfQuestions - 1].question){
    time = storeTime;
    timer.textContent = `⌛ ${time}s`;
    countdown();
}else {
    time = storeTime
    countdown();
    nextBtn.innerHTML = `To result <i class="fa-solid fa-right-long ml-1">`;
    nextBtn.addEventListener(`click`, () => {
        quiz.classList.add(`hidden`);
        endGame.classList.remove(`hidden`);
        endGame.classList.add(`flex`);
        if(rightAnswersCounter / numOfQuestions >= 0.85) {
            endGameHeading.textContent = `Excellent`;
            endGameHeading.classList.add(`text-green-500`);
        }else if(rightAnswersCounter / numOfQuestions >= 0.75) {
            endGameHeading.textContent = `Very Good`;
            endGameHeading.classList.add(`text-lime-500`);
        } else if(rightAnswersCounter / numOfQuestions >= 0.65){
            endGameHeading.textContent = `Good`;
            endGameHeading.classList.add(`text-lime-300`);
        }else if(rightAnswersCounter / numOfQuestions >= 0.5){
            endGameHeading.textContent = `Not Bad`;
            endGameHeading.classList.add(`text-amber-400`);
        }else {
            endGameHeading.textContent = `Bad`;
            endGameHeading.classList.add(`text-red-400`);            
        }
        answersResult.textContent = `You answered ${rightAnswersCounter} right questions of ${numOfQuestions}.`
        restartBtn.addEventListener(`click`, () => {
            window.location.reload();
        })
    })
}
})
// End game
// End timer functionality
// End Quiz functionality 