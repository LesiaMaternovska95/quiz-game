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
            // difficulty 1
            { question: "What color is the Hulk?", answer: "Green", difficulty: 1 },
            { question: "What animal is Mickey Mouse?", answer: "A mouse", difficulty: 1 },
            { question: "What color is Elmo from Sesame Street?", answer: "Red", difficulty: 1 },
            { question: "What is the name of Snow White's prince?", answer: "Prince Charming", difficulty: 1 },
            // difficulty 2
            { question: "In which movie does a fish named Nemo get lost?", answer: "Finding Nemo", difficulty: 2 },
            { question: "What is the name of Simba's father in 'The Lion King'?", answer: "Mufasa", difficulty: 2 },
            { question: "What kind of animal is Bambi?", answer: "A deer", difficulty: 2 },
            { question: "What does Pinocchio's nose do when he lies?", answer: "It grows longer", difficulty: 2 },
            // difficulty 3
            { question: "In 'Shrek,' what color is Shrek?", answer: "Green", difficulty: 3 },
            { question: "What is the name of the snowman in 'Frozen'?", answer: "Olaf", difficulty: 3 },
            { question: "What color is Batman's suit?", answer: "Black", difficulty: 3 },
            { question: "In 'Cars,' what is Lightning McQueen?", answer: "A race car", difficulty: 3 },
            // difficulty 4
            { question: "What is the name of the lion in 'The Lion King'?", answer: "Simba", difficulty: 4 },
            { question: "Who is Woody's best friend in 'Toy Story'?", answer: "Buzz Lightyear", difficulty: 4 },
            { question: "What is the name of the fish in 'Finding Nemo'?", answer: "Nemo", difficulty: 4 },
            { question: "What is the name of Belle's father in 'Beauty and the Beast'?", answer: "Maurice", difficulty: 4 },
            // difficulty 5
            { question: "In 'Frozen,' what is Elsa's power?", answer: "She can create ice and snow", difficulty: 5 },
            { question: "What color is Cinderella's dress at the ball?", answer: "Blue", difficulty: 5 },
            { question: "What is the name of the witch in 'Sleeping Beauty'?", answer: "Maleficent", difficulty: 5 },
            { question: "In 'Moana,' what does Moana want to do?", answer: "Sail the ocean and restore the heart of Te Fiti", difficulty: 5 },
            // difficulty 6
            { question: "What animal is Dumbo?", answer: "An elephant", difficulty: 6 },
            { question: "What is the name of the dog in 'The Secret Life of Pets'?", answer: "Max", difficulty: 6 },
            { question: "In 'Up,' what does Carl attach to his house to make it fly?", answer: "Balloons", difficulty: 6 },
            { question: "What is the name of the robot in 'WALL-E'?", answer: "WALL-E", difficulty: 6 },
            // difficulty 7
            { question: "Who is Harry Potter's best friend?", answer: "Ron Weasley", difficulty: 7 },
            { question: "What school does Harry Potter attend?", answer: "Hogwarts", difficulty: 7 },
            { question: "What is the name of Harry Potter's owl?", answer: "Hedwig", difficulty: 7 },
            { question: "Who plays Iron Man in the Marvel movies?", answer: "Robert Downey Jr.", difficulty: 7 },
            // difficulty 8
            { question: "What is the name of the toy cowboy in 'Toy Story'?", answer: "Woody", difficulty: 8 },
            { question: "What is the name of the clown fish's dad in 'Finding Nemo'?", answer: "Marlin", difficulty: 8 },
            { question: "What is the name of the villain in 'The Lion King'?", answer: "Scar", difficulty: 8 },
            { question: "In 'The Incredibles,' what is Mr. Incredible's superpower?", answer: "Super strength", difficulty: 8 },
            // difficulty 9
            { question: "What does Cinderella lose at midnight?", answer: "Her glass slipper", difficulty: 9 },
            { question: "What is the name of Tarzan's girlfriend?", answer: "Jane", difficulty: 9 },
            { question: "What is James Bond's code number?", answer: "007", difficulty: 9 },
            { question: "In 'Jurassic Park,' what animals are cloned?", answer: "Dinosaurs", difficulty: 9 },
            // difficulty 10
            { question: "In 'Aladdin,' what does Aladdin find in the cave?", answer: "A magic lamp", difficulty: 10 },
            { question: "What is the name of the genie in 'Aladdin'?", answer: "Genie", difficulty: 10 },
            { question: "In 'The Matrix,' what color pills are offered?", answer: "Red and blue", difficulty: 10 },
            { question: "What is the name of the ship in 'Titanic'?", answer: "RMS Titanic", difficulty: 10 },
            // difficulty 11
            { question: "In 'Home Alone,' what is the boy's name who is left at home?", answer: "Kevin", difficulty: 11 },
            { question: "What color is Captain America's shield?", answer: "Red, white, and blue", difficulty: 11 },
            { question: "What is the name of Thor's hammer?", answer: "Mjolnir", difficulty: 11 },
            { question: "Who is the villain in 'Avengers: Infinity War'?", answer: "Thanos", difficulty: 11 },
            // difficulty 12
            { question: "Who is Spider-Man's real name?", answer: "Peter Parker", difficulty: 12 },
            { question: "What is Superman's weakness?", answer: "Kryptonite", difficulty: 12 },
            { question: "Who is Luke Skywalker's father in 'Star Wars'?", answer: "Darth Vader", difficulty: 12 },
            { question: "What is the name of the spaceship in 'Star Wars'?", answer: "Millennium Falcon", difficulty: 12 },
            // difficulty 13
            { question: "What is the name of Batman's city?", answer: "Gotham", difficulty: 13 },
            { question: "What is the name of the hobbit in 'Lord of the Rings'?", answer: "Frodo Baggins", difficulty: 13 },
            { question: "What is the name of the bear in 'The Jungle Book'?", answer: "Baloo", difficulty: 13 },
            { question: "In 'The Dark Knight,' who plays the Joker?", answer: "Heath Ledger", difficulty: 13 },
            // difficulty 14
            { question: "In 'The Jungle Book,' what is the name of the boy?", answer: "Mowgli", difficulty: 14 },
            { question: "What is the name of the serial killer in 'Silence of the Lambs'?", answer: "Hannibal Lecter", difficulty: 14 },
            { question: "In 'Inception,' what does the spinning top represent?", answer: "A totem to tell if you are in a dream or reality", difficulty: 14 },
            { question: "What is the name of the director of 'Schindler's List'?", answer: "Steven Spielberg", difficulty: 14 },
            // difficulty 15
            { question: "Who is the villain in 'The Little Mermaid'?", answer: "Ursula", difficulty: 15 },
            { question: "What is the name of Ariel's father in 'The Little Mermaid'?", answer: "King Triton", difficulty: 15 },
            { question: "What film won the first Academy Award for Best Picture?", answer: "Wings (1927)", difficulty: 15 },
            { question: "In 'No Country for Old Men,' what weapon does Anton Chigurh use?", answer: "A captive bolt pistol", difficulty: 15 }
        ]
    },

    music: {
        name: "🎵 Music",
        questions: [
            // difficulty 1
            { question: "How many people are in a duo?", answer: "2", difficulty: 1 },
            { question: "How many people are in a solo?", answer: "1", difficulty: 1 },
            { question: "What instrument has black and white keys?", answer: "Piano", difficulty: 1 },
            { question: "What do you call a person who sings?", answer: "A singer", difficulty: 1 },
            // difficulty 2
            { question: "What do we call a person who plays the piano?", answer: "A pianist", difficulty: 2 },
            { question: "What do we call a group of 3 musicians?", answer: "A trio", difficulty: 2 },
            { question: "What do musicians read to play music?", answer: "Sheet music / notes", difficulty: 2 },
            { question: "What do we call a person who plays the drums?", answer: "A drummer", difficulty: 2 },
            // difficulty 3
            { question: "What do we call a person who writes songs?", answer: "A songwriter", difficulty: 3 },
            { question: "What do we call a person who plays the violin?", answer: "A violinist", difficulty: 3 },
            { question: "What do musicians use to keep the beat?", answer: "A metronome", difficulty: 3 },
            { question: "What do we call a person who plays the guitar?", answer: "A guitarist", difficulty: 3 },
            // difficulty 4
            { question: "How many strings does a classic guitar have?", answer: "6", difficulty: 4 },
            { question: "How many people are in a trio?", answer: "3", difficulty: 4 },
            { question: "What instrument has 88 keys?", answer: "Piano", difficulty: 4 },
            { question: "What is a musical 'note' used for?", answer: "To represent a sound or pitch in music", difficulty: 4 },
            // difficulty 5
            { question: "Which music app has a green logo?", answer: "Spotify", difficulty: 5 },
            { question: "What do we call music without words?", answer: "Instrumental", difficulty: 5 },
            { question: "What is a 'chorus' in a song?", answer: "The repeated main part of a song", difficulty: 5 },
            { question: "What does a conductor use to lead an orchestra?", answer: "A baton", difficulty: 5 },
            // difficulty 6
            { question: "How many musicians are in a quartet?", answer: "4", difficulty: 6 },
            { question: "How many people are in a quintet?", answer: "5", difficulty: 6 },
            { question: "What instrument does a violinist play?", answer: "Violin", difficulty: 6 },
            { question: "What is the name of the most famous opera house in Milan?", answer: "La Scala", difficulty: 6 },
            // difficulty 7
            { question: "What do we call a song that plays at the beginning of a TV show?", answer: "Theme song", difficulty: 7 },
            { question: "What do we call a live music performance?", answer: "A concert", difficulty: 7 },
            { question: "What is 'karaoke'?", answer: "Singing along to recorded music", difficulty: 7 },
            { question: "What does 'DJ' stand for?", answer: "Disc Jockey", difficulty: 7 },
            // difficulty 8
            { question: "Who sang 'Thriller'?", answer: "Michael Jackson", difficulty: 8 },
            { question: "What band did John Lennon belong to?", answer: "The Beatles", difficulty: 8 },
            { question: "What is the name of Elvis Presley's famous nickname?", answer: "The King", difficulty: 8 },
            { question: "What instrument does a bassist play?", answer: "Bass guitar", difficulty: 8 },
            // difficulty 9
            { question: "What instrument does a DJ use to mix music?", answer: "Turntable / DJ mixer", difficulty: 9 },
            { question: "What do we call the main singer in a band?", answer: "Lead vocalist", difficulty: 9 },
            { question: "What is a 'remix'?", answer: "A new version of an existing song", difficulty: 9 },
            { question: "What country does K-pop come from?", answer: "South Korea", difficulty: 9 },
            // difficulty 10
            { question: "How many notes are in a musical scale?", answer: "7 (Do, Re, Mi, Fa, Sol, La, Si)", difficulty: 10 },
            { question: "What does 'BPM' stand for in music?", answer: "Beats Per Minute", difficulty: 10 },
            { question: "What is 'jazz' known for?", answer: "Improvisation", difficulty: 10 },
            { question: "What is the name of the famous four-member band from Liverpool?", answer: "The Beatles", difficulty: 10 },
            // difficulty 11
            { question: "What is the name of the music award shaped like a gramophone?", answer: "Grammy", difficulty: 11 },
            { question: "What does 'R&B' stand for?", answer: "Rhythm and Blues", difficulty: 11 },
            { question: "Who is known as the 'Queen of Pop'?", answer: "Madonna", difficulty: 11 },
            { question: "What is the name of the famous music festival held in Glastonbury?", answer: "Glastonbury Festival", difficulty: 11 },
            // difficulty 12
            { question: "What instrument does Elton John famously play?", answer: "Piano", difficulty: 12 },
            { question: "What is the best-selling music album of all time?", answer: "Thriller by Michael Jackson", difficulty: 12 },
            { question: "What is a 'ballad'?", answer: "A slow, emotional love song", difficulty: 12 },
            { question: "Who wrote the opera 'Carmen'?", answer: "Georges Bizet", difficulty: 12 },
            // difficulty 13
            { question: "What is the name of Taylor Swift's famous concert tour?", answer: "The Eras Tour", difficulty: 13 },
            { question: "What does 'MTV' stand for?", answer: "Music Television", difficulty: 13 },
            { question: "What is 'vinyl' in music?", answer: "A record / disc format for playing music", difficulty: 13 },
            { question: "How many symphonies did Beethoven compose?", answer: "9", difficulty: 13 },
            // difficulty 14
            { question: "What is the fastest music tempo called?", answer: "Allegro or Presto", difficulty: 14 },
            { question: "What is the 'treble clef' used for in music?", answer: "To mark higher-pitched notes on sheet music", difficulty: 14 },
            { question: "What does 'forte' mean in music?", answer: "Loud", difficulty: 14 },
            { question: "What is 'a cappella'?", answer: "Singing without instrumental accompaniment", difficulty: 14 },
            // difficulty 15
            { question: "Which band is called 'The Fab Four'?", answer: "The Beatles", difficulty: 15 },
            { question: "What is 'syncopation' in music?", answer: "Emphasizing off-beats or weak beats", difficulty: 15 },
            { question: "What is the 'circle of fifths'?", answer: "A diagram showing the relationships between musical keys", difficulty: 15 },
            { question: "What is the name of the opera by Mozart about Don Giovanni?", answer: "Don Giovanni", difficulty: 15 }
        ]
    },

    english: {
        name: "🇬🇧 English",
        questions: [
            // difficulty 1
            { question: "How many letters are in the English alphabet?", answer: "26", difficulty: 1 },
            { question: "What is the first letter of the English alphabet?", answer: "A", difficulty: 1 },
            { question: "How many letters does the word 'cat' have?", answer: "3", difficulty: 1 },
            { question: "What do we call a word that names a person, place, or thing?", answer: "A noun", difficulty: 1 },
            // difficulty 2
            { question: "What is the opposite of 'hot'?", answer: "Cold", difficulty: 2 },
            { question: "What is the opposite of 'big'?", answer: "Small", difficulty: 2 },
            { question: "What is the opposite of 'day'?", answer: "Night", difficulty: 2 },
            { question: "What do we call marks like . , ! ? used in writing?", answer: "Punctuation marks", difficulty: 2 },
            // difficulty 3
            { question: "How do you say 'привет' in English?", answer: "Hello / Hi", difficulty: 3 },
            { question: "How do you say 'спасибо' in English?", answer: "Thank you", difficulty: 3 },
            { question: "How do you say 'до свидания' in English?", answer: "Goodbye", difficulty: 3 },
            { question: "How many syllables does the word 'elephant' have?", answer: "3 (el-e-phant)", difficulty: 3 },
            // difficulty 4
            { question: "What punctuation mark ends a question?", answer: "Question mark — ?", difficulty: 4 },
            { question: "What punctuation mark ends a statement?", answer: "Period / Full stop — .", difficulty: 4 },
            { question: "What do you put at the end of an exclamation?", answer: "Exclamation mark — !", difficulty: 4 },
            { question: "What punctuation mark is used to separate items in a list?", answer: "Comma — ,", difficulty: 4 },
            // difficulty 5
            { question: "What are the 5 vowels in English?", answer: "A, E, I, O, U", difficulty: 5 },
            { question: "How many consonants are in the English alphabet?", answer: "21", difficulty: 5 },
            { question: "What do we call a word that describes an action?", answer: "A verb", difficulty: 5 },
            { question: "What do we call a word that describes a noun?", answer: "An adjective", difficulty: 5 },
            // difficulty 6
            { question: "What word means 'very big'?", answer: "Huge / Giant / Large", difficulty: 6 },
            { question: "What word means 'very happy'?", answer: "Joyful / Delighted / Thrilled", difficulty: 6 },
            { question: "What word means 'very small'?", answer: "Tiny / Miniature", difficulty: 6 },
            { question: "What word means 'very fast'?", answer: "Rapid / Swift / Quick", difficulty: 6 },
            // difficulty 7
            { question: "Which verb is used with 'I' — 'am,' 'is,' or 'are'?", answer: "Am", difficulty: 7 },
            { question: "Which verb is used with 'he / she / it'?", answer: "Is", difficulty: 7 },
            { question: "Which verb is used with 'they'?", answer: "Are", difficulty: 7 },
            { question: "What do we call a word that replaces a noun?", answer: "A pronoun", difficulty: 7 },
            // difficulty 8
            { question: "What do we add to a verb to make it past tense (regular)?", answer: "-ed (e.g., walk → walked)", difficulty: 8 },
            { question: "What is the past tense of 'eat'?", answer: "Ate", difficulty: 8 },
            { question: "What is the past tense of 'run'?", answer: "Ran", difficulty: 8 },
            { question: "What do we add to most nouns to make them plural?", answer: "-s or -es", difficulty: 8 },
            // difficulty 9
            { question: "What is the article we use before a vowel sound?", answer: "An", difficulty: 9 },
            { question: "What article do we use before a consonant sound?", answer: "A", difficulty: 9 },
            { question: "What is the plural of 'mouse'?", answer: "Mice", difficulty: 9 },
            { question: "What is the plural of 'foot'?", answer: "Feet", difficulty: 9 },
            // difficulty 10
            { question: "What is the plural of 'child'?", answer: "Children", difficulty: 10 },
            { question: "What is the plural of 'tooth'?", answer: "Teeth", difficulty: 10 },
            { question: "What is the plural of 'man'?", answer: "Men", difficulty: 10 },
            { question: "What is the plural of 'woman'?", answer: "Women", difficulty: 10 },
            // difficulty 11
            { question: "What is the past tense of 'go'?", answer: "Went", difficulty: 11 },
            { question: "What is the past tense of 'see'?", answer: "Saw", difficulty: 11 },
            { question: "What is the past tense of 'have'?", answer: "Had", difficulty: 11 },
            { question: "What is the past tense of 'make'?", answer: "Made", difficulty: 11 },
            // difficulty 12
            { question: "What do we call the words: 'a,' 'an,' and 'the'?", answer: "Articles", difficulty: 12 },
            { question: "What do we call a word that connects two sentences or clauses?", answer: "A conjunction (e.g., and, but, because)", difficulty: 12 },
            { question: "What is a 'prefix'?", answer: "A word part added to the beginning of a word", difficulty: 12 },
            { question: "What is a 'suffix'?", answer: "A word part added to the end of a word", difficulty: 12 },
            // difficulty 13
            { question: "How do you spell the number 40?", answer: "Forty (NOT 'fourty')", difficulty: 13 },
            { question: "How do you spell the number 12?", answer: "Twelve", difficulty: 13 },
            { question: "How do you spell the number 8?", answer: "Eight", difficulty: 13 },
            { question: "How do you spell the number 13?", answer: "Thirteen", difficulty: 13 },
            // difficulty 14
            { question: "What does 'synonym' mean?", answer: "A word with the same meaning", difficulty: 14 },
            { question: "What is an 'antonym'?", answer: "A word with the opposite meaning", difficulty: 14 },
            { question: "What is a 'homophone'?", answer: "Words that sound the same but have different meanings", difficulty: 14 },
            { question: "What does 'idiom' mean?", answer: "A phrase whose meaning is different from the literal words", difficulty: 14 },
            // difficulty 15
            { question: "What is the longest word you can type with only the left hand?", answer: "Stewardesses", difficulty: 15 },
            { question: "What is a 'palindrome'?", answer: "A word or sentence that reads the same forward and backward", difficulty: 15 },
            { question: "What is 'onomatopoeia'?", answer: "A word that imitates the sound it describes (e.g., buzz, bang)", difficulty: 15 },
            { question: "What is the subjunctive mood used for?", answer: "To express wishes, hypothetical situations, or doubts", difficulty: 15 }
        ]
    },

    general: {
        name: "🌍 General",
        questions: [
            // difficulty 1
            { question: "How many sides does a triangle have?", answer: "3", difficulty: 1 },
            { question: "How many days are in a week?", answer: "7", difficulty: 1 },
            { question: "What color is the sky on a clear day?", answer: "Blue", difficulty: 1 },
            { question: "How many fingers does a human have?", answer: "10", difficulty: 1 },
            // difficulty 2
            { question: "What animal is known as 'the king of the jungle'?", answer: "Lion", difficulty: 2 },
            { question: "What do we call a baby cat?", answer: "A kitten", difficulty: 2 },
            { question: "What do we call a baby dog?", answer: "A puppy", difficulty: 2 },
            { question: "How many eyes does a human have?", answer: "2", difficulty: 2 },
            // difficulty 3
            { question: "How many hours are in a day?", answer: "24", difficulty: 3 },
            { question: "How many days are in a year?", answer: "365", difficulty: 3 },
            { question: "How many minutes are in an hour?", answer: "60", difficulty: 3 },
            { question: "What is the opposite of 'north'?", answer: "South", difficulty: 3 },
            // difficulty 4
            { question: "What do bees make?", answer: "Honey", difficulty: 4 },
            { question: "What do cows give us?", answer: "Milk", difficulty: 4 },
            { question: "What do we call frozen water?", answer: "Ice", difficulty: 4 },
            { question: "What color is grass?", answer: "Green", difficulty: 4 },
            // difficulty 5
            { question: "Which planet do we live on?", answer: "Earth", difficulty: 5 },
            { question: "What is the name of our star?", answer: "The Sun", difficulty: 5 },
            { question: "What is the largest ocean on Earth?", answer: "The Pacific Ocean", difficulty: 5 },
            { question: "How many planets are in our Solar System?", answer: "8", difficulty: 5 },
            // difficulty 6
            { question: "What is the opposite of 'north'?", answer: "South", difficulty: 6 },
            { question: "What do we call a person who studies stars?", answer: "An astronomer", difficulty: 6 },
            { question: "What is the capital of England?", answer: "London", difficulty: 6 },
            { question: "What is the largest continent?", answer: "Asia", difficulty: 6 },
            // difficulty 7
            { question: "How many months are in a year?", answer: "12", difficulty: 7 },
            { question: "How many days does February usually have?", answer: "28 (29 in a leap year)", difficulty: 7 },
            { question: "What do we call the season after summer?", answer: "Autumn / Fall", difficulty: 7 },
            { question: "How many weeks are in a year?", answer: "52", difficulty: 7 },
            // difficulty 8
            { question: "How many colors are in a rainbow?", answer: "7", difficulty: 8 },
            { question: "What are the colors of the rainbow?", answer: "Red, Orange, Yellow, Green, Blue, Indigo, Violet", difficulty: 8 },
            { question: "What force keeps us on the ground?", answer: "Gravity", difficulty: 8 },
            { question: "What is the boiling point of water in Celsius?", answer: "100°C", difficulty: 8 },
            // difficulty 9
            { question: "What is the capital of France?", answer: "Paris", difficulty: 9 },
            { question: "What is the capital of Germany?", answer: "Berlin", difficulty: 9 },
            { question: "What is the capital of the USA?", answer: "Washington D.C.", difficulty: 9 },
            { question: "What is the capital of Japan?", answer: "Tokyo", difficulty: 9 },
            // difficulty 10
            { question: "How many legs does a spider have?", answer: "8", difficulty: 10 },
            { question: "How many legs does an insect have?", answer: "6", difficulty: 10 },
            { question: "How many bones does an adult human body have?", answer: "206", difficulty: 10 },
            { question: "What organ pumps blood in the human body?", answer: "The heart", difficulty: 10 },
            // difficulty 11
            { question: "What color do you get when you mix red and white?", answer: "Pink", difficulty: 11 },
            { question: "What color do you get when you mix blue and yellow?", answer: "Green", difficulty: 11 },
            { question: "What color do you get when you mix red and blue?", answer: "Purple", difficulty: 11 },
            { question: "What are the three primary colors of light?", answer: "Red, Green, Blue", difficulty: 11 },
            // difficulty 12
            { question: "What is the largest planet in our Solar System?", answer: "Jupiter", difficulty: 12 },
            { question: "What is the smallest planet in our Solar System?", answer: "Mercury", difficulty: 12 },
            { question: "What is the name of the galaxy we live in?", answer: "The Milky Way", difficulty: 12 },
            { question: "How long does it take the Earth to orbit the Sun?", answer: "One year / 365 days", difficulty: 12 },
            // difficulty 13
            { question: "What is water made of?", answer: "H₂O (hydrogen and oxygen)", difficulty: 13 },
            { question: "What is the chemical symbol for gold?", answer: "Au", difficulty: 13 },
            { question: "What is the chemical symbol for oxygen?", answer: "O", difficulty: 13 },
            { question: "What is the hardest natural substance on Earth?", answer: "Diamond", difficulty: 13 },
            // difficulty 14
            { question: "What is the fastest land animal?", answer: "Cheetah", difficulty: 14 },
            { question: "What is the largest animal in the world?", answer: "Blue whale", difficulty: 14 },
            { question: "What is the tallest animal on Earth?", answer: "Giraffe", difficulty: 14 },
            { question: "What is the deepest point in the ocean?", answer: "The Mariana Trench", difficulty: 14 },
            // difficulty 15
            { question: "How many continents are there on Earth?", answer: "7", difficulty: 15 },
            { question: "What is the name of the theory that explains the origin of the universe?", answer: "The Big Bang Theory", difficulty: 15 },
            { question: "What is the speed of light?", answer: "Approximately 300,000 km/s", difficulty: 15 },
            { question: "What is the name of the process by which plants make food?", answer: "Photosynthesis", difficulty: 15 }
        ]
    },

    food: {
        name: "🍕 Food",
        questions: [
            // difficulty 1
            { question: "What color is a lemon?", answer: "Yellow", difficulty: 1 },
            { question: "What color is an orange?", answer: "Orange", difficulty: 1 },
            { question: "What color is a tomato?", answer: "Red", difficulty: 1 },
            { question: "What do we put on top of a birthday cake?", answer: "Candles", difficulty: 1 },
            // difficulty 2
            { question: "What do we call the morning meal?", answer: "Breakfast", difficulty: 2 },
            { question: "What do we call the evening meal?", answer: "Dinner / Supper", difficulty: 2 },
            { question: "What do we call the midday meal?", answer: "Lunch", difficulty: 2 },
            { question: "What is bread made from?", answer: "Flour / wheat", difficulty: 2 },
            // difficulty 3
            { question: "What color is a ripe banana?", answer: "Yellow", difficulty: 3 },
            { question: "What color is a cucumber?", answer: "Green", difficulty: 3 },
            { question: "What color is a strawberry?", answer: "Red", difficulty: 3 },
            { question: "What do we call a drink made from squeezed fruit?", answer: "Juice", difficulty: 3 },
            // difficulty 4
            { question: "What country did pizza originally come from?", answer: "Italy", difficulty: 4 },
            { question: "What country is sushi from?", answer: "Japan", difficulty: 4 },
            { question: "What country is the croissant from?", answer: "France", difficulty: 4 },
            { question: "What country is paella from?", answer: "Spain", difficulty: 4 },
            // difficulty 5
            { question: "What drink is made from grapes?", answer: "Wine / Grape juice", difficulty: 5 },
            { question: "What fruit is orange juice made from?", answer: "Oranges", difficulty: 5 },
            { question: "What is butter made from?", answer: "Cream / milk", difficulty: 5 },
            { question: "What is the main ingredient in hummus?", answer: "Chickpeas", difficulty: 5 },
            // difficulty 6
            { question: "How many sides does a pizza slice usually have?", answer: "3 (it's a triangle)", difficulty: 6 },
            { question: "How many eggs are in a dozen?", answer: "12", difficulty: 6 },
            { question: "What do we call a cooked piece of beef?", answer: "A steak", difficulty: 6 },
            { question: "What do we call food that has not been cooked?", answer: "Raw food", difficulty: 6 },
            // difficulty 7
            { question: "What vegetable makes you cry when you cut it?", answer: "Onion", difficulty: 7 },
            { question: "What spice is known as the most expensive in the world?", answer: "Saffron", difficulty: 7 },
            { question: "What is 'tofu' made from?", answer: "Soybeans", difficulty: 7 },
            { question: "What do we call meat that is not cooked at all and is preserved with salt?", answer: "Cured meat", difficulty: 7 },
            // difficulty 8
            { question: "What is the main ingredient in guacamole?", answer: "Avocado", difficulty: 8 },
            { question: "What are the two main ingredients in a traditional omelette?", answer: "Eggs and butter", difficulty: 8 },
            { question: "What is 'pesto' made from?", answer: "Basil, pine nuts, parmesan, and olive oil", difficulty: 8 },
            { question: "What is the main ingredient in a Caesar salad dressing?", answer: "Anchovies, parmesan, egg, and lemon", difficulty: 8 },
            // difficulty 9
            { question: "What is sushi wrapped in?", answer: "Seaweed / Nori", difficulty: 9 },
            { question: "What is 'ramen'?", answer: "Japanese noodle soup", difficulty: 9 },
            { question: "What is 'tapas'?", answer: "Small Spanish snack dishes", difficulty: 9 },
            { question: "What is 'dim sum'?", answer: "Small Chinese dishes served in steamer baskets", difficulty: 9 },
            // difficulty 10
            { question: "What is the most popular hot drink in the world?", answer: "Tea", difficulty: 10 },
            { question: "What is 'espresso'?", answer: "A strong concentrated coffee", difficulty: 10 },
            { question: "What is 'kombucha'?", answer: "A fermented tea drink", difficulty: 10 },
            { question: "What is the difference between white and dark chocolate?", answer: "White has no cocoa solids; dark has high cocoa content", difficulty: 10 },
            // difficulty 11
            { question: "What is chocolate made from?", answer: "Cocoa beans", difficulty: 11 },
            { question: "What nut is used to make peanut butter?", answer: "Peanut", difficulty: 11 },
            { question: "What is 'brie'?", answer: "A soft French cheese", difficulty: 11 },
            { question: "What spice gives curry its yellow color?", answer: "Turmeric", difficulty: 11 },
            // difficulty 12
            { question: "How many flavors does Neapolitan ice cream have?", answer: "3 (chocolate, vanilla, strawberry)", difficulty: 12 },
            { question: "What is 'prosciutto'?", answer: "Italian cured ham", difficulty: 12 },
            { question: "What is the difference between 'jam' and 'jelly'?", answer: "Jam has fruit pieces; jelly is smooth and clear", difficulty: 12 },
            { question: "What is 'miso soup' made from?", answer: "Fermented soybean paste", difficulty: 12 },
            // difficulty 13
            { question: "What is a 'BLT' sandwich made of?", answer: "Bacon, Lettuce, Tomato", difficulty: 13 },
            { question: "What is 'crème brûlée'?", answer: "A French dessert with a burnt caramel topping", difficulty: 13 },
            { question: "What is 'tiramisu' made from?", answer: "Coffee, mascarpone cheese, and ladyfinger biscuits", difficulty: 13 },
            { question: "What country is 'kimchi' from?", answer: "South Korea", difficulty: 13 },
            // difficulty 14
            { question: "What fruit has its seeds on the outside?", answer: "Strawberry", difficulty: 14 },
            { question: "What is 'umami'?", answer: "The fifth basic taste, described as savory", difficulty: 14 },
            { question: "What is 'sous vide' cooking?", answer: "Cooking food in a vacuum-sealed bag in temperature-controlled water", difficulty: 14 },
            { question: "What is the difference between 'baking soda' and 'baking powder'?", answer: "Baking soda is pure NaHCO₃; baking powder also contains an acid", difficulty: 14 },
            // difficulty 15
            { question: "What fruit is called 'the king of fruits'?", answer: "Mango or Durian", difficulty: 15 },
            { question: "What is the Maillard reaction?", answer: "A chemical reaction between amino acids and sugars that browns food when cooked", difficulty: 15 },
            { question: "What is 'fermentation' in food?", answer: "A process where microorganisms convert sugars into alcohol or acids", difficulty: 15 },
            { question: "What does 'al dente' mean in cooking?", answer: "Pasta cooked to be firm to the bite", difficulty: 15 }
        ]
    },
    technology: {
        name: "💻 Technology",
        questions: [
            // difficulty 1 — 10 points
            { question: "What does 'PC' stand for?", answer: "Personal Computer", difficulty: 1 },
            { question: "What do you use to type on a computer?", answer: "Keyboard", difficulty: 1 },
            { question: "What does 'TV' stand for?", answer: "Television", difficulty: 1 },
            { question: "What device do you use to take photos?", answer: "Camera", difficulty: 1 },

            // difficulty 2 — 20 points
            { question: "What is Wi-Fi used for?", answer: "Wireless internet connection", difficulty: 2 },
            { question: "What does 'USB' stand for?", answer: "Universal Serial Bus", difficulty: 2 },
            { question: "What do you click with on a computer?", answer: "Mouse", difficulty: 2 },
            { question: "What is the screen of a laptop called?", answer: "Display / Monitor", difficulty: 2 },

            // difficulty 3 — 30 points
            { question: "What does 'WWW' stand for?", answer: "World Wide Web", difficulty: 3 },
            { question: "What is an 'app' short for?", answer: "Application", difficulty: 3 },
            { question: "What company made the iPhone?", answer: "Apple", difficulty: 3 },
            { question: "What does 'SMS' stand for?", answer: "Short Message Service", difficulty: 3 },

            // difficulty 4 — 40 points
            { question: "What is the most popular search engine?", answer: "Google", difficulty: 4 },
            { question: "What does 'RAM' stand for?", answer: "Random Access Memory", difficulty: 4 },
            { question: "What social media platform uses a bird logo?", answer: "Twitter / X", difficulty: 4 },
            { question: "What do we call unwanted email messages?", answer: "Spam", difficulty: 4 },

            // difficulty 5 — 50 points
            { question: "What is the operating system made by Apple for Mac?", answer: "macOS", difficulty: 5 },
            { question: "What does 'GPS' stand for?", answer: "Global Positioning System", difficulty: 5 },
            { question: "What file format is commonly used for photos?", answer: "JPEG / PNG", difficulty: 5 },
            { question: "What does 'URL' stand for?", answer: "Uniform Resource Locator", difficulty: 5 },

            // difficulty 6 — 60 points
            { question: "What does 'HTML' stand for?", answer: "HyperText Markup Language", difficulty: 6 },
            { question: "What is a 'browser'?", answer: "A program to access the internet (e.g., Chrome)", difficulty: 6 },
            { question: "What is 'Bluetooth' used for?", answer: "Short-range wireless data transfer", difficulty: 6 },
            { question: "What programming language is used for web page styling?", answer: "CSS", difficulty: 6 },

            // difficulty 7 — 70 points
            { question: "What does 'CPU' stand for?", answer: "Central Processing Unit", difficulty: 7 },
            { question: "What is the name of Apple's voice assistant?", answer: "Siri", difficulty: 7 },
            { question: "What does 'PDF' stand for?", answer: "Portable Document Format", difficulty: 7 },
            { question: "What is 'cloud storage'?", answer: "Saving files on remote internet servers", difficulty: 7 },

            // difficulty 8 — 80 points
            { question: "What language is primarily used for Android app development?", answer: "Java / Kotlin", difficulty: 8 },
            { question: "What is an 'IP address'?", answer: "A unique number identifying a device on a network", difficulty: 8 },
            { question: "What does 'VPN' stand for?", answer: "Virtual Private Network", difficulty: 8 },
            { question: "What is 'open source' software?", answer: "Software with publicly available source code", difficulty: 8 },

            // difficulty 9 — 90 points
            { question: "What is 'phishing' in cybersecurity?", answer: "A fake attempt to steal personal data online", difficulty: 9 },
            { question: "What does 'HTTP' stand for?", answer: "HyperText Transfer Protocol", difficulty: 9 },
            { question: "What is a 'firewall'?", answer: "A security system that controls network traffic", difficulty: 9 },
            { question: "What does 'SSD' stand for?", answer: "Solid State Drive", difficulty: 9 },

            // difficulty 10 — 100 points
            { question: "What is 'machine learning'?", answer: "A type of AI where computers learn from data", difficulty: 10 },
            { question: "What does 'API' stand for?", answer: "Application Programming Interface", difficulty: 10 },
            { question: "What is 'bandwidth' in networking?", answer: "The maximum data transfer rate of a network", difficulty: 10 },
            { question: "What programming language is most used for data science?", answer: "Python", difficulty: 10 },

            // difficulty 11 — 110 points
            { question: "What is 'DNS' and what does it do?", answer: "Domain Name System — translates domain names to IP addresses", difficulty: 11 },
            { question: "What is 'two-factor authentication'?", answer: "A security method using two verification steps to log in", difficulty: 11 },
            { question: "What does 'SQL' stand for?", answer: "Structured Query Language", difficulty: 11 },
            { question: "What is a 'compiler' in programming?", answer: "A program that translates code into machine language", difficulty: 11 },

            // difficulty 12 — 120 points
            { question: "What is 'latency' in networking?", answer: "The delay time for data to travel from source to destination", difficulty: 12 },
            { question: "What is the difference between TCP and UDP?", answer: "TCP is reliable and ordered; UDP is faster but not guaranteed", difficulty: 12 },
            { question: "What does 'OOP' stand for in programming?", answer: "Object-Oriented Programming", difficulty: 12 },
            { question: "What is 'version control' used for?", answer: "Tracking and managing changes in source code over time", difficulty: 12 },

            // difficulty 13 — 130 points
            { question: "What is a 'hash function' in cryptography?", answer: "A function that converts data into a fixed-size string (hash)", difficulty: 13 },
            { question: "What is 'Docker' used for in software development?", answer: "Creating and running apps in isolated containers", difficulty: 13 },
            { question: "What is 'recursion' in programming?", answer: "A function that calls itself to solve a problem", difficulty: 13 },
            { question: "What is the CAP theorem in distributed systems?", answer: "A system can only guarantee 2 of 3: Consistency, Availability, Partition tolerance", difficulty: 13 },

            // difficulty 14 — 140 points
            { question: "What is 'Big O notation' used for?", answer: "Describing the time or space complexity of an algorithm", difficulty: 14 },
            { question: "What is 'ACID' in database transactions?", answer: "Atomicity, Consistency, Isolation, Durability", difficulty: 14 },
            { question: "What is the difference between symmetric and asymmetric encryption?", answer: "Symmetric uses one key; asymmetric uses a public/private key pair", difficulty: 14 },
            { question: "What is a 'microservices architecture'?", answer: "An app built as small, independent services that communicate via APIs", difficulty: 14 },

            // difficulty 15 — 150 points
            { question: "What is 'sharding' in databases?", answer: "Splitting a database into smaller parts stored on different servers", difficulty: 15 },
            { question: "What is a 'Turing machine'?", answer: "A theoretical computing model that defines the limits of computation", difficulty: 15 },
            { question: "What is 'quantum entanglement' in quantum computing?", answer: "Two qubits are linked so the state of one instantly affects the other", difficulty: 15 },
            { question: "What is 'zero-knowledge proof' in cryptography?", answer: "A method to prove knowledge of data without revealing the data itself", difficulty: 15 }
        ]
    },
    history: {
        name: "🏛️ History",
        questions: [
            // difficulty 1
            { question: "What is the name of the first man who walked on the Moon?", answer: "Neil Armstrong", difficulty: 1 },
            { question: "What country built the Great Wall?", answer: "China", difficulty: 1 },
            { question: "What is the name of the famous clock tower in London?", answer: "Big Ben", difficulty: 1 },
            { question: "What country is the Eiffel Tower in?", answer: "France", difficulty: 1 },

            // difficulty 2
            { question: "Who was the first President of the United States?", answer: "George Washington", difficulty: 2 },
            { question: "What is the name of the ship that sank in 1912?", answer: "Titanic", difficulty: 2 },
            { question: "In which city did the 2004 Summer Olympics take place?", answer: "Athens, Greece", difficulty: 2 },
            { question: "What country did Christopher Columbus sail for?", answer: "Spain", difficulty: 2 },

            // difficulty 3
            { question: "What ancient wonder was located in Egypt?", answer: "The Great Pyramid of Giza", difficulty: 3 },
            { question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci", difficulty: 3 },
            { question: "What was the name of the first artificial satellite sent to space?", answer: "Sputnik", difficulty: 3 },
            { question: "In what year did World War II end?", answer: "1945", difficulty: 3 },

            // difficulty 4
            { question: "Who invented the telephone?", answer: "Alexander Graham Bell", difficulty: 4 },
            { question: "What empire built the Colosseum?", answer: "The Roman Empire", difficulty: 4 },
            { question: "What country was Napoleon Bonaparte from?", answer: "France (born in Corsica)", difficulty: 4 },
            { question: "What year did World War I begin?", answer: "1914", difficulty: 4 },

            // difficulty 5
            { question: "Who was the first woman to win a Nobel Prize?", answer: "Marie Curie", difficulty: 5 },
            { question: "What was the name of the first man-made object to reach space?", answer: "Sputnik 1", difficulty: 5 },
            { question: "Who wrote the Declaration of Independence?", answer: "Thomas Jefferson", difficulty: 5 },
            { question: "What ancient civilization built the pyramids?", answer: "The ancient Egyptians", difficulty: 5 },

            // difficulty 6
            { question: "Who was the leader of Nazi Germany during World War II?", answer: "Adolf Hitler", difficulty: 6 },
            { question: "What event started the French Revolution?", answer: "The storming of the Bastille (1789)", difficulty: 6 },
            { question: "What country first gave women the right to vote?", answer: "New Zealand (1893)", difficulty: 6 },
            { question: "Who discovered America in 1492?", answer: "Christopher Columbus", difficulty: 6 },

            // difficulty 7
            { question: "What war was fought between the North and South of the USA?", answer: "The American Civil War", difficulty: 7 },
            { question: "Who was the Egyptian queen known for her beauty and power?", answer: "Cleopatra", difficulty: 7 },
            { question: "What was the name of the policy of racial segregation in South Africa?", answer: "Apartheid", difficulty: 7 },
            { question: "In what year did the Berlin Wall fall?", answer: "1989", difficulty: 7 },

            // difficulty 8
            { question: "What empire was Julius Caesar a part of?", answer: "The Roman Empire", difficulty: 8 },
            { question: "Who gave the famous 'I Have a Dream' speech?", answer: "Martin Luther King Jr.", difficulty: 8 },
            { question: "What was the name of the first nuclear bomb dropped in war?", answer: "Little Boy (dropped on Hiroshima)", difficulty: 8 },
            { question: "In what year did the Russian Revolution take place?", answer: "1917", difficulty: 8 },

            // difficulty 9
            { question: "Who was the first Emperor of China?", answer: "Qin Shi Huang", difficulty: 9 },
            { question: "What was the 'Cold War'?", answer: "A political and military tension between the USA and Soviet Union after WWII", difficulty: 9 },
            { question: "What year did the Soviet Union collapse?", answer: "1991", difficulty: 9 },
            { question: "Who was the leader of the Soviet Union during most of World War II?", answer: "Joseph Stalin", difficulty: 9 },

            // difficulty 10
            { question: "What was the 'Silk Road'?", answer: "An ancient trade route connecting China to Europe", difficulty: 10 },
            { question: "Who was the first person to circumnavigate the globe?", answer: "Ferdinand Magellan (his crew completed it)", difficulty: 10 },
            { question: "What was the Black Death?", answer: "A devastating plague epidemic in 14th-century Europe", difficulty: 10 },
            { question: "What year did the first Moon landing happen?", answer: "1969", difficulty: 10 },

            // difficulty 11
            { question: "Who was the last Tsar of Russia?", answer: "Nicholas II", difficulty: 11 },
            { question: "What was the 'Manhattan Project'?", answer: "The secret US program to develop the atomic bomb during WWII", difficulty: 11 },
            { question: "What was the main cause of the Hundred Years' War?", answer: "A dispute over the French throne between England and France", difficulty: 11 },
            { question: "What treaty ended World War I?", answer: "The Treaty of Versailles (1919)", difficulty: 11 },

            // difficulty 12
            { question: "Who was Genghis Khan?", answer: "The founder and leader of the Mongol Empire", difficulty: 12 },
            { question: "What was the 'Marshall Plan'?", answer: "A US program to rebuild Western Europe after World War II", difficulty: 12 },
            { question: "What is the Magna Carta?", answer: "A 1215 English charter limiting the power of the king", difficulty: 12 },
            { question: "What caused the Great Depression?", answer: "The 1929 stock market crash and global financial collapse", difficulty: 12 },

            // difficulty 13
            { question: "What was the main purpose of the League of Nations?", answer: "To maintain world peace after World War I", difficulty: 13 },
            { question: "What is the 'Reconquista'?", answer: "The Christian reconquest of the Iberian Peninsula from Muslim rule", difficulty: 13 },
            { question: "Who was the first leader of the Soviet Union?", answer: "Vladimir Lenin", difficulty: 13 },
            { question: "What was Operation Barbarossa?", answer: "Nazi Germany's invasion of the Soviet Union in 1941", difficulty: 13 },

            // difficulty 14
            { question: "What was the significance of the Battle of Thermopylae?", answer: "A small Greek force held off a massive Persian army in 480 BC", difficulty: 14 },
            { question: "What was the 'Scramble for Africa'?", answer: "The rapid colonization of Africa by European powers in the late 19th century", difficulty: 14 },
            { question: "What was the Weimar Republic?", answer: "The German democratic government that existed between WWI and Hitler's rise", difficulty: 14 },
            { question: "What caused the fall of the Western Roman Empire?", answer: "A combination of military invasions, economic troubles, and political instability", difficulty: 14 },

            // difficulty 15
            { question: "What was the Sykes-Picot Agreement?", answer: "A 1916 secret deal dividing the Middle East between Britain and France", difficulty: 15 },
            { question: "What was the significance of the Battle of Hastings (1066)?", answer: "William the Conqueror defeated King Harold and became King of England", difficulty: 15 },
            { question: "What was the Peloponnesian War?", answer: "A war between Athens and Sparta that reshaped ancient Greece (431–404 BC)", difficulty: 15 },
            { question: "What was the 'Iron Curtain'?", answer: "The ideological and physical boundary dividing Europe between Western and Soviet-controlled blocs", difficulty: 15 }
        ]
    },
    religion: {
        name: "🕊️ Religion",
        questions: [
            // difficulty 1
            { question: "What is the holy book of Christians called?", answer: "The Bible", difficulty: 1 },
            { question: "What is the holy book of Muslims called?", answer: "The Quran", difficulty: 1 },
            { question: "What is the holy book of Jews called?", answer: "The Torah", difficulty: 1 },
            { question: "What day is considered the holy day of rest in Christianity?", answer: "Sunday", difficulty: 1 },

            // difficulty 2
            { question: "What religion was Jesus Christ the founder of?", answer: "Christianity", difficulty: 2 },
            { question: "What religion do Muslims follow?", answer: "Islam", difficulty: 2 },
            { question: "What religion was founded by the Buddha?", answer: "Buddhism", difficulty: 2 },
            { question: "In which city was Jesus Christ born?", answer: "Bethlehem", difficulty: 2 },

            // difficulty 3
            { question: "What is the name of the Muslim holy city in Saudi Arabia?", answer: "Mecca", difficulty: 3 },
            { question: "What is the name of the Christian celebration of Jesus's birth?", answer: "Christmas", difficulty: 3 },
            { question: "What do Christians celebrate on Easter?", answer: "The resurrection of Jesus Christ", difficulty: 3 },
            { question: "What is the place of worship for Muslims called?", answer: "A mosque", difficulty: 3 },

            // difficulty 4
            { question: "What is the place of worship for Christians called?", answer: "A church", difficulty: 4 },
            { question: "What is the place of worship for Jews called?", answer: "A synagogue", difficulty: 4 },
            { question: "What is the place of worship for Buddhists called?", answer: "A temple", difficulty: 4 },
            { question: "How many days did God take to create the world according to the Bible?", answer: "6 days (rested on the 7th)", difficulty: 4 },

            // difficulty 5
            { question: "What is the name of the first man in the Bible?", answer: "Adam", difficulty: 5 },
            { question: "What is the name of the first woman in the Bible?", answer: "Eve", difficulty: 5 },
            { question: "What is the name of the garden where Adam and Eve lived?", answer: "The Garden of Eden", difficulty: 5 },
            { question: "How many apostles did Jesus have?", answer: "12", difficulty: 5 },

            // difficulty 6
            { question: "What are the five pillars of Islam?", answer: "Faith, Prayer, Charity, Fasting, Pilgrimage (Hajj)", difficulty: 6 },
            { question: "What is the name of the Islamic fasting month?", answer: "Ramadan", difficulty: 6 },
            { question: "What is the name of the Jewish day of rest?", answer: "Shabbat (Sabbath)", difficulty: 6 },
            { question: "What is 'karma' in Hinduism and Buddhism?", answer: "The law of cause and effect — good actions bring good results", difficulty: 6 },

            // difficulty 7
            { question: "What is the name of the Hindu god of destruction?", answer: "Shiva", difficulty: 7 },
            { question: "What is the name of the Hindu god of preservation?", answer: "Vishnu", difficulty: 7 },
            { question: "What is 'nirvana' in Buddhism?", answer: "A state of perfect peace and freedom from suffering", difficulty: 7 },
            { question: "Who was the first pope of the Catholic Church?", answer: "Saint Peter", difficulty: 7 },

            // difficulty 8
            { question: "What are the Ten Commandments?", answer: "A set of divine laws given by God to Moses in the Bible", difficulty: 8 },
            { question: "What is the name of the Jewish New Year?", answer: "Rosh Hashanah", difficulty: 8 },
            { question: "What is 'jihad' in Islam?", answer: "A spiritual struggle or effort; can also mean defending the faith", difficulty: 8 },
            { question: "What is the name of the Sikh holy book?", answer: "Guru Granth Sahib", difficulty: 8 },

            // difficulty 9
            { question: "What is the name of the holiest site in Judaism?", answer: "The Western Wall (Wailing Wall) in Jerusalem", difficulty: 9 },
            { question: "What is 'reincarnation'?", answer: "The belief that the soul is reborn into a new body after death", difficulty: 9 },
            { question: "What religion believes in the caste system?", answer: "Hinduism", difficulty: 9 },
            { question: "What is the name of the Zoroastrian holy text?", answer: "The Avesta", difficulty: 9 },

            // difficulty 10
            { question: "What is the difference between Sunni and Shia Islam?", answer: "They disagree on who should have led Islam after the Prophet Muhammad", difficulty: 10 },
            { question: "What is the name of the Buddhist sacred text?", answer: "Tripitaka (Pali Canon)", difficulty: 10 },
            { question: "What is 'monotheism'?", answer: "The belief in only one God", difficulty: 10 },
            { question: "What is 'polytheism'?", answer: "The belief in multiple gods", difficulty: 10 },

            // difficulty 11
            { question: "What is the name of the Catholic leader who lives in Vatican City?", answer: "The Pope", difficulty: 11 },
            { question: "What is 'the Holy Trinity' in Christianity?", answer: "God the Father, the Son (Jesus), and the Holy Spirit", difficulty: 11 },
            { question: "What is 'the Hajj'?", answer: "The Islamic pilgrimage to Mecca that all Muslims must make once if able", difficulty: 11 },
            { question: "What is the name of the Jewish holiday of lights?", answer: "Hanukkah", difficulty: 11 },

            // difficulty 12
            { question: "What is 'the Reformation'?", answer: "A 16th-century movement that challenged the Catholic Church and led to Protestantism", difficulty: 12 },
            { question: "Who founded the Sikh religion?", answer: "Guru Nanak", difficulty: 12 },
            { question: "What is 'the Eightfold Path' in Buddhism?", answer: "A guide to ethical living and the path to end suffering", difficulty: 12 },
            { question: "What is 'Original Sin' in Christianity?", answer: "The inherited sinful nature of humanity from Adam and Eve's disobedience", difficulty: 12 },

            // difficulty 13
            { question: "What is the name of the Islamic law system?", answer: "Sharia", difficulty: 13 },
            { question: "What is 'the Talmud' in Judaism?", answer: "A collection of rabbinical writings interpreting the Torah", difficulty: 13 },
            { question: "What are the 'Four Noble Truths' in Buddhism?", answer: "Life involves suffering; suffering has a cause; it can end; there is a path to end it", difficulty: 13 },
            { question: "What is 'transubstantiation' in Catholicism?", answer: "The belief that bread and wine become the actual body and blood of Christ during Mass", difficulty: 13 },

            // difficulty 14
            { question: "What was the Council of Nicaea and why was it important?", answer: "A 325 AD council that established core Christian doctrine, including the nature of Jesus", difficulty: 14 },
            { question: "What is the 'Great Schism' of 1054?", answer: "The split of Christianity into the Roman Catholic and Eastern Orthodox churches", difficulty: 14 },
            { question: "What is 'Sufism'?", answer: "A mystical branch of Islam focused on inner spiritual experience", difficulty: 14 },
            { question: "What is the Kabbalah?", answer: "A form of Jewish mysticism that explores the hidden meaning of scripture", difficulty: 14 },

            // difficulty 15
            { question: "What is 'eschatology' in theology?", answer: "The study of end times, death, judgment, and the afterlife", difficulty: 15 },
            { question: "What is the difference between 'exegesis' and 'eisegesis'?", answer: "Exegesis draws meaning out of text; eisegesis projects meaning into the text", difficulty: 15 },
            { question: "What is the 'Nicene Creed'?", answer: "A statement of Christian faith established at the Council of Nicaea in 325 AD", difficulty: 15 },
            { question: "What is 'apophatic theology'?", answer: "Describing God only by what He is not, since His nature is beyond human understanding", difficulty: 15 }
        ]
    },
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
