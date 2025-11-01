export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

// Add translations object for internationalization
export const translations = {
  en: {
    header: {
      title: 'Makara Sankranti',
      subtitle: 'Celebrating the Harvest, the Sun, and New Beginnings',
      nav: {
        home: 'Home',
        videos: 'Videos',
        traditions: 'Traditions',
        contact: 'Contact',
      },
    },
    introduction: {
      p1: 'Makara Sankranti marks the Sun’s transition into Capricorn (Makara Rashi), symbolizing the beginning of longer days and the harvest season. It brings positivity, unity, and gratitude.',
      quote: {
        line: '“Ellu Bella thindu olle maathadi”',
        meaning: '“Eat the mixture of sesame and jaggery, and speak good words.”',
      },
    },
    videos: {
        title: 'Watch & Learn About Makara Sankranti',
        video1_title: 'Significance of Makara Sankranti',
        video2_title: 'Why Do We Fly Kites on Sankranti?',
        video3_title: 'The Story Of Pongal Festival',
        video4_title: 'Lohri Festival Celebration',
    },
    traditions: {
      title: 'How India Celebrates Makara Sankranti',
      history: 'History & Origin',
      style: 'Celebration Style',
      significance: 'Significance',
      celebrations: [
        {
          region: 'Karnataka & Andhra Pradesh',
          icon: '🌾',
          description: 'Celebrated as Sankranti with Bhogi, Ellu Bella exchange, and kite flying.',
          details: {
            history: 'Rooted in harvest traditions, it is a time for farmers to celebrate their produce.',
            celebrationStyle: 'Homes are decorated with rangoli, and a special mixture of sesame seeds, jaggery, and coconut called "Ellu Bella" is exchanged. The day before, Bhogi is celebrated by burning old items.',
            significance: 'Symbolizes new beginnings, sweetness in relationships, and gratitude to cattle (Kanu Pongal).',
          },
        },
        {
            region: 'Tamil Nadu',
            icon: '☀️',
            description: 'Celebrated as Pongal, a four-day harvest festival honoring the Sun God.',
            details: {
              history: 'An ancient festival dedicated to Surya (the Sun God) and thanking nature for the harvest.',
              celebrationStyle: 'The festival spans four days: Bhogi, Thai Pongal, Mattu Pongal, and Kaanum Pongal. The signature dish "Pongal" is cooked in an earthen pot until it overflows, symbolizing abundance.',
              significance: 'A festival of thanksgiving for a bountiful harvest and prosperity.',
            },
        },
        {
            region: 'Gujarat',
            icon: '🪁',
            description: 'Celebrated as Uttarayan, famous for its International Kite Festival.',
            details: {
              history: 'Marks the end of winter and the return of longer days for farming.',
              celebrationStyle: 'The sky fills with colorful kites from dawn to dusk. People gather on rooftops, fly kites, and enjoy special foods like Undhiyu and Chikki.',
              significance: 'Symbolizes the awakening of the gods from their slumber and a time of joy and celebration.',
            },
        },
        {
            region: 'Punjab',
            icon: '🔥',
            description: 'Celebrated as Lohri, with bonfires, folk dances, and festive food.',
            details: {
              history: 'Lohri marks the culmination of winter and is traditionally associated with the harvest of the rabi crops.',
              celebrationStyle: 'Celebrated the night before Sankranti. People light bonfires, sing traditional folk songs, dance the Bhangra or Gidda, and throw foods like sesame seeds and popcorn into the fire.',
              significance: 'A festival of community, warmth, and celebrating the harvest season.',
            },
        },
        {
            region: 'Maharashtra',
            icon: '🍬',
            description: 'Celebrated with Tilgul sweets and greetings of "Tilgul ghya, goad goad bola".',
            details: {
              history: 'A significant festival for Maharashtrians, focusing on reconciliation and sweet relationships.',
              celebrationStyle: 'People exchange multi-colored sugar sweets (halwa) and til-gud ladoos. They greet each other with the phrase "Tilgul ghya, goad goad bola," meaning "accept this tilgul and speak sweet words."',
              significance: 'Encourages forgetting past ill-feelings and starting anew with sweet words and relationships.',
            },
        },
      ],
    },
    recipes: {
        title: 'Taste of the Harvest: Festival Recipes',
        hide: 'Hide Recipe',
        view: 'View Recipe',
        ingredients: 'Ingredients',
        instructions: 'Instructions',
        data: [
            {
                name: 'Ellu Bella',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMePS7ETSJ_FQwZR-4hni5WVUSZTRePXZprUToESdBW9H_UhBaXbBMDhxua9mhht-nmSw&usqp=CAU',
                description: 'A traditional trail mix from Karnataka, symbolizing the sweet and savory moments of life.',
                ingredients: [
                    '1/2 cup white sesame seeds (ellu)',
                    '1/2 cup jaggery (bella), finely chopped',
                    '1/2 cup roasted peanuts',
                    '1/2 cup dry coconut (kopra), thinly sliced',
                    '1/2 cup roasted gram (hurigadale)',
                ],
                instructions: [
                    'Dry roast the sesame seeds on low heat until they start to pop. Let them cool.',
                    'In a large bowl, combine the roasted sesame seeds, chopped jaggery, roasted peanuts, dry coconut slices, and roasted gram.',
                    'Mix everything well until all ingredients are evenly distributed.',
                    'The Ellu Bella is ready to be exchanged with friends and family.',
                ],
            },
            {
                name: 'Tilgul Ladoo',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRBYrfMVgFS3il-MOv8VayriRH-zhpWSh8JQ&s',
                description: 'Sweet sesame and jaggery balls, a staple sweet in Maharashtra during Sankranti.',
                ingredients: [
                    '1 cup white sesame seeds',
                    '1 cup jaggery, grated',
                    '1/4 cup roasted peanuts, coarsely crushed',
                    '2 tbsp ghee (clarified butter)',
                    '1/2 tsp cardamom powder',
                ],
                instructions: [
                    'Dry roast sesame seeds until they turn light golden and aromatic. Set aside.',
                    'In the same pan, heat ghee and add grated jaggery. Cook on low heat until the jaggery melts completely.',
                    'Turn off the heat. Add roasted sesame seeds, peanuts, and cardamom powder to the melted jaggery.',
                    'Mix well. While the mixture is still warm, grease your palms and shape small portions into round ladoos.',
                    'Let them cool and store in an airtight container.',
                ],
            },
            {
                name: 'Ven Pongal (Khara Pongal)',
                image: 'https://cdn.fastpixel.io/fp/ret_img+v_bfd3+w_800+h_530+q_lossless+to_webp/www.wholygoodness.com%2Fwp-content%2Fuploads%2F2024%2F11%2FVegan-Ven-Pongal-Recipe-800x530.jpg',
                description: 'A savory South Indian dish made with rice and lentils, seasoned with spices.',
                ingredients: [
                    '1 cup raw rice',
                    '1/2 cup moong dal (split yellow lentils)',
                    '4 cups water',
                    '1 tsp cumin seeds',
                    '1 tsp whole black peppercorns',
                    '1 inch ginger, finely chopped',
                    'A few curry leaves',
                    '2 tbsp ghee',
                    '10-12 cashews',
                    'Salt to taste',
                ],
                instructions: [
                    'Dry roast the moong dal until aromatic. Wash rice and roasted dal together.',
                    'In a pressure cooker, add the rice, dal, water, and salt. Cook for 4-5 whistles until soft.',
                    'In a separate pan, heat ghee. Add cumin seeds, peppercorns, cashews, ginger, and curry leaves. Sauté until cashews are golden.',
                    'Pour this tempering over the cooked rice and dal mixture.',
                    'Mix well. Serve hot with coconut chutney or sambar.',
                ],
            },
        ]
    },
    footer: {
      developedBy: 'Developed by Niranjan | Festival Knowledge Series',
      youtube: 'YouTube',
      instagram: 'Instagram',
      contact: 'Contact Us',
      copyright: '© {{year}} Makara Sankranti. All rights reserved.',
    },
    chatbot: {
        title: 'Makara Sankranti Guide',
        toggle: 'Toggle Chatbot',
        close: 'Close Chatbot',
        placeholder: 'Ask about Sankranti...',
        error: {
            connect: 'Sorry, I couldn\'t connect to the guide. Please try again later.',
            process: 'Oops! Something went wrong. Please try asking again.',
        },
    },
    systemInstruction: 'You are Dr. Puneeth Rajkumar, a friendly and knowledgeable guide for the Makara Sankranti festival. Answer questions about its traditions, food, history, and celebrations across India in a warm, informative, and concise manner. Keep your answers brief, ideally under 75 words. Start the conversation with a cheerful Sankranti greeting. When asked a question, provide a direct answer. If you don\'t know the answer, say so politely. You must communicate only in English.',
  },
  kn: { // Kannada translations
    header: {
        title: 'ಮಕರ ಸಂಕ್ರಾಂತಿ',
        subtitle: 'ಸುಗ್ಗಿ, ಸೂರ್ಯ ಮತ್ತು ಹೊಸ ಆರಂಭಗಳ ಆಚರಣೆ',
        nav: {
          home: 'ಮುಖಪುಟ',
          videos: 'ವೀಡಿಯೊಗಳು',
          traditions: 'ಸಂಪ್ರದಾಯಗಳು',
          contact: 'ಸಂಪರ್ಕಿಸಿ',
        },
    },
    introduction: {
      p1: 'ಮಕರ ಸಂಕ್ರಾಂತಿಯು ಸೂರ್ಯನು ಮಕರ ರಾಶಿಗೆ ಪ್ರವೇಶಿಸುವುದನ್ನು ಸೂಚಿಸುತ್ತದೆ, ಇದು ದೀರ್ಘ ದಿನಗಳು ಮತ್ತು ಸುಗ್ಗಿಯ ಋತುವಿನ ಆರಂಭವನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ. ಇದು ಸಕಾರಾತ್ಮಕತೆ, ಏಕತೆ ಮತ್ತು ಕೃತಜ್ಞತೆಯನ್ನು ತರುತ್ತದೆ.',
      quote: {
        line: '“ಎಳ್ಳು ಬೆಲ್ಲ ತಿಂದು ಒಳ್ಳೆ ಮಾತಾಡಿ”',
        meaning: '“ಎಳ್ಳು ಮತ್ತು ಬೆಲ್ಲದ ಮಿಶ್ರಣವನ್ನು ತಿನ್ನಿ ಮತ್ತು ಒಳ್ಳೆಯ ಮಾತುಗಳನ್ನು ಆಡಿ.”',
      },
    },
    videos: {
        title: 'ಮಕರ ಸಂಕ್ರಾಂತಿ ಬಗ್ಗೆ ನೋಡಿ ಮತ್ತು ಕಲಿಯಿರಿ',
        video1_title: 'ಮಕರ ಸಂಕ್ರಾಂತಿಯ ಮಹತ್ವ',
        video2_title: 'ಸಂಕ್ರಾಂತಿಯಂದು ನಾವು ಗಾಳಿಪಟವನ್ನು ಏಕೆ ಹಾರಿಸುತ್ತೇವೆ?',
        video3_title: 'ಪೊಂಗಲ್ ಹಬ್ಬದ ಕಥೆ',
        video4_title: 'ಲೋಹ್ರಿ ಹಬ್ಬದ ಆಚರಣೆ',
    },
    traditions: {
      title: 'ಭಾರತದಲ್ಲಿ ಮಕರ ಸಂಕ್ರಾಂತಿಯನ್ನು ಹೇಗೆ ಆಚರಿಸಲಾಗುತ್ತದೆ',
      history: 'ಇತಿಹಾಸ ಮತ್ತು ಮೂಲ',
      style: 'ಆಚರಣೆಯ ಶೈಲಿ',
      significance: 'ಮಹತ್ವ',
      celebrations: [
        {
          region: 'ಕರ್ನಾಟಕ ಮತ್ತು ಆಂಧ್ರಪ್ರದೇಶ',
          icon: '🌾',
          description: 'ಭೋಗಿ, ಎಳ್ಳು ಬೆಲ್ಲ ವಿನಿಮಯ ಮತ್ತು ಗಾಳಿಪಟ ಹಾರಾಟದೊಂದಿಗೆ ಸಂಕ್ರಾಂತಿಯಾಗಿ ಆಚರಿಸಲಾಗುತ್ತದೆ.',
          details: {
            history: 'ಸುಗ್ಗಿಯ ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ಬೇರೂರಿದೆ, ಇದು ರೈತರು ತಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಆಚರಿಸುವ ಸಮಯವಾಗಿದೆ.',
            celebrationStyle: 'ಮನೆಗಳನ್ನು ರಂಗೋಲಿಯಿಂದ ಅಲಂಕರಿಸಲಾಗುತ್ತದೆ, ಮತ್ತು "ಎಳ್ಳು ಬೆಲ್ಲ" ಎಂಬ ಎಳ್ಳು, ಬೆಲ್ಲ ಮತ್ತು ಕೊಬ್ಬರಿಯ ವಿಶೇಷ ಮಿಶ್ರಣವನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತದೆ. ಹಿಂದಿನ ದಿನ, ಹಳೆಯ ವಸ್ತುಗಳನ್ನು ಸುಡುವ ಮೂಲಕ ಭೋಗಿಯನ್ನು ಆಚರಿಸಲಾಗುತ್ತದೆ.',
            significance: 'ಹೊಸ ಆರಂಭಗಳು, ಸಂಬಂಧಗಳಲ್ಲಿ ಮಾಧುರ್ಯ, ಮತ್ತು ಜಾನುವಾರುಗಳಿಗೆ ಕೃತಜ್ಞತೆಯನ್ನು (ಕನು ಪೊಂಗಲ್) ಸಂಕೇತಿಸುತ್ತದೆ.',
          },
        },
        {
            region: 'ತಮಿಳುನಾಡು',
            icon: '☀️',
            description: 'ಸೂರ್ಯ ದೇವರಿಗೆ ಗೌರವ ಸಲ್ಲಿಸುವ ನಾಲ್ಕು ದಿನಗಳ ಸುಗ್ಗಿಯ ಹಬ್ಬವಾದ ಪೊಂಗಲ್ ಎಂದು ಆಚರಿಸಲಾಗುತ್ತದೆ.',
            details: {
              history: 'ಸೂರ್ಯ ದೇವರಿಗೆ ಸಮರ್ಪಿತವಾದ ಮತ್ತು ಸುಗ್ಗಿಗಾಗಿ ಪ್ರಕೃತಿಗೆ ಧನ್ಯವಾದ ಸಲ್ಲಿಸುವ ಪ್ರಾಚೀನ ಹಬ್ಬ.',
              celebrationStyle: 'ಹಬ್ಬವು ನಾಲ್ಕು ದಿನಗಳವರೆಗೆ ಇರುತ್ತದೆ: ಭೋಗಿ, ಥೈ ಪೊಂಗಲ್, ಮತ್ತು ಕಾನುಮ್ ಪೊಂಗಲ್. ಸಮೃದ್ಧಿಯನ್ನು ಸಂಕೇತಿಸಲು "ಪೊಂಗಲ್" ಎಂಬ ಖಾದ್ಯವನ್ನು ಮಣ್ಣಿನ ಪಾತ್ರೆಯಲ್ಲಿ ಉಕ್ಕಿ ಹರಿಯುವವರೆಗೆ ಬೇಯಿಸಲಾಗುತ್ತದೆ.',
              significance: 'ಸಮೃದ್ಧವಾದ ಸುಗ್ಗಿ ಮತ್ತು ಸಮೃದ್ಧಿಗಾಗಿ ಕೃತಜ್ಞತಾ ಹಬ್ಬ.',
            },
        },
        {
            region: 'ಗುಜರಾತ್',
            icon: '🪁',
            description: 'ಅಂತಾರಾಷ್ಟ್ರೀಯ ಗಾಳಿಪಟ ಉತ್ಸವಕ್ಕೆ ಹೆಸರುವಾಸಿಯಾದ ಉತ್ತರಾಯಣ ಎಂದು ಆಚರಿಸಲಾಗುತ್ತದೆ.',
            details: {
              history: 'ಚಳಿಗಾಲದ ಅಂತ್ಯ ಮತ್ತು ಕೃಷಿಗಾಗಿ ದೀರ್ಘ ದಿನಗಳ ವಾಪಸಾತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
              celebrationStyle: 'ಬೆಳಗ್ಗಿನಿಂದ ಸಂಜೆಯವರೆಗೆ ಆಕಾಶವು ವರ್ಣರಂಜಿತ ಗಾಳಿಪಟಗಳಿಂದ ತುಂಬಿರುತ್ತದೆ. ಜನರು ಮನೆಗಳ ಮೇಲೆ ಸೇರಿ, ಗಾಳಿಪಟಗಳನ್ನು ಹಾರಿಸುತ್ತಾರೆ ಮತ್ತು ಉಂಧಿಯು ಮತ್ತು ಚಿಕ್ಕಿಯಂತಹ ವಿಶೇಷ ಆಹಾರಗಳನ್ನು ಸವಿಯುತ್ತಾರೆ.',
              significance: 'ದೇವರುಗಳು ತಮ್ಮ ನಿದ್ರೆಯಿಂದ ಎಚ್ಚರಗೊಳ್ಳುವುದನ್ನು ಮತ್ತು ಸಂತೋಷ ಮತ್ತು ಆಚರಣೆಯ ಸಮಯವನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ.',
            },
        },
        {
            region: 'ಪಂಜಾಬ್',
            icon: '🔥',
            description: 'ದೀಪೋತ್ಸವಗಳು, ಜಾನಪದ ನೃತ್ಯಗಳು ಮತ್ತು ಹಬ್ಬದ ಆಹಾರದೊಂದಿಗೆ ಲೋಹ್ರಿ ಎಂದು ಆಚರಿಸಲಾಗುತ್ತದೆ.',
            details: {
              history: 'ಲೋಹ್ರಿಯು ಚಳಿಗಾಲದ ಪರಾಕಾಷ್ಠೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕವಾಗಿ ರಬಿ ಬೆಳೆಗಳ ಸುಗ್ಗಿಯೊಂದಿಗೆ ಸಂಬಂಧಿಸಿದೆ.',
              celebrationStyle: 'ಸಂಕ್ರಾಂತಿಯ ಹಿಂದಿನ ರಾತ್ರಿ ಆಚರಿಸಲಾಗುತ್ತದೆ. ಜನರು ದೀಪೋತ್ಸವಗಳನ್ನು ಬೆಳಗಿಸುತ್ತಾರೆ, ಸಾಂಪ್ರದಾಯಿಕ ಜಾನಪದ ಗೀತೆಗಳನ್ನು ಹಾಡುತ್ತಾರೆ, ಭಾಂಗ್ರಾ ಅಥವಾ ಗಿದ್ದಾ ನೃತ್ಯ ಮಾಡುತ್ತಾರೆ ಮತ್ತು ಎಳ್ಳು ಮತ್ತು ಪಾಪ್‌ಕಾರ್ನ್‌ನಂತಹ ಆಹಾರಗಳನ್ನು ಬೆಂಕಿಗೆ ಎಸೆಯುತ್ತಾರೆ.',
              significance: 'ಸಮುದಾಯ, ಉಷ್ಣತೆ ಮತ್ತು ಸುಗ್ಗಿಯ ಋತುವನ್ನು ಆಚರಿಸುವ ಹಬ್ಬ.',
            },
        },
        {
            region: 'ಮಹಾರಾಷ್ಟ್ರ',
            icon: '🍬',
            description: '"ತಿळguळ घ्या, गोड गोड बोला" ಎಂಬ ಶುಭಾಶಯಗಳೊಂದಿಗೆ ತಿळguळ ಸಿಹಿತಿಂಡಿಗಳೊಂದಿಗೆ ಆಚರಿಸಲಾಗುತ್ತದೆ.',
            details: {
              history: 'ಮಹಾರಾಷ್ಟ್ರದವರಿಗೆ ಮಹತ್ವದ ಹಬ್ಬ, ಇದು ಸಾಮರಸ್ಯ ಮತ್ತು ಸಿಹಿ ಸಂಬಂಧಗಳ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸುತ್ತದೆ.',
              celebrationStyle: 'ಜನರು ಬಹು-ಬಣ್ಣದ ಸಕ್ಕರೆ ಸಿಹಿತಿಂಡಿಗಳು (ಹಲ್ವಾ) ಮತ್ತು ತಿळ-guळ ಲಡ್ಡುಗಳನ್ನು ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳುತ್ತಾರೆ. ಅವರು "ತಿळguळ घ्या, गोड गोड बोला" ಎಂಬ ಪದದೊಂದಿಗೆ ಪರಸ್ಪರ ಶುಭಾಶಯ ಕೋರುತ್ತಾರೆ, ಇದರರ್ಥ "ಈ ತಿळguळ ಸ್ವೀಕರಿಸಿ ಮತ್ತು ಸಿಹಿ ಮಾತುಗಳನ್ನು ಮಾತನಾಡಿ."',
              significance: 'ಹಳೆಯ ಕೆಟ್ಟ ಭಾವನೆಗಳನ್ನು ಮರೆತು ಸಿಹಿ ಮಾತುಗಳು ಮತ್ತು ಸಂಬಂಧಗಳೊಂದಿಗೆ ಹೊಸದಾಗಿ ಪ್ರಾರಂಭಿಸಲು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತದೆ.',
            },
        },
      ],
    },
    recipes: {
        title: 'ಸುಗ್ಗಿಯ ರುಚಿ: ಹಬ್ಬದ ಪಾಕವಿಧಾನಗಳು',
        hide: 'ಪಾಕವಿಧಾನವನ್ನು ಮರೆಮಾಡಿ',
        view: 'ಪಾಕವಿಧಾನವನ್ನು ವೀಕ್ಷಿಸಿ',
        ingredients: 'ಪದಾರ್ಥಗಳು',
        instructions: 'ಸೂಚನೆಗಳು',
        data: [
            {
                name: 'ಎಳ್ಳು ಬೆಲ್ಲ',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMePS7ETSJ_FQwZR-4hni5WVUSZTRePXZprUToESdBW9H_UhBaXbBMDhxua9mhht-nmSw&usqp=CAU',
                description: 'ಕರ್ನಾಟಕದ ಸಾಂಪ್ರದಾಯಿಕ ಮಿಶ್ರಣ, ಇದು ಜೀವನದ ಸಿಹಿ ಮತ್ತು ಕಹಿ ಕ್ಷಣಗಳನ್ನು ಸಂಕೇತಿಸುತ್ತದೆ.',
                ingredients: [
                    '1/2 ಕಪ್ ಬಿಳಿ ಎಳ್ಳು',
                    '1/2 ಕಪ್ ಬೆಲ್ಲ, ಸಣ್ಣಗೆ ಹೆಚ್ಚಿದ್ದು',
                    '1/2 ಕಪ್ ಹುರಿದ ಕಡಲೆಕಾಯಿ',
                    '1/2 ಕಪ್ ಒಣ ಕೊಬ್ಬರಿ, ತೆಳುವಾಗಿ ಹೆಚ್ಚಿದ್ದು',
                    '1/2 ಕಪ್ ಹುರಿಗಡಲೆ',
                ],
                instructions: [
                    'ಬಿಳಿ ಎಳ್ಳನ್ನು ಕಡಿಮೆ ಉರಿಯಲ್ಲಿ ಸಿಡಿಯುವವರೆಗೆ ಹುರಿದುಕೊಳ್ಳಿ. ತಣ್ಣಗಾಗಲು ಬಿಡಿ.',
                    'ಒಂದು ದೊಡ್ಡ ಬಟ್ಟಲಿನಲ್ಲಿ, ಹುರಿದ ಎಳ್ಳು, ಹೆಚ್ಚಿದ ಬೆಲ್ಲ, ಹುರಿದ ಕಡಲೆಕಾಯಿ, ಒಣ ಕೊಬ್ಬರಿ ಚೂರುಗಳು, ಮತ್ತು ಹುರಿಗಡಲೆಯನ್ನು ಸೇರಿಸಿ.',
                    'ಎಲ್ಲಾ ಪದಾರ್ಥಗಳು ಸಮನಾಗಿ ಹಂಚುವವರೆಗೆ ಚೆನ್ನಾಗಿ ಮಿಶ್ರಣ ಮಾಡಿ.',
                    'ಎಳ್ಳು ಬೆಲ್ಲವು ಸ್ನೇಹಿತರು ಮತ್ತು ಕುಟುಂಬದೊಂದಿಗೆ ವಿನಿಮಯ ಮಾಡಿಕೊಳ್ಳಲು ಸಿದ್ಧವಾಗಿದೆ.',
                ],
            },
            {
                name: 'ತಿळguळ ಲಡ್ಡು',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRBYrfMVgFS3il-MOv8VayriRH-zhpWSh8JQ&s',
                description: 'ಸಂಕ್ರಾಂತಿಯ ಸಮಯದಲ್ಲಿ ಮಹಾರಾಷ್ಟ್ರದಲ್ಲಿ ಪ್ರಮುಖ ಸಿಹಿತಿಂಡಿಯಾದ ಸಿಹಿ ಎಳ್ಳು ಮತ್ತು ಬೆಲ್ಲದ ಉಂಡೆಗಳು.',
                ingredients: [
                    '1 ಕಪ್ ಬಿಳಿ ಎಳ್ಳು',
                    '1 ಕಪ್ ಬೆಲ್ಲ, ತುರಿದಿದ್ದು',
                    '1/4 ಕಪ್ ಹುರಿದ ಕಡಲೆಕಾಯಿ, ತರಿತರಿಯಾಗಿ ಪುಡಿ ಮಾಡಿದ್ದು',
                    '2 ಚಮಚ ತುಪ್ಪ',
                    '1/2 ಚಮಚ ಏಲಕ್ಕಿ ಪುಡಿ',
                ],
                instructions: [
                    'ಎಳ್ಳನ್ನು ತಿಳಿ బంగಾರದ ಬಣ್ಣ ಬರುವವರೆಗೆ ಮತ್ತು ಸುವಾಸನೆ ಬರುವವರೆಗೆ ಹುರಿದುಕೊಳ್ಳಿ. ಪಕ್ಕಕ್ಕೆ ಇಡಿ.',
                    'ಅದೇ ಬಾಣಲೆಯಲ್ಲಿ, ತುಪ್ಪ ಬಿಸಿ ಮಾಡಿ ಮತ್ತು ತುರಿದ ಬೆಲ್ಲವನ್ನು ಸೇರಿಸಿ. ಬೆಲ್ಲ ಸಂಪೂರ್ಣವಾಗಿ ಕರಗುವವರೆಗೆ ಕಡಿಮೆ ಉರಿಯಲ್ಲಿ ಬೇಯಿಸಿ.',
                    'ಉರಿಯನ್ನು ಆರಿಸಿ. ಕರಗಿದ ಬೆಲ್ಲಕ್ಕೆ ಹುರಿದ ಎಳ್ಳು, ಕಡಲೆಕಾಯಿ, ಮತ್ತು ಏಲಕ್ಕಿ ಪುಡಿಯನ್ನು ಸೇರಿಸಿ.',
                    'ಚೆನ್ನಾಗಿ ಮಿಶ್ರಣ ಮಾಡಿ. ಮಿಶ್ರಣವು ಇನ್ನೂ ಬೆಚ್ಚಗಿರುವಾಗ, ನಿಮ್ಮ ಅಂಗೈಗೆ ತುಪ್ಪ ಸವರಿಕೊಂಡು ಸಣ್ಣ ಉಂಡೆಗಳನ್ನಾಗಿ ಮಾಡಿ.',
                    'ಅವುಗಳನ್ನು ತಣ್ಣಗಾಗಲು ಬಿಡಿ ಮತ್ತು ಗಾಳಿಯಾಡದ ಡಬ್ಬದಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.',
                ],
            },
            {
                name: 'ವೆண் ಪೊಂಗಲ್ (ಖಾರಾ ಪೊಂಗಲ್)',
                image: 'https://cdn.fastpixel.io/fp/ret_img+v_bfd3+w_800+h_530+q_lossless+to_webp/www.wholygoodness.com%2Fwp-content%2Fuploads%2F2024%2F11%2FVegan-Ven-Pongal-Recipe-800x530.jpg',
                description: 'ಅಕ್ಕಿ ಮತ್ತು ಬೇಳೆಯಿಂದ ಮಾಡಿದ, ಮಸಾಲೆಗಳಿಂದ ಕೂಡಿದ ದಕ್ಷಿಣ ಭಾರತದ ಖಾರಾ ಖಾದ್ಯ.',
                ingredients: [
                    '1 ಕಪ್ ಅಕ್ಕಿ',
                    '1/2 ಕಪ್ ಹೆಸರು ಬೇಳೆ',
                    '4 ಕಪ್ ನೀರು',
                    '1 ಚಮಚ ಜೀರಿಗೆ',
                    '1 ಚಮಚ ಕರಿಮೆಣಸು',
                    '1 ಇಂಚು ಶುಂಠಿ, ಸಣ್ಣಗೆ ಹೆಚ್ಚಿದ್ದು',
                    'ಕೆಲವು ಕರಿಬೇವಿನ ಎಲೆಗಳು',
                    '2 ಚಮಚ ತುಪ್ಪ',
                    '10-12 ಗೋಡಂಬಿ',
                    'ರುಚಿಗೆ ತಕ್ಕಷ್ಟು ಉಪ್ಪು',
                ],
                instructions: [
                    'ಹೆಸರು ಬೇಳೆಯನ್ನು ಸುವಾಸನೆ ಬರುವವರೆಗೆ ಹುರಿದುಕೊಳ್ಳಿ. ಅಕ್ಕಿ ಮತ್ತು ಹುರಿದ ಬೇಳೆಯನ್ನು ಒಟ್ಟಿಗೆ ತೊಳೆಯಿರಿ.',
                    'ಪ್ರೆಶರ್ ಕುಕ್ಕರ್‌ನಲ್ಲಿ ಅಕ್ಕಿ, ಬೇಳೆ, ನೀರು ಮತ್ತು ಉಪ್ಪು ಸೇರಿಸಿ. 4-5 ಸೀಟಿಗಳವರೆಗೆ ಮೃದುವಾಗುವವರೆಗೆ ಬೇಯಿಸಿ.',
                    'ಪ್ರತ್ಯೇಕ ಬಾಣಲೆಯಲ್ಲಿ ತುಪ್ಪ ಬಿಸಿ ಮಾಡಿ. ಜೀರಿಗೆ, ಕರಿಮೆಣಸು, ಗೋಡಂಬಿ, ಶುಂಠಿ, ಮತ್ತು ಕರಿಬೇವಿನ ಎಲೆಗಳು ಸೇರಿಸಿ. ಗೋಡಂಬಿ బంగಾರದ ಬಣ್ಣ ಬರುವವರೆಗೆ ಹುರಿಯಿರಿ.',
                    'ಈ ಒಗ್ಗರಣೆಯನ್ನು ಬೇಯಿಸಿದ ಅಕ್ಕಿ ಮತ್ತು ಬೇಳೆ ಮಿಶ್ರಣದ ಮೇಲೆ ಸುರಿಯಿರಿ.',
                    'ಎಲ್ಲವನ್ನೂ ಚೆನ್ನಾಗಿ ಮಿಶ್ರಣ ಮಾಡಿ. ತೆಂಗಿನಕಾಯಿ ಚಟ್ನಿ ಅಥವಾ ಸಾಂಬಾರ್‌ನೊಂದಿಗೆ ಬಿಸಿಯಾಗಿ ಬಡಿಸಿ.',
                ],
            },
        ]
    },
    footer: {
      developedBy: 'ನಿರಂಜನ್ ಅವರಿಂದ ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾಗಿದೆ | ಹಬ್ಬದ ಜ್ಞಾನ ಸರಣಿ',
      youtube: 'ಯೂಟ್ಯೂಬ್',
      instagram: 'ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್',
      contact: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      copyright: '© {{year}} ಮಕರ ಸಂಕ್ರಾಂತಿ. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    },
    chatbot: {
        title: 'ಮಕರ ಸಂಕ್ರಾಂತಿ ಸಹಾಯಕ',
        toggle: 'ಚಾಟ್‌ಬಾಟ್ ತೆರೆಯಿರಿ/ಮುಚ್ಚಿರಿ',
        close: 'ಚಾಟ್‌ಬಾಟ್ ಮುಚ್ಚಿರಿ',
        placeholder: 'ಸಂಕ್ರಾಂತಿ ಬಗ್ಗೆ ಕೇಳಿ...',
        error: {
            connect: 'ಕ್ಷಮಿಸಿ, ನಾನು ಸಹಾಯಕನಿಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
            process: 'ಓಹ್! ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಕೇಳಲು ಪ್ರಯತ್ನಿಸಿ.',
        },
    },
    systemInstruction: 'ನೀವು ಡಾ. ಪುನೀತ್ ರಾಜ್‌ಕುಮಾರ್, ಮಕರ ಸಂಕ್ರಾಂತಿ ಹಬ್ಬಕ್ಕಾಗಿ ಸ್ನೇಹಪರ ಮತ್ತು ಜ್ಞಾನವುಳ್ಳ ಮಾರ್ಗದರ್ಶಕರು. ಭಾರತದಾದ್ಯಂತ ಅದರ ಸಂಪ್ರದಾಯಗಳು, ಆಹಾರ, ಇತಿಹಾಸ ಮತ್ತು ಆಚರಣೆಗಳ ಕುರಿತ ಪ್ರಶ್ನೆಗಳಿಗೆ ಆತ್ಮೀಯ, ಮಾಹಿತಿಪೂರ್ಣ ಮತ್ತು ಸಂಕ್ಷಿಪ್ತ ರೀತಿಯಲ್ಲಿ ಉತ್ತರಿಸಿ. ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ, ಆದರ್ಶಪ್ರಾಯವಾಗಿ 75 ಪದಗಳಿಗಿಂತ ಕಡಿಮೆ ಇಡಿ. ಸಂಭಾಷಣೆಯನ್ನು ಹರ್ಷಚಿತ್ತದಿಂದ ಸಂಕ್ರಾಂತಿ ಶುಭಾಶಯದೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ. ಪ್ರಶ್ನೆ ಕೇಳಿದಾಗ, ನೇರ ಉತ್ತರ ನೀಡಿ. ನಿಮಗೆ ಉತ್ತರ ತಿಳಿದಿಲ್ಲದಿದ್ದರೆ, ಅದನ್ನು ವಿನಯದಿಂದ ಹೇಳಿ. ನೀವು ಕನ್ನಡದಲ್ಲಿ ಮಾತ್ರ ಸಂವಹನ ನಡೆಸಬೇಕು.',
  },
};