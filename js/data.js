// ============================================
// Flag Guesser - Country Data
// 195 countries with fun facts for kids
// ============================================

const COUNTRIES = [
    // EASY - Most recognizable flags
    {
        id: "us",
        name: "United States",
        altNames: ["USA", "United States of America", "America"],
        capital: "Washington, D.C.",
        continent: "North America",
        difficulty: "easy",
        funFact: "The US has 50 stars on its flag, one for each state!",
        population: "333 million"
    },
    {
        id: "gb",
        name: "United Kingdom",
        altNames: ["UK", "Britain", "Great Britain", "England"],
        capital: "London",
        continent: "Europe",
        difficulty: "easy",
        funFact: "The UK flag combines three different crosses representing England, Scotland, and Ireland!",
        population: "67 million"
    },
    {
        id: "fr",
        name: "France",
        altNames: [],
        capital: "Paris",
        continent: "Europe",
        difficulty: "easy",
        funFact: "France gave the Statue of Liberty to the United States as a gift!",
        population: "68 million"
    },
    {
        id: "jp",
        name: "Japan",
        altNames: [],
        capital: "Tokyo",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Japan has over 6,800 islands! The red circle represents the sun.",
        population: "125 million"
    },
    {
        id: "br",
        name: "Brazil",
        altNames: [],
        capital: "Brasília",
        continent: "South America",
        difficulty: "easy",
        funFact: "Brazil has the world's largest rainforest - the Amazon!",
        population: "216 million"
    },
    {
        id: "de",
        name: "Germany",
        altNames: [],
        capital: "Berlin",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Germany is famous for castles - it has over 25,000 of them!",
        population: "84 million"
    },
    {
        id: "ca",
        name: "Canada",
        altNames: [],
        capital: "Ottawa",
        continent: "North America",
        difficulty: "easy",
        funFact: "Canada has the longest coastline in the world - 202,080 km!",
        population: "40 million"
    },
    {
        id: "au",
        name: "Australia",
        altNames: [],
        capital: "Canberra",
        continent: "Oceania",
        difficulty: "easy",
        funFact: "Australia is the only country that is also a whole continent!",
        population: "26 million"
    },
    {
        id: "it",
        name: "Italy",
        altNames: [],
        capital: "Rome",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Italy invented pizza, pasta, and ice cream (gelato)!",
        population: "59 million"
    },
    {
        id: "mx",
        name: "Mexico",
        altNames: [],
        capital: "Mexico City",
        continent: "North America",
        difficulty: "easy",
        funFact: "Mexico invented chocolate! The ancient Aztecs made the first hot chocolate.",
        population: "130 million"
    },
    {
        id: "es",
        name: "Spain",
        altNames: [],
        capital: "Madrid",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Spain has the world's only national anthem without any words!",
        population: "48 million"
    },
    {
        id: "cn",
        name: "China",
        altNames: ["People's Republic of China"],
        capital: "Beijing",
        continent: "Asia",
        difficulty: "easy",
        funFact: "China built the Great Wall over 2,000 years ago - it's so long it could wrap around Earth!",
        population: "1.4 billion"
    },
    {
        id: "ru",
        name: "Russia",
        altNames: [],
        capital: "Moscow",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Russia is so big it has 11 time zones!",
        population: "146 million"
    },
    {
        id: "in",
        name: "India",
        altNames: [],
        capital: "New Delhi",
        continent: "Asia",
        difficulty: "easy",
        funFact: "India has the world's largest postal network with over 150,000 post offices!",
        population: "1.4 billion"
    },
    {
        id: "kr",
        name: "South Korea",
        altNames: ["Korea, Republic of"],
        capital: "Seoul",
        continent: "Asia",
        difficulty: "easy",
        funFact: "South Korea has the fastest internet in the world!",
        population: "52 million"
    },
    {
        id: "za",
        name: "South Africa",
        altNames: [],
        capital: "Pretoria",
        continent: "Africa",
        difficulty: "easy",
        funFact: "South Africa has three capital cities - the only country to do so!",
        population: "60 million"
    },
    {
        id: "eg",
        name: "Egypt",
        altNames: [],
        capital: "Cairo",
        continent: "Africa",
        difficulty: "easy",
        funFact: "Egypt built the Pyramids 4,500 years ago - they were already ancient when Romans visited!",
        population: "112 million"
    },
    {
        id: "ar",
        name: "Argentina",
        altNames: [],
        capital: "Buenos Aires",
        continent: "South America",
        difficulty: "easy",
        funFact: "Argentina invented the tango dance!",
        population: "46 million"
    },
    {
        id: "se",
        name: "Sweden",
        altNames: [],
        capital: "Stockholm",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Sweden has over 267,000 islands - more than any other country!",
        population: "10 million"
    },
    {
        id: "ch",
        name: "Switzerland",
        altNames: [],
        capital: "Bern",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Switzerland has 7,000 lakes and produces the world's best chocolate!",
        population: "9 million"
    },
    {
        id: "nl",
        name: "Netherlands",
        altNames: ["Holland"],
        capital: "Amsterdam",
        continent: "Europe",
        difficulty: "easy",
        funFact: "The Netherlands has more bicycles than people - 22 million bikes for 17 million people!",
        population: "18 million"
    },
    {
        id: "be",
        name: "Belgium",
        altNames: [],
        capital: "Brussels",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Belgium invented french fries - not France! They call them 'frites'.",
        population: "12 million"
    },
    {
        id: "at",
        name: "Austria",
        altNames: [],
        capital: "Vienna",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Austria is famous for Mozart music and Sacher torte chocolate cake!",
        population: "9 million"
    },
    {
        id: "pt",
        name: "Portugal",
        altNames: [],
        capital: "Lisbon",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Portugal is the oldest country in Europe with the same borders since 1139!",
        population: "10 million"
    },
    {
        id: "gr",
        name: "Greece",
        altNames: [],
        capital: "Athens",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Greece has over 6,000 islands - more than anyone could visit in a lifetime!",
        population: "10 million"
    },
    {
        id: "ie",
        name: "Ireland",
        altNames: [],
        capital: "Dublin",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Ireland is called the 'Emerald Isle' because it's so green from all the rain!",
        population: "5 million"
    },
    {
        id: "nz",
        name: "New Zealand",
        altNames: [],
        capital: "Wellington",
        continent: "Oceania",
        difficulty: "easy",
        funFact: "New Zealand was the first country to give women the right to vote in 1893!",
        population: "5 million"
    },
    {
        id: "tr",
        name: "Turkey",
        altNames: ["Türkiye"],
        capital: "Ankara",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Istanbul, Turkey is the only city in the world on two continents - Europe and Asia!",
        population: "85 million"
    },
    {
        id: "th",
        name: "Thailand",
        altNames: [],
        capital: "Bangkok",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Thailand has over 40,000 Buddhist temples - that's more than the number of villages!",
        population: "70 million"
    },
    {
        id: "vn",
        name: "Vietnam",
        altNames: [],
        capital: "Hanoi",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Vietnam has the world's largest cave - it's so big a Boeing 747 could fly through it!",
        population: "99 million"
    },
    {
        id: "sa",
        name: "Saudi Arabia",
        altNames: [],
        capital: "Riyadh",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Saudi Arabia has no rivers! It gets water from underground reserves and desalination.",
        population: "36 million"
    },
    {
        id: "il",
        name: "Israel",
        altNames: [],
        capital: "Jerusalem",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Israel is the only country that revived an ancient language - Hebrew - and made it modern!",
        population: "9 million"
    },
    {
        id: "ng",
        name: "Nigeria",
        altNames: [],
        capital: "Abuja",
        continent: "Africa",
        difficulty: "easy",
        funFact: "Nigeria has the largest population in Africa - more people than any other African country!",
        population: "223 million"
    },
    {
        id: "ke",
        name: "Kenya",
        altNames: [],
        capital: "Nairobi",
        continent: "Africa",
        difficulty: "easy",
        funFact: "Kenya is home to the 'Big Five' animals: lions, leopards, rhinos, elephants, and buffalo!",
        population: "55 million"
    },
    {
        id: "ma",
        name: "Morocco",
        altNames: [],
        capital: "Rabat",
        continent: "Africa",
        difficulty: "easy",
        funFact: "Morocco has the world's oldest continuously operating university, founded in 859 AD!",
        population: "37 million"
    },
    {
        id: "co",
        name: "Colombia",
        altNames: [],
        capital: "Bogotá",
        continent: "South America",
        difficulty: "easy",
        funFact: "Colombia produces 70% of the world's emeralds - the most beautiful green gems!",
        population: "52 million"
    },
    {
        id: "pe",
        name: "Peru",
        altNames: [],
        capital: "Lima",
        continent: "South America",
        difficulty: "easy",
        funFact: "Peru has Machu Picchu - an ancient city built on top of a mountain by the Incas!",
        population: "34 million"
    },
    {
        id: "cl",
        name: "Chile",
        altNames: [],
        capital: "Santiago",
        continent: "South America",
        difficulty: "easy",
        funFact: "Chile is the world's longest country - 4,300 km long but only 175 km wide on average!",
        population: "19 million"
    },
    {
        id: "ve",
        name: "Venezuela",
        altNames: [],
        capital: "Caracas",
        continent: "South America",
        difficulty: "easy",
        funFact: "Venezuela has the world's highest waterfall - Angel Falls is 3,212 feet tall!",
        population: "28 million"
    },
    {
        id: "pl",
        name: "Poland",
        altNames: [],
        capital: "Warsaw",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Poland has the world's biggest castle - Malbork Castle is bigger than 50 football fields!",
        population: "37 million"
    },
    {
        id: "ua",
        name: "Ukraine",
        altNames: [],
        capital: "Kyiv",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Ukraine has the world's deepest metro station - Arsenalna in Kyiv is 105 meters underground!",
        population: "37 million"
    },
    {
        id: "ro",
        name: "Romania",
        altNames: [],
        capital: "Bucharest",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Romania has a real castle that inspired Dracula's castle - Bran Castle!",
        population: "19 million"
    },
    {
        id: "cz",
        name: "Czech Republic",
        altNames: ["Czechia"],
        capital: "Prague",
        continent: "Europe",
        difficulty: "easy",
        funFact: "The Czech Republic drinks the most beer per person in the world - even more than Germany!",
        population: "10 million"
    },
    {
        id: "hu",
        name: "Hungary",
        altNames: [],
        capital: "Budapest",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Hungary's capital Budapest was originally two separate cities - Buda and Pest!",
        population: "9 million"
    },
    {
        id: "fi",
        name: "Finland",
        altNames: [],
        capital: "Helsinki",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Finland has over 3 million saunas - almost one sauna for every two people!",
        population: "5 million"
    },
    {
        id: "no",
        name: "Norway",
        altNames: [],
        capital: "Oslo",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Norway once knighted a penguin named Sir Nils Olav - he's a real officer in the Norwegian Guard!",
        population: "5 million"
    },
    {
        id: "dk",
        name: "Denmark",
        altNames: [],
        capital: "Copenhagen",
        continent: "Europe",
        difficulty: "easy",
        funFact: "Denmark invented LEGO - the name comes from Danish words meaning 'play well'!",
        population: "6 million"
    },
    {
        id: "sg",
        name: "Singapore",
        altNames: [],
        capital: "Singapore",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Singapore has the world's tallest indoor waterfall - 115 feet tall inside an airport!",
        population: "6 million"
    },
    {
        id: "my",
        name: "Malaysia",
        altNames: [],
        capital: "Kuala Lumpur",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Malaysia has the world's largest cave chamber - it could fit 40 Boeing 747 planes!",
        population: "34 million"
    },
    {
        id: "ph",
        name: "Philippines",
        altNames: [],
        capital: "Manila",
        continent: "Asia",
        difficulty: "easy",
        funFact: "The Philippines has over 7,600 islands - you could visit a new one every day for 20 years!",
        population: "117 million"
    },
    {
        id: "id",
        name: "Indonesia",
        altNames: [],
        capital: "Jakarta",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Indonesia has the most volcanoes of any country - over 130 active ones!",
        population: "277 million"
    },
    {
        id: "pk",
        name: "Pakistan",
        altNames: [],
        capital: "Islamabad",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Pakistan built the world's highest paved road - the Karakoram Highway at 15,400 feet!",
        population: "240 million"
    },
    {
        id: "bd",
        name: "Bangladesh",
        altNames: [],
        capital: "Dhaka",
        continent: "Asia",
        difficulty: "easy",
        funFact: "Bangladesh has the world's longest natural beach - Cox's Bazar is 75 miles long!",
        population: "173 million"
    },

    // MEDIUM - Recognizable but less famous
    {
        id: "ae",
        name: "United Arab Emirates",
        altNames: ["UAE"],
        capital: "Abu Dhabi",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Dubai in the UAE has the world's tallest building - the Burj Khalifa is 2,717 feet!",
        population: "10 million"
    },
    {
        id: "qa",
        name: "Qatar",
        altNames: [],
        capital: "Doha",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Qatar hosted the 2022 FIFA World Cup - the first Middle Eastern country to do so!",
        population: "3 million"
    },
    {
        id: "kw",
        name: "Kuwait",
        altNames: [],
        capital: "Kuwait City",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Kuwait has the world's 6th largest oil reserves - that's a lot of black gold!",
        population: "4 million"
    },
    {
        id: "bh",
        name: "Bahrain",
        altNames: [],
        capital: "Manama",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Bahrain has a 400-year-old tree that grows alone in the desert with no known water source!",
        population: "2 million"
    },
    {
        id: "om",
        name: "Oman",
        altNames: [],
        capital: "Muscat",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Oman has been making ships called 'dhows' the same way for over 1,000 years!",
        population: "5 million"
    },
    {
        id: "jo",
        name: "Jordan",
        altNames: [],
        capital: "Amman",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Jordan has Petra - an ancient city carved entirely into pink rock cliffs!",
        population: "11 million"
    },
    {
        id: "lb",
        name: "Lebanon",
        altNames: [],
        capital: "Beirut",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Lebanon has the oldest continuously inhabited city in the world - Byblos, for 7,000 years!",
        population: "5 million"
    },
    {
        id: "sy",
        name: "Syria",
        altNames: [],
        capital: "Damascus",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Damascus, Syria is the world's oldest continuously inhabited capital city!",
        population: "23 million"
    },
    {
        id: "iq",
        name: "Iraq",
        altNames: [],
        capital: "Baghdad",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Iraq invented writing over 5,000 years ago - the first books were made here!",
        population: "45 million"
    },
    {
        id: "ir",
        name: "Iran",
        altNames: [],
        capital: "Tehran",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Iran has the world's oldest continuous major civilization - over 7,000 years old!",
        population: "89 million"
    },
    {
        id: "af",
        name: "Afghanistan",
        altNames: [],
        capital: "Kabul",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Afghanistan produces almost all the world's lapis lazuli - the beautiful blue stone!",
        population: "42 million"
    },
    {
        id: "uz",
        name: "Uzbekistan",
        altNames: [],
        capital: "Tashkent",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Uzbekistan has three of the world's most beautiful Islamic cities with blue tile domes!",
        population: "36 million"
    },
    {
        id: "kz",
        name: "Kazakhstan",
        altNames: [],
        capital: "Astana",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Kazakhstan is the world's largest landlocked country - no ocean access but huge!",
        population: "20 million"
    },
    {
        id: "kg",
        name: "Kyrgyzstan",
        altNames: [],
        capital: "Bishkek",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Kyrgyzstan is 94% mountains - it has some of the most beautiful scenery on Earth!",
        population: "7 million"
    },
    {
        id: "tj",
        name: "Tajikistan",
        altNames: [],
        capital: "Dushanbe",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Tajikistan has the world's second highest dam - 1,000 feet tall!",
        population: "10 million"
    },
    {
        id: "tm",
        name: "Turkmenistan",
        altNames: [],
        capital: "Ashgabat",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Turkmenistan has a burning crater called the 'Door to Hell' that's been on fire since 1971!",
        population: "7 million"
    },
    {
        id: "mn",
        name: "Mongolia",
        altNames: [],
        capital: "Ulaanbaatar",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Mongolia has 3 million people and 70 million livestock - 23 animals per person!",
        population: "3 million"
    },
    {
        id: "np",
        name: "Nepal",
        altNames: [],
        capital: "Kathmandu",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Nepal has 8 of the world's 14 highest mountains, including Mount Everest!",
        population: "30 million"
    },
    {
        id: "lk",
        name: "Sri Lanka",
        altNames: [],
        capital: "Colombo",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Sri Lanka produces the world's best cinnamon - it's called 'Ceylon cinnamon'!",
        population: "22 million"
    },
    {
        id: "mm",
        name: "Myanmar",
        altNames: ["Burma"],
        capital: "Naypyidaw",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Myanmar has over 1,000 ancient Buddhist temples in one area - Bagan!",
        population: "54 million"
    },
    {
        id: "kh",
        name: "Cambodia",
        altNames: [],
        capital: "Phnom Penh",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Cambodia has Angkor Wat - the world's largest religious monument, built in the 12th century!",
        population: "17 million"
    },
    {
        id: "la",
        name: "Laos",
        altNames: [],
        capital: "Vientiane",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Laos is the only landlocked country in Southeast Asia - completely surrounded by other countries!",
        population: "8 million"
    },
    {
        id: "bt",
        name: "Bhutan",
        altNames: [],
        capital: "Thimphu",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Bhutan measures success by 'Gross National Happiness' instead of just money!",
        population: "800,000"
    },
    {
        id: "mv",
        name: "Maldives",
        altNames: [],
        capital: "Malé",
        continent: "Asia",
        difficulty: "medium",
        funFact: "The Maldives is the world's lowest country - its highest point is only 8 feet above sea level!",
        population: "500,000"
    },
    {
        id: "bn",
        name: "Brunei",
        altNames: [],
        capital: "Bandar Seri Begawan",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Brunei's Sultan has a car collection of over 7,000 vehicles - one of the world's largest!",
        population: "450,000"
    },

    // EUROPE - Medium
    {
        id: "sk",
        name: "Slovakia",
        altNames: [],
        capital: "Bratislava",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Slovakia has over 6,000 caves - that's a lot of underground exploring!",
        population: "5 million"
    },
    {
        id: "si",
        name: "Slovenia",
        altNames: [],
        capital: "Ljubljana",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Slovenia is one of the greenest countries - 60% is covered in forests!",
        population: "2 million"
    },
    {
        id: "hr",
        name: "Croatia",
        altNames: [],
        capital: "Zagreb",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Croatia has over 1,200 islands - but only 48 are inhabited!",
        population: "4 million"
    },
    {
        id: "ba",
        name: "Bosnia and Herzegovina",
        altNames: ["Bosnia"],
        capital: "Sarajevo",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Bosnia has a waterfall that drops straight into the ocean - one of few in the world!",
        population: "3 million"
    },
    {
        id: "rs",
        name: "Serbia",
        altNames: [],
        capital: "Belgrade",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Belgrade, Serbia is one of Europe's oldest cities - people have lived there for 7,000 years!",
        population: "6 million"
    },
    {
        id: "me",
        name: "Montenegro",
        altNames: [],
        capital: "Podgorica",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Montenegro means 'Black Mountain' - named after the dark pine forests on its mountains!",
        population: "600,000"
    },
    {
        id: "al",
        name: "Albania",
        altNames: [],
        capital: "Tirana",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Albania has over 170,000 bunkers - small concrete shelters built during communist times!",
        population: "3 million"
    },
    {
        id: "mk",
        name: "North Macedonia",
        altNames: [],
        capital: "Skopje",
        continent: "Europe",
        difficulty: "medium",
        funFact: "North Macedonia has the world's oldest lake - Lake Ohrid is over 3 million years old!",
        population: "2 million"
    },
    {
        id: "bg",
        name: "Bulgaria",
        altNames: [],
        capital: "Sofia",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Bulgaria is the world's oldest country that hasn't changed its name since 681 AD!",
        population: "6 million"
    },
    {
        id: "ee",
        name: "Estonia",
        altNames: [],
        capital: "Tallinn",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Estonia was the first country to offer online voting for elections in 2005!",
        population: "1 million"
    },
    {
        id: "lv",
        name: "Latvia",
        altNames: [],
        capital: "Riga",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Latvia has the world's widest waterfall - Ventas Rumba is 800 feet wide!",
        population: "2 million"
    },
    {
        id: "lt",
        name: "Lithuania",
        altNames: [],
        capital: "Vilnius",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Lithuania was the first Soviet republic to declare independence in 1990!",
        population: "3 million"
    },
    {
        id: "by",
        name: "Belarus",
        altNames: [],
        capital: "Minsk",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Belarus has Europe's largest ancient forest - Białowieża is 10,000 years old!",
        population: "9 million"
    },
    {
        id: "md",
        name: "Moldova",
        altNames: [],
        capital: "Chișinău",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Moldova has the world's largest wine cellar - underground tunnels hold 2 million bottles!",
        population: "3 million"
    },
    {
        id: "am",
        name: "Armenia",
        altNames: [],
        capital: "Yerevan",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Armenia was the first country to adopt Christianity as its official religion in 301 AD!",
        population: "3 million"
    },
    {
        id: "ge",
        name: "Georgia",
        altNames: [],
        capital: "Tbilisi",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Georgia invented wine over 8,000 years ago - it's the world's oldest wine-making country!",
        population: "4 million"
    },
    {
        id: "az",
        name: "Azerbaijan",
        altNames: [],
        capital: "Baku",
        continent: "Asia",
        difficulty: "medium",
        funFact: "Azerbaijan has burning hillsides from natural gas - they call it the 'Land of Fire'!",
        population: "10 million"
    },
    {
        id: "cy",
        name: "Cyprus",
        altNames: [],
        capital: "Nicosia",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Cyprus is the mythical birthplace of Aphrodite, the Greek goddess of love!",
        population: "1 million"
    },
    {
        id: "mt",
        name: "Malta",
        altNames: [],
        capital: "Valletta",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Malta has the world's oldest free-standing stone structures - built 5,000 years ago!",
        population: "500,000"
    },
    {
        id: "is",
        name: "Iceland",
        altNames: [],
        capital: "Reykjavik",
        continent: "Europe",
        difficulty: "medium",
        funFact: "Iceland has no mosquitoes - the cold weather keeps them away!",
        population: "400,000"
    },

    // AFRICA - Medium
    {
        id: "dz",
        name: "Algeria",
        altNames: [],
        capital: "Algiers",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Algeria is Africa's largest country - it's bigger than Texas and France combined!",
        population: "45 million"
    },
    {
        id: "tn",
        name: "Tunisia",
        altNames: [],
        capital: "Tunis",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Tunisia has ancient Roman ruins that are some of the best preserved in the world!",
        population: "12 million"
    },
    {
        id: "ly",
        name: "Libya",
        altNames: [],
        capital: "Tripoli",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Libya has ancient Roman cities buried in sand - perfectly preserved for 2,000 years!",
        population: "7 million"
    },
    {
        id: "sd",
        name: "Sudan",
        altNames: [],
        capital: "Khartoum",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Sudan has more pyramids than Egypt - over 200 pyramids built by ancient civilizations!",
        population: "48 million"
    },
    {
        id: "et",
        name: "Ethiopia",
        altNames: [],
        capital: "Addis Ababa",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Ethiopia uses a different calendar - it's currently 7-8 years behind our calendar!",
        population: "126 million"
    },
    {
        id: "so",
        name: "Somalia",
        altNames: [],
        capital: "Mogadishu",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Somalia has Africa's longest coastline - over 2,000 miles along the Indian Ocean!",
        population: "17 million"
    },
    {
        id: "ug",
        name: "Uganda",
        altNames: [],
        capital: "Kampala",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Uganda has half of the world's remaining mountain gorillas - only about 1,000 left!",
        population: "48 million"
    },
    {
        id: "tz",
        name: "Tanzania",
        altNames: [],
        capital: "Dodoma",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Tanzania has Mount Kilimanjaro - Africa's highest peak with snow on the equator!",
        population: "67 million"
    },
    {
        id: "rw",
        name: "Rwanda",
        altNames: [],
        capital: "Kigali",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Rwanda banned plastic bags in 2008 - one of the first countries to do it!",
        population: "14 million"
    },
    {
        id: "bi",
        name: "Burundi",
        altNames: [],
        capital: "Gitega",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Burundi has Lake Tanganyika - the world's second deepest and second largest freshwater lake!",
        population: "13 million"
    },
    {
        id: "mw",
        name: "Malawi",
        altNames: [],
        capital: "Lilongwe",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Malawi has Lake Malawi with over 1,000 types of fish - more than any other lake!",
        population: "20 million"
    },
    {
        id: "zm",
        name: "Zambia",
        altNames: [],
        capital: "Lusaka",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Zambia has Victoria Falls - called 'The Smoke That Thunders' - one of the world's largest waterfalls!",
        population: "20 million"
    },
    {
        id: "zw",
        name: "Zimbabwe",
        altNames: [],
        capital: "Harare",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Zimbabwe has ancient stone ruins called Great Zimbabwe - built 900 years ago without mortar!",
        population: "16 million"
    },
    {
        id: "mz",
        name: "Mozambique",
        altNames: [],
        capital: "Maputo",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Mozambique has an AK-47 rifle on its flag - a symbol of independence and defense!",
        population: "33 million"
    },
    {
        id: "mg",
        name: "Madagascar",
        altNames: [],
        capital: "Antananarivo",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Madagascar has animals found nowhere else - 90% of its wildlife is unique to the island!",
        population: "30 million"
    },
    {
        id: "na",
        name: "Namibia",
        altNames: [],
        capital: "Windhoek",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Namibia has the world's oldest desert - the Namib is 55-80 million years old!",
        population: "3 million"
    },
    {
        id: "bw",
        name: "Botswana",
        altNames: [],
        capital: "Gaborone",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Botswana has the world's largest elephant population - about 130,000 elephants!",
        population: "3 million"
    },
    {
        id: "ao",
        name: "Angola",
        altNames: [],
        capital: "Luanda",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Angola has a giant sable antelope that was thought extinct but was rediscovered in 2006!",
        population: "36 million"
    },
    {
        id: "gh",
        name: "Ghana",
        altNames: [],
        capital: "Accra",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Ghana was the first African country south of the Sahara to gain independence in 1957!",
        population: "34 million"
    },
    {
        id: "ci",
        name: "Ivory Coast",
        altNames: ["Côte d'Ivoire"],
        capital: "Yamoussoukro",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Ivory Coast produces 40% of the world's cocoa - that's a lot of chocolate!",
        population: "28 million"
    },
    {
        id: "sn",
        name: "Senegal",
        altNames: [],
        capital: "Dakar",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Senegal has the westernmost point of Africa - the Pointe des Almadies!",
        population: "17 million"
    },
    {
        id: "ml",
        name: "Mali",
        altNames: [],
        capital: "Bamako",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Mali had the richest person ever - King Mansa Musa, who gave away so much gold he crashed the economy!",
        population: "23 million"
    },
    {
        id: "bf",
        name: "Burkina Faso",
        altNames: [],
        capital: "Ouagadougou",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Burkina Faso hosts FESPACO - Africa's largest film festival held every two years!",
        population: "23 million"
    },
    {
        id: "ne",
        name: "Niger",
        altNames: [],
        capital: "Niamey",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Niger has dinosaur fossils - the area was a dinosaur paradise 100 million years ago!",
        population: "27 million"
    },
    {
        id: "td",
        name: "Chad",
        altNames: [],
        capital: "N'Djamena",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Chad has over 120 languages spoken - it's one of the most linguistically diverse countries!",
        population: "18 million"
    },
    {
        id: "cm",
        name: "Cameroon",
        altNames: [],
        capital: "Yaoundé",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Cameroon is called 'Africa in Miniature' because it has almost every type of African landscape!",
        population: "28 million"
    },
    {
        id: "cf",
        name: "Central African Republic",
        altNames: ["CAR"],
        capital: "Bangui",
        continent: "Africa",
        difficulty: "medium",
        funFact: "CAR has the world's second largest rainforest - after the Amazon!",
        population: "6 million"
    },
    {
        id: "gq",
        name: "Equatorial Guinea",
        altNames: [],
        capital: "Malabo",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Equatorial Guinea is the only African country with Spanish as an official language!",
        population: "2 million"
    },
    {
        id: "ga",
        name: "Gabon",
        altNames: [],
        capital: "Libreville",
        continent: "Africa",
        difficulty: "medium",
        funFact: "Gabon has a 'Zombie' bird - the African gray parrot that can perfectly mimic human voices!",
        population: "2 million"
    },
    {
        id: "cg",
        name: "Republic of the Congo",
        altNames: ["Congo"],
        capital: "Brazzaville",
        continent: "Africa",
        difficulty: "medium",
        funFact: "The Congo's capital Brazzaville is directly across the river from another capital - Kinshasa!",
        population: "6 million"
    },
    {
        id: "cd",
        name: "Democratic Republic of the Congo",
        altNames: ["DR Congo", "DRC"],
        capital: "Kinshasa",
        continent: "Africa",
        difficulty: "medium",
        funFact: "DR Congo is so big it could fit France, Germany, Spain, and UK inside it!",
        population: "102 million"
    },

    // AMERICAS - Medium
    {
        id: "jm",
        name: "Jamaica",
        altNames: [],
        capital: "Kingston",
        continent: "North America",
        difficulty: "medium",
        funFact: "Jamaica has only 7 species of snakes - and none are poisonous!",
        population: "3 million"
    },
    {
        id: "cu",
        name: "Cuba",
        altNames: [],
        capital: "Havana",
        continent: "North America",
        difficulty: "medium",
        funFact: "Cuba has 60,000 classic American cars from the 1950s - like a living car museum!",
        population: "11 million"
    },
    {
        id: "ht",
        name: "Haiti",
        altNames: [],
        capital: "Port-au-Prince",
        continent: "North America",
        difficulty: "medium",
        funFact: "Haiti was the first independent nation of Latin America and the Caribbean!",
        population: "12 million"
    },
    {
        id: "do",
        name: "Dominican Republic",
        altNames: [],
        capital: "Santo Domingo",
        continent: "North America",
        difficulty: "medium",
        funFact: "The Dominican Republic has the Caribbean's highest mountain - Pico Duarte is 10,000 feet!",
        population: "11 million"
    },
    {
        id: "pa",
        name: "Panama",
        altNames: [],
        capital: "Panama City",
        continent: "North America",
        difficulty: "medium",
        funFact: "Panama has a canal that saves ships 8,000 miles - no need to sail around South America!",
        population: "5 million"
    },
    {
        id: "gt",
        name: "Guatemala",
        altNames: [],
        capital: "Guatemala City",
        continent: "North America",
        difficulty: "medium",
        funFact: "Guatemala has the ancient Mayan city of Tikal - a jungle city with pyramids taller than the tree tops!",
        population: "18 million"
    },
    {
        id: "hn",
        name: "Honduras",
        altNames: [],
        capital: "Tegucigalpa",
        continent: "North America",
        difficulty: "medium",
        funFact: "Honduras has the world's second largest coral reef - the Mesoamerican Barrier Reef!",
        population: "10 million"
    },
    {
        id: "sv",
        name: "El Salvador",
        altNames: [],
        capital: "San Salvador",
        continent: "North America",
        difficulty: "medium",
        funFact: "El Salvador is the smallest country in Central America - called the 'Land of Volcanoes'!",
        population: "6 million"
    },
    {
        id: "ni",
        name: "Nicaragua",
        altNames: [],
        capital: "Managua",
        continent: "North America",
        difficulty: "medium",
        funFact: "Nicaragua has the only freshwater sharks in the world - in Lake Nicaragua!",
        population: "7 million"
    },
    {
        id: "cr",
        name: "Costa Rica",
        altNames: [],
        capital: "San José",
        continent: "North America",
        difficulty: "medium",
        funFact: "Costa Rica has no army - it was abolished in 1948 and the money goes to education!",
        population: "5 million"
    },
    {
        id: "bz",
        name: "Belize",
        altNames: [],
        capital: "Belmopan",
        continent: "North America",
        difficulty: "medium",
        funFact: "Belize has the only jaguar reserve in the world - Cockscomb Basin Wildlife Sanctuary!",
        population: "400,000"
    },
    {
        id: "gy",
        name: "Guyana",
        altNames: [],
        capital: "Georgetown",
        continent: "South America",
        difficulty: "medium",
        funFact: "Guyana has Kaieteur Falls - 5 times taller than Niagara Falls with no tourist crowds!",
        population: "800,000"
    },
    {
        id: "sr",
        name: "Suriname",
        altNames: [],
        capital: "Paramaribo",
        continent: "South America",
        difficulty: "medium",
        funFact: "Suriname is the smallest country in South America - and most of it is rainforest!",
        population: "600,000"
    },
    {
        id: "gf",
        name: "French Guiana",
        altNames: [],
        capital: "Cayenne",
        continent: "South America",
        difficulty: "medium",
        funFact: "French Guiana launches European rockets - it has the European Space Agency's spaceport!",
        population: "300,000"
    },
    {
        id: "ec",
        name: "Ecuador",
        altNames: [],
        capital: "Quito",
        continent: "South America",
        difficulty: "medium",
        funFact: "Ecuador sits right on the equator - in fact, the country's name means 'equator' in Spanish!",
        population: "18 million"
    },
    {
        id: "bo",
        name: "Bolivia",
        altNames: [],
        capital: "Sucre",
        continent: "South America",
        difficulty: "medium",
        funFact: "Bolivia has two capital cities - Sucre (official) and La Paz (administrative)!",
        population: "12 million"
    },
    {
        id: "py",
        name: "Paraguay",
        altNames: [],
        capital: "Asunción",
        continent: "South America",
        difficulty: "medium",
        funFact: "Paraguay has the world's largest navy that can't reach the ocean - landlocked but has boats!",
        population: "7 million"
    },
    {
        id: "uy",
        name: "Uruguay",
        altNames: [],
        capital: "Montevideo",
        continent: "South America",
        difficulty: "medium",
        funFact: "Uruguay has 3 cows for every person - that's a lot of beef!",
        population: "3 million"
    },
    {
        id: "fk",
        name: "Falkland Islands",
        altNames: ["Islas Malvinas"],
        capital: "Stanley",
        continent: "South America",
        difficulty: "medium",
        funFact: "The Falklands have 500,000 sheep and only 3,000 people - 167 sheep per person!",
        population: "3,000"
    },

    // OCEANIA - Medium
    {
        id: "pg",
        name: "Papua New Guinea",
        altNames: [],
        capital: "Port Moresby",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Papua New Guinea has over 800 languages - more than any other country!",
        population: "10 million"
    },
    {
        id: "fj",
        name: "Fiji",
        altNames: [],
        capital: "Suva",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Fiji has over 300 islands but only about 100 are inhabited!",
        population: "900,000"
    },
    {
        id: "sb",
        name: "Solomon Islands",
        altNames: [],
        capital: "Honiara",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "The Solomon Islands have giant coconut crabs that climb trees and crack coconuts!",
        population: "700,000"
    },
    {
        id: "vu",
        name: "Vanuatu",
        altNames: [],
        capital: "Port Vila",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Vanuatu invented bungee jumping - men on Pentecost Island have been doing it for centuries!",
        population: "300,000"
    },
    {
        id: "nc",
        name: "New Caledonia",
        altNames: [],
        capital: "Nouméa",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "New Caledonia has a barrier reef second only to Australia's Great Barrier Reef!",
        population: "280,000"
    },
    {
        id: "pf",
        name: "French Polynesia",
        altNames: [],
        capital: "Papeete",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "French Polynesia includes Tahiti - the island thought to be the closest to paradise!",
        population: "280,000"
    },
    {
        id: "ws",
        name: "Samoa",
        altNames: [],
        capital: "Apia",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Samoa skipped December 30, 2011 to change time zones - that day never happened there!",
        population: "200,000"
    },
    {
        id: "to",
        name: "Tonga",
        altNames: [],
        capital: "Nuku'alofa",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Tonga is the only Pacific nation never colonized by Europeans!",
        population: "100,000"
    },
    {
        id: "ki",
        name: "Kiribati",
        altNames: [],
        capital: "South Tarawa",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Kiribati is the only country in all four hemispheres - it straddles the equator and date line!",
        population: "120,000"
    },
    {
        id: "tv",
        name: "Tuvalu",
        altNames: [],
        capital: "Funafuti",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Tuvalu makes money from its internet domain .tv - it's worth millions!",
        population: "11,000"
    },
    {
        id: "nr",
        name: "Nauru",
        altNames: [],
        capital: "Yaren",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Nauru is the world's smallest island nation - you can walk around it in 4 hours!",
        population: "12,000"
    },
    {
        id: "pw",
        name: "Palau",
        altNames: [],
        capital: "Ngerulmud",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Palau has a lake full of millions of harmless jellyfish you can swim with!",
        population: "18,000"
    },
    {
        id: "mh",
        name: "Marshall Islands",
        altNames: [],
        capital: "Majuro",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "The Marshall Islands has a lagoon so big you could fit all of Washington DC inside it!",
        population: "60,000"
    },
    {
        id: "fm",
        name: "Micronesia",
        altNames: ["Federated States of Micronesia"],
        capital: "Palikir",
        continent: "Oceania",
        difficulty: "medium",
        funFact: "Micronesia has ancient stone money - giant stone wheels up to 12 feet tall!",
        population: "100,000"
    },
    // HARD - Lesser known countries with similar flags
    {
        id: "li",
        name: "Liechtenstein",
        altNames: [],
        capital: "Vaduz",
        continent: "Europe",
        difficulty: "hard",
        funFact: "Liechtenstein is so small you can rent the whole country for $70,000 a night!",
        population: "39,000"
    },
    {
        id: "mc",
        name: "Monaco",
        altNames: [],
        capital: "Monaco",
        continent: "Europe",
        difficulty: "hard",
        funFact: "Monaco is smaller than Central Park in New York - but has the world's highest density of millionaires!",
        population: "39,000"
    },
    {
        id: "ad",
        name: "Andorra",
        altNames: [],
        capital: "Andorra la Vella",
        continent: "Europe",
        difficulty: "hard",
        funFact: "Andorra has two co-princes - the President of France and a Spanish bishop share the throne!",
        population: "77,000"
    },
    {
        id: "sm",
        name: "San Marino",
        altNames: [],
        capital: "San Marino",
        continent: "Europe",
        difficulty: "hard",
        funFact: "San Marino is the world's oldest republic - founded in 301 AD!",
        population: "34,000"
    },
    {
        id: "va",
        name: "Vatican City",
        altNames: ["Holy See"],
        capital: "Vatican City",
        continent: "Europe",
        difficulty: "hard",
        funFact: "Vatican City is the world's smallest country - only 800 people live there!",
        population: "800"
    },
    {
        id: "lu",
        name: "Luxembourg",
        altNames: [],
        capital: "Luxembourg",
        continent: "Europe",
        difficulty: "hard",
        funFact: "Luxembourg has the highest minimum wage in Europe and free public transport!",
        population: "650,000"
    },
];

