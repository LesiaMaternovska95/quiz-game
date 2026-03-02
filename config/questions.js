// ==========================================
// QUESTIONS CONFIGURATION
// ==========================================
// difficulty: 1-15 (1 = easiest, 15 = hardest)
// Points: 10, 20, 30, ... 150 (step of 10)
// The game automatically sorts questions by difficulty
// ==========================================

const CATEGORIES = {
    movies: {
        name: "🎬 Movies",
        questions: [
            { question: "What color is the Hulk?", answer: "Green", difficulty: 1 },
            { question: "In which movie does a fish named Nemo get lost?", answer: "Finding Nemo", difficulty: 2 },
            { question: "In 'Shrek,' what color is Shrek?", answer: "Green", difficulty: 3 },
            { question: "What is the name of the lion in 'The Lion King'?", answer: "Simba", difficulty: 4 },
            { question: "In 'Frozen,' what is Elsa's power?", answer: "She can create ice and snow", difficulty: 5 },
            { question: "What animal is Dumbo?", answer: "An elephant", difficulty: 6 },
            { question: "Who is Harry Potter's best friend?", answer: "Ron Weasley", difficulty: 7 },
            { question: "What is the name of the toy cowboy in 'Toy Story'?", answer: "Woody", difficulty: 8 },
            { question: "What does Cinderella lose at midnight?", answer: "Her glass slipper", difficulty: 9 },
            { question: "In 'Aladdin,' what does Aladdin find in the cave?", answer: "A magic lamp", difficulty: 10 },
            { question: "In 'Home Alone,' what is the boy's name who is left at home?", answer: "Kevin", difficulty: 11 },
            { question: "Who is Spider-Man's real name?", answer: "Peter Parker", difficulty: 12 },
            { question: "What is the name of Batman's city?", answer: "Gotham", difficulty: 13 },
            { question: "In 'The Jungle Book,' what is the name of the boy?", answer: "Mowgli", difficulty: 14 },
            { question: "Who is the villain in 'The Little Mermaid'?", answer: "Ursula", difficulty: 15 }
        ]
    },

    music: {
        name: "🎵 Music",
        questions: [
            { question: "How many people are in a duo?", answer: "2", difficulty: 1 },
            { question: "What do we call a person who plays the piano?", answer: "A pianist", difficulty: 2 },
            { question: "What do we call a person who writes songs?", answer: "A songwriter", difficulty: 3 },
            { question: "How many strings does a classic guitar have?", answer: "6", difficulty: 4 },
            { question: "Which music app has a green logo?", answer: "Spotify", difficulty: 5 },
            { question: "How many musicians are in a quartet?", answer: "4", difficulty: 6 },
            { question: "What do we call a song that plays at the beginning of a TV show?", answer: "Theme song", difficulty: 7 },
            { question: "Who sang 'Thriller'?", answer: "Michael Jackson", difficulty: 8 },
            { question: "What instrument does a DJ use to mix music?", answer: "Turntable / DJ mixer", difficulty: 9 },
            { question: "How many notes are in a musical scale?", answer: "7 (Do, Re, Mi, Fa, Sol, La, Si)", difficulty: 10 },
            { question: "What is the name of the music award shaped like a gramophone?", answer: "Grammy", difficulty: 11 },
            { question: "What instrument does Elton John famously play?", answer: "Piano", difficulty: 12 },
            { question: "What is the name of Taylor Swift's famous 'era' concert tour?", answer: "The Eras Tour", difficulty: 13 },
            { question: "What is the fastest music tempo called?", answer: "Allegro or Presto", difficulty: 14 },
            { question: "Which band is called 'The Fab Four'?", answer: "The Beatles", difficulty: 15 }
        ]
    },

    english: {
        name: "🇬🇧 English",
        questions: [
            { question: "How many letters are in the English alphabet?", answer: "26", difficulty: 1 },
            { question: "What is the opposite of 'hot'?", answer: "Cold", difficulty: 2 },
            { question: "How do you say 'привет' in English?", answer: "Hello / Hi", difficulty: 3 },
            { question: "What punctuation mark ends a question?", answer: "Question mark — ?", difficulty: 4 },
            { question: "What are the 5 vowels in English?", answer: "A, E, I, O, U", difficulty: 5 },
            { question: "What word means 'very big'?", answer: "Huge / Giant / Large", difficulty: 6 },
            { question: "Which verb is used with 'I' — 'am,' 'is,' or 'are'?", answer: "Am", difficulty: 7 },
            { question: "What do we add to a verb to make it past tense (regular)?", answer: "-ed (e.g., walk → walked)", difficulty: 8 },
            { question: "What is the article we use before a vowel sound?", answer: "An", difficulty: 9 },
            { question: "What is the plural of 'child'?", answer: "Children", difficulty: 10 },
            { question: "What is the past tense of 'go'?", answer: "Went", difficulty: 11 },
            { question: "What do we call the words: 'a,' 'an,' and 'the'?", answer: "Articles", difficulty: 12 },
            { question: "How do you spell the number 40?", answer: "Forty (NOT 'fourty')", difficulty: 13 },
            { question: "What does 'synonym' mean?", answer: "A word with the same meaning", difficulty: 14 },
            { question: "What is the longest word you can type with only the left hand?", answer: "Stewardesses", difficulty: 15 }
        ]
    },

    general: {
        name: "🌍 General",
        questions: [
            { question: "How many sides does a triangle have?", answer: "3", difficulty: 1 },
            { question: "What animal is known as 'the king of the jungle'?", answer: "Lion", difficulty: 2 },
            { question: "How many hours are in a day?", answer: "24", difficulty: 3 },
            { question: "What do bees make?", answer: "Honey", difficulty: 4 },
            { question: "Which planet do we live on?", answer: "Earth", difficulty: 5 },
            { question: "What is the opposite of 'north'?", answer: "South", difficulty: 6 },
            { question: "How many months are in a year?", answer: "12", difficulty: 7 },
            { question: "How many colors are in a rainbow?", answer: "7", difficulty: 8 },
            { question: "What is the capital of France?", answer: "Paris", difficulty: 9 },
            { question: "How many legs does a spider have?", answer: "8", difficulty: 10 },
            { question: "What color do you get when you mix red and white?", answer: "Pink", difficulty: 11 },
            { question: "What is the largest planet in our Solar System?", answer: "Jupiter", difficulty: 12 },
            { question: "What is water made of?", answer: "H₂O (hydrogen and oxygen)", difficulty: 13 },
            { question: "What is the fastest land animal?", answer: "Cheetah", difficulty: 14 },
            { question: "How many continents are there on Earth?", answer: "7", difficulty: 15 }
        ]
    },

    food: {
        name: "🍕 Food",
        questions: [
            { question: "What color is a lemon?", answer: "Yellow", difficulty: 1 },
            { question: "What do we call the morning meal?", answer: "Breakfast", difficulty: 2 },
            { question: "What color is a ripe banana?", answer: "Yellow", difficulty: 3 },
            { question: "What country did pizza originally come from?", answer: "Italy", difficulty: 4 },
            { question: "What drink is made from grapes?", answer: "Wine / Grape juice", difficulty: 5 },
            { question: "How many sides does a pizza slice usually have?", answer: "3 (it's a triangle)", difficulty: 6 },
            { question: "What vegetable makes you cry when you cut it?", answer: "Onion", difficulty: 7 },
            { question: "What is the main ingredient in guacamole?", answer: "Avocado", difficulty: 8 },
            { question: "What is sushi wrapped in?", answer: "Seaweed / Nori", difficulty: 9 },
            { question: "What is the most popular hot drink in the world?", answer: "Tea", difficulty: 10 },
            { question: "What is chocolate made from?", answer: "Cocoa beans", difficulty: 11 },
            { question: "How many flavors does Neapolitan ice cream have?", answer: "3 (chocolate, vanilla, strawberry)", difficulty: 12 },
            { question: "What is a 'BLT' sandwich made of?", answer: "Bacon, Lettuce, Tomato", difficulty: 13 },
            { question: "What fruit has its seeds on the outside?", answer: "Strawberry", difficulty: 14 },
            { question: "What fruit is called 'the king of fruits'?", answer: "Mango or Durian", difficulty: 15 }
        ]
    }
};

// ==========================================
// POINTS BY DIFFICULTY SETTINGS
// ==========================================
// 15 levels: 10, 20, 30, ... 150 (step of 10)
const POINTS_BY_DIFFICULTY = {
    1: 10,
    2: 20,
    3: 30,
    4: 40,
    5: 50,
    6: 60,
    7: 70,
    8: 80,
    9: 90,
    10: 100,
    11: 110,
    12: 120,
    13: 130,
    14: 140,
    15: 150
};