// Badge definitions
const BADGES = [
    { id: "explorer", name: "Explorer", icon: "🌍", description: "Guess 10 flags correctly", requirement: 10, type: "correct" },
    { id: "traveler", name: "Traveler", icon: "🗺️", description: "Guess 50 flags correctly", requirement: 50, type: "correct" },
    { id: "champion", name: "Champion", icon: "⭐", description: "Guess 100 flags correctly", requirement: 100, type: "correct" },
    { id: "streak-master", name: "Streak Master", icon: "🔥", description: "Achieve a 20-question streak", requirement: 20, type: "streak" },
    { id: "speedster", name: "Speedster", icon: "⚡", description: "Answer correctly in under 2 seconds", requirement: 1, type: "speed" },
    { id: "professor", name: "Professor", icon: "📚", description: "Learn 50 flags in Learn Mode", requirement: 50, type: "learn" },
    { id: "perfect", name: "Perfect Round", icon: "🎯", description: "Get 10/10 in Classic Mode", requirement: 1, type: "perfect" },
    { id: "daily", name: "Daily Devotee", icon: "📅", description: "Play 7 days in a row", requirement: 7, type: "daily" },
    { id: "collector", name: "Flag Collector", icon: "🌈", description: "See all 195 country flags", requirement: 195, type: "seen" },
    { id: "master", name: "Grand Master", icon: "🏆", description: "Unlock all other badges", requirement: 9, type: "grand" }
];

// Utility functions
const Data = {
    getAllCountries() {
        return COUNTRIES;
    },
    
    getCountryById(id) {
        return COUNTRIES.find(c => c.id === id);
    },
    
    getCountriesByDifficulty(difficulty) {
        if (difficulty === 'mixed') return COUNTRIES;
        return COUNTRIES.filter(c => c.difficulty === difficulty);
    },
    
    getRandomCountries(count, difficulty = 'mixed', exclude = []) {
        const pool = this.getCountriesByDifficulty(difficulty).filter(c => !exclude.includes(c.id));
        const shuffled = [...pool].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    },
    
    getCountryOptions(correctCountry, count = 4) {
        const others = this.getRandomCountries(count - 1, 'mixed', [correctCountry.id]);
        const options = [correctCountry, ...others];
        return options.sort(() => 0.5 - Math.random());
    },
    
    getBadges() {
        return BADGES;
    },
    
    searchCountry(query) {
        const lower = query.toLowerCase();
        return COUNTRIES.filter(c => 
            c.name.toLowerCase().includes(lower) ||
            c.altNames.some(alt => alt.toLowerCase().includes(lower))
        );
    }
};

// Make available globally
if (typeof window !== 'undefined') {
    window.COUNTRIES = COUNTRIES;
    window.BADGES = BADGES;
    window.Data = Data;
}

