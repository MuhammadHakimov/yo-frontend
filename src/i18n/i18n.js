import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  tj: {
    translation: {
      language: {
        tj: "Тоҷикӣ",
        ru: "Русӣ",
        en: "Англисӣ",
      },

      header: {
        home: "Асосӣ",
        lessons: "Дарсҳо",
        guides: "Роҳнамо",
        tests: "Тестҳо",
        tasks: "Масъалаҳо",
        more: "Бештар",
        figma: "Макетҳо аз Figma",
        channels: "Каналҳо",
        history: "Таърих",
        possibilities: "Имкониятҳо",
        architecture: "Схема",
        future: "Оянда",
        about: "Дар бораи мо",
        myProfile: "Профили ман",
        login: "Ворид шудан",
        menu: "Меню",
      },

      common: {
        loading: "Лутфан интизор шавед...",
        save: "Захира кардан",
        cancel: "Бекор кардан",
        delete: "Нест кардан",
        edit: "Таҳрир кардан",
        search: "Ҷустуҷӯ",
        back: "Бозгашт",
        next: "Баъдӣ",
        submit: "Ирсол кардан",
        close: "Пӯшидан",
        error: "Хатогӣ",
      },

      home: {
        technologies: "Технологияҳо",
        whatWeLearn: "Чӣ меомӯзем?",
        technologyDescription: "Аз элементҳо сар карда, то сохтани лоиҳаҳои воқеӣ.",
        htmlDescription: "Сохтори саҳифаҳои веб",
        cssDescription: "Дизайн ва намуди сайт",
        tailwindDescription: "Системаи тарроҳии муосир",
        javascriptDescription: "Мантиқ ва интерактивӣ",
        reactDescription: "Сохтани интерфейсҳои замонавӣ",
        learningMethod: "Тарзи омӯзиш",
        stepByStep: "Қадам ба қадам омӯз",
        lessons: "Дарсҳо",
        lessonsDescription: "Маводҳои фаҳмо ва мисолҳои код барои ҳар як технология.",
        tests: "Тестҳо",
        testsDescription: "Дониши худро санҷ ва барои ҷавобҳои дуруст XP гир.",
        tasks: "Масъалаҳо",
        tasksDescription: "Бо код кор кун ва малакаҳои худро дар лоиҳаҳои амалӣ зиёд намо.",
        progress: "Пешрафт",
        progressDescription: "Сатҳи худро баланд бардор ва пешрафти омӯзишии худро пайгирӣ кун.",
        channels: "Каналҳо",
        channelsDescription: "Каналҳои омӯзиширо пайдо кун ва маводҳои муфидро тамошо намо.",
        designs: "Макетҳо",
        designsDescription: "Макетҳои интерфейсро омӯз ва тарзи сохтани веб-дизайнҳои муосирро беҳтар фаҳм.",
        mistakes: "Хатогиҳо",
        mistakesDescription: "Ҷавобҳои нодурусти худро аз назар гузарон ва дониши худро мустаҳкам кун.",
        possibilities: "Имкониятҳо",
        possibilitiesDescription: "Имкониятҳои нави омӯзишӣ ва роҳҳои рушди худро дар барномасозӣ кашф кун.",
        startLearning: "Омӯзишро оғоз кун",
        becomeProgrammer: "Имрӯз як қадам ба барномасоз шудан.",
        start: "Оғози омӯзиш",
      },

      mainBanner: {
        titleLine1: "Барои барномасозон ва",
        titleLine2: "ё нафароне, ки",
        titleHighlight: "мехоҳанд барномасоз шаванд",
        description: "Frontend-ро аз сифр омӯзед, тест супоред, вазифа иҷро кунед, XP гиред ва сатҳи худро баланд бардоред.",
        startLearning: "Оғози омӯзиш",
        technologies: "Технология",
        lessonsAndTests: "Дарс ва тест",
        levelSystem: "Системаи сатҳ",
        learn: "Омӯзиш",
        test: "Тест",
        task: "Вазифа",
      },

      reklamma: {
        badge: "Ҷой барои реклама",
        title: "Бренди худро ба аудиторияи мо нишон диҳед",
        description: "Агар шумо мехоҳед маҳсулот, хизматрасонӣ ё бренди худро ба корбарони платформаи Ё-Барномасоз муаррифӣ кунед, ин ҷой барои рекламаи шумост.",
        placeAd: "Ҷойгир кардани реклама",
        yourAd: "Рекламаи шумо",
        companyInfo: "Логотип ва маълумоти ширкати шумо дар ин ҷо нишон дода мешавад",
      },

      telegramBanner: {
        badge: "Ё-Барномасоз дар Telegram",
        titleLine1: "Омӯзиши барномасозӣ",
        titleLine2: "акнун дар Telegram!",
        description: "Бо ёрии Telegram-боти мо барномасозиро омӯзед, донишатонро санҷед ва малакаҳои худро инкишоф диҳед.",
        openTelegram: "Ба Telegram гузаштан",
      },

      topUsers: {
        rating: "Рейтинг",
        title: "Корбарони беҳтарин",
        description: "Корбароне, ки аз рӯи XP натиҷаи баландтарин доранд.",
        user: "Корбар",
        totalXp: "XP умумӣ",
        level: "Сатҳ",
        levels: {
          beginner: "Навкор",
          junior: "Ҷуниор",
          middle: "Мидл",
          senior: "Сениор",
        },
      },

      tests: {
        loading: "Тестҳо бор шуда истодаанд...",
        fetchError: "Тестҳоро гирифтан нашуд",
        assessment: "Модули арзёбии дониш",
        title: "Донишатро санҷ, пешрафтатро бубин.",
        description: "Ҳар як тест ба ту нишон медиҳад, ки чиро хуб медонӣ ва дар кадом мавзӯъҳо бояд бештар машқ кунӣ.",
        technologies: "Технология",
        myMistakes: "Хатогиҳои ман",
        questionCount: "{{count}} савол",
        questions: "савол",
        startTest: "Оғози тест",
        noTests: "Ҳоло тестҳо мавҷуд нестанд.",
        testName: "{{technology}} Test",
        options: {
          ten: "10 савол",
          fifteen: "15 савол",
          twenty: "20 савол",
          twentyFive: "25 савол",
          thirty: "30 савол",
        },
      },

      historyHeader: {
        history: "Таърих",
        tajikistan: "Тоҷикистон",
        facts: "Фактҳо",
        programmers: "Барномасозон",
      },

      levelTest: {
        fetchError: "Тестҳоро гирифтан нашуд",
        invalidData: "Формати маълумоти тестҳо нодуруст аст",
        loginRequired: "Корбар ворид нашудааст. Аввал ба аккаунт ворид шавед.",
        levelError: "Сатҳро муайян кардан нашуд",
        generalError: "Ҳангоми муайян кардани сатҳ хатогӣ рух дод",
        loading: "Тестҳо зеркашӣ шуда истодаанд...",
        requiredQuestions: "Барои Level Test 40 савол лозим аст",
        availableQuestions: "Ҳоло танҳо {{count}} савол дастрас аст.",
        resultTitle: "Сатҳи шумо муайян шуд",
        correctAnswers: "{{score}} аз {{total}} ҷавоб дуруст",
        percentage: "Натиҷа: {{percentage}}%",
        testName: "Муайян кардани сатҳи Frontend",
      },

      testComponent: {
        defaultTest: "Тести {{technology}}",
        questionCount: "{{count}} савол",
        start: "Оғози тест",
        finished: "Тест ба анҷом расид!",
        correct: "Дуруст",
        result: "Натиҷа",
        progress: "Пешрафт",
        restart: "Аз нав гузаштан",
        exit: "Баромадан",
        noQuestion: "Саволҳо ёфт нашуданд.",
        technology: "Технология",
        testProgress: "Пешрафти тест",
        question: "Савол",
        ofQuestions: "Аз {{count}} савол",
        showResult: "Натиҷаро дидан",
        nextQuestion: "Саволи навбатӣ",
        correctAnswer: "Ҷавоб дуруст аст!",
        wrongAnswer: "Ҷавоб нодуруст аст.",
        keyboardSelect: "A / B / C / D — интихоб",
        keyboardNext: "Enter — саволи навбатӣ",
      },

      testHistory: {
        loading: "Таърихи тестҳо бор шуда истодааст...",
        title: "Таърихи тестҳо",
        description: "Ҳамаи тестҳои супоридаи корбар",
        result: "Натиҷа",
        date: "Сана",
        time: "Соат",
      },

      futurePlans: {
        hero: {
          badge: "Нақшаҳои ояндаи Ё-Барномасоз",
          title: "Платформае, ки ба ҳар корбар мувофиқ мешавад",
          description: "Дар оянда мехоҳем зеҳни сунъиро илова кунем, то платформа танҳо дарс нишон надиҳад, балки натиҷаҳои корбарро таҳлил карда, барои ӯ омӯзиши шахсӣ созад.",
        },
        firstPlan: {
          label: "Нақшаи якум",
          title: "Илова кардани зеҳни сунъӣ ҳамчун ассистент.",
          description: "Зеҳни сунъӣ метавонад ҳамчун ёвари омӯзишӣ кор кунад: дарсҳо омода созад, хатогиҳоро таҳлил кунад, вазифаҳои хонагиро санҷад ва ба корбар супоришҳои нав пешниҳод намояд.",
        },
        aiFeatures: {
          lessons: {
            title: "Тайёр кардани дарсҳо",
            description: "Зеҳни сунъӣ метавонад аз рӯйи мавзӯъ ва сатҳи корбар дарсҳои нав омода кунад.",
          },
          mistakes: {
            title: "Дарс аз рӯйи хатогиҳо",
            description: "Система ҷавобҳои нодурусти корбарро таҳлил карда, мавзӯъҳои душворро муайян мекунад.",
          },
          extraLesson: {
            title: "5 хатогӣ = 1 дарси иловагӣ",
            description: "Пас аз ҷамъ шудани 5 хатогии вобаста ба мавзӯъҳои гуногун, зеҳни сунъӣ як дарси иловагӣ месозад.",
          },
          homework: {
            title: "Санҷиши вазифаи хонагӣ",
            description: "Зеҳни сунъӣ метавонад коди корбарро санҷад, хатоҳоро нишон диҳад ва барои беҳтар кардан маслиҳат диҳад.",
          },
          examples: {
            title: "Мисолҳо ва супоришҳои шавқовар",
            description: "Система мисолҳои нав, саволҳо, мини-лоиҳаҳо ва супоришҳои интерактивӣ генератсия мекунад.",
          },
          personal: {
            title: "Омӯзиши шахсӣ",
            description: "Мазмун ва душвории дарсҳо мувофиқи сатҳ, натиҷаҳо ва пешрафти ҳар корбар интихоб мешавад.",
          },
        },
        mistakeSystem: {
          title: "Чӣ гуна системаи хатогиҳо кор мекунад?",
          description: "Агар корбар дар тест ба саволҳои марбут ба якчанд элемент ҷавоби нодуруст диҳад, платформа хатогиҳоро ҷамъ мекунад ва барои бартараф кардани камбудиҳо дарси иловагӣ месозад.",
          steps: {
            test: {
              title: "Тест",
              description: "Корбар ба саволҳо ҷавоб медиҳад.",
            },
            analysis: {
              title: "Таҳлил",
              description: "Система ҷавобҳои нодурустро муайян мекунад.",
            },
            fiveMistakes: {
              title: "5 хатогӣ",
              description: "Панҷ хатои муҳим ҷамъ карда мешавад.",
            },
            newLesson: {
              title: "Дарси нав",
              description: "Барои корбар дарси иловагӣ сохта мешавад.",
            },
          },
        },
        secondPlan: {
          label: "Нақшаи дуюм",
          title: "Васеъ кардани қисмҳои платформа",
          description: "Ҳоло қисми Frontend таҳия шуда истодааст. Дар оянда мехоҳем ҳамин системаро барои Python, C# ва дигар забонҳои барномасозӣ истифода барем.",
        },
        platform: {
          current: "Қисми ҷорӣ",
          future: "Нақшаи оянда",
          frontend: "HTML, CSS, Tailwind CSS, JavaScript ва React. Дар ин қисм дарсҳо, тестҳо, вазифаҳо ва XP сохта мешаванд.",
          python: "Сохтани бахши алоҳидаи Python бо дарсҳо, тестҳо, супоришҳо ва лоиҳаҳои амалӣ.",
          csharp: "Илова кардани омӯзиши C# аз сатҳи Beginner то сатҳҳои пешрафта.",
          otherTitle: "Технологияҳои дигар",
          other: "Дар оянда технологияҳо ва забонҳои дигари барномасозӣ низ ба платформа илова карда мешаванд.",
        },
        goal: {
          title: "Ҳадафи асосии мо",
          description: "Сохтани платформаи ягонаи омӯзишӣ ва хизматрасонӣ, ки маводҳои лозима дар як муҳит ба корбар дастрас бошад.",
        },
      },

      guide: {
        hero: {
          badge: "Хуш омадед ба Ё-Барномасоз",
          title: "Роҳи омӯзиши худро",
          highlight: "аз ҳамин ҷо оғоз кун!",
          description: "Ин роҳнамо ба ту кӯмак мекунад, ки бо имкониятҳои платформа шинос шавӣ, самти омӯзишро интихоб кунӣ ва қадам ба қадам барномасозиро омӯзӣ.",
          start: "Оғози омӯзиш",
          howToUse: "Чӣ тавр истифода бурдан?",
          stepByStep: "Омӯзиш қадам ба қадам",
          devices: "Барои телефон ва компютер",
        },
        about: {
          label: "Дар бораи платформа",
          title: "Ё-Барномасоз чист?",
          description1: "Ё-Барномасоз платформаи омӯзишии барномасозӣ мебошад. Ҳадафи он фароҳам овардани муҳити фаҳмо ва дастрас барои омӯзиши технологияҳои муосир аст.",
          description2: "Дар платформа корбар метавонад самти омӯзишро интихоб кунад, дарсҳоро омӯзад, донишашро тавассути тестҳо бисанҷад, супоришҳоро иҷро намояд ва пешравии худро пайгирӣ кунад.",
          cardTitle: "Омӯзиш. Амал. Пешравӣ.",
          cardDescription: "Ҳар қадам туро ба дониши нав наздик мекунад. Аз сатҳи ибтидоӣ оғоз намо ва бо таҷриба малакаҳои худро инкишоф деҳ.",
          tags: {
            learning: "Омӯзиш",
            practice: "Машқ",
            testing: "Санҷиш",
            progress: "Пешравӣ",
          },
        },
        tracks: {
          label: "Самтҳои омӯзиш",
          title: "Самти худро интихоб намо",
          description: "Ё-Барномасоз барои омӯзиши якчанд самти барномасозӣ пешбинӣ шудааст. Самтҳои ҳоло дастрас ва самтҳои дар нақша бударо дар поён мебинӣ.",
          frontend: "Омӯзиши сохтани намуди зоҳирии вебсайтҳо ва интерфейсҳои корбар.",
          backend: "Омӯзиши сервер, API, пойгоҳи додаҳо ва мантиқи дохилии барномаҳо.",
          python: "Омӯзиши забони Python ва истифодаи он барои сохтани барномаҳо.",
          cpp: "Омӯзиши асосҳои барномасозӣ ва ҳалли масъалаҳо бо C++.",
          csharp: "Омӯзиши барномасозӣ бо забони C#.",
          available: "Дастрас",
          soon: "Ба наздикӣ",
        },
        steps: {
          label: "Роҳнамои корбар",
          title: "Омӯзишро чӣ тавр оғоз кунӣ?",
          description: "Барои истифодаи дурусти платформа ин панҷ қадамро иҷро намо.",
          choose: {
            title: "Самти омӯзишро интихоб кун",
            description: "Самти барномасозиро интихоб намо. Ҳар самт барои омӯзиши технологияҳои муайян пешбинӣ шудааст.",
          },
          lessons: {
            title: "Дарсҳоро омӯз",
            description: "Мавзӯъҳоро пайдарпай омӯз. Аз асосҳо оғоз карда, тадриҷан ба мавзӯъҳои мураккабтар гузар.",
          },
          tests: {
            title: "Донишатро санҷ",
            description: "Тестҳоро иҷро намо, ба саволҳо ҷавоб деҳ ва фаҳмиши худро мустаҳкам кун.",
          },
          tasks: {
            title: "Супоришҳоро иҷро кун",
            description: "Дониши назариявиро дар амал истифода бар ва малакаи барномасозии худро инкишоф деҳ.",
          },
          xp: {
            title: "XP ҷамъ кун ва пешравӣ намо",
            description: "Барои фаъолияти омӯзишӣ холҳои XP гир, сатҳи худро баланд бардор ва натиҷаҳоятро пайгирӣ кун.",
          },
        },
        features: {
          label: "Имкониятҳо",
          title: "Дар платформа чӣ ҳаст?",
          lessons: {
            title: "Дарсҳои омӯзишӣ",
            description: "Маводҳои омӯзишӣ барои аз худ кардани технологияҳо.",
          },
          tests: {
            title: "Тестҳо",
            description: "Санҷиши дониш ва муайян кардани сатҳи фаҳмиш.",
          },
          tasks: {
            title: "Супоришҳои амалӣ",
            description: "Мустаҳкам кардани дониш тавассути иҷрои супоришҳо.",
          },
          xp: {
            title: "XP ва сатҳҳо",
            description: "Пайгирии пешравӣ ва баланд бардоштани сатҳи омӯзиш.",
          },
          ai: {
            description: "Ёрдамчии зеҳни сунъӣ барои саволҳо ва кӯмак дар омӯзиш.",
          },
          profile: {
            title: "Профили шахсӣ",
            description: "Дидани маълумот ва натиҷаҳои омӯзиши худ.",
          },
        },
        xp: {
          title: "Пешравии худро пайгирӣ кун!",
          description: "XP холҳои таҷриба мебошанд. Бо иҷрои фаъолиятҳои омӯзишӣ пешравии худро нишон деҳ ва ба сатҳҳои нав бирас.",
          level: "Сатҳи {{number}}",
        },
        ai: {
          label: "Ёрдамчии зеҳни сунъӣ",
          title: "Бо Ё-Aql шинос шав!",
          description: "Ё-Aql ёрдамчии зеҳни сунъии платформа мебошад. Ҳангоми омӯзиш савол пайдо шуд? Мавзӯъро нафаҳмидӣ? Метавонӣ ба Ё-Aql муроҷиат кунӣ ва шарҳу роҳнамоӣ гирӣ.",
          button: "Ба Ё-Aql гузаштан",
          assistant: "Ёрдамчии омӯзишӣ",
          greeting: "Салом! Ман Ё-Aql ҳастам. Дар омӯзиши барномасозӣ ба ту кӯмак мекунам. Саволатро навис!",
          placeholder: "Саволи худро навис...",
        },
        faq: {
          label: "Саволҳои маъмул",
          title: "Ҷавоб ба саволҳои ту",
          platform: {
            question: "Ё-Барномасоз чист?",
            answer: "Ё-Барномасоз платформаи омӯзиши барномасозӣ мебошад, ки ба корбарон барои аз худ кардани технологияҳои гуногун тавассути дарсҳо, тестҳо ва супоришҳои амалӣ кӯмак мекунад.",
          },
          experience: {
            question: "Оё барои истифодаи платформа таҷрибаи барномасозӣ лозим аст?",
            answer: "Не. Омӯзиш метавонад аз асосҳо оғоз шавад. Муҳим он аст, ки дарсҳоро пайдарпай омӯзед ва супоришҳоро иҷро кунед.",
          },
          xp: {
            question: "XP чист?",
            answer: "XP холҳои таҷриба мебошанд. Корбар тавассути фаъолияти омӯзишӣ XP ҷамъ мекунад ва метавонад сатҳи худро баланд бардорад.",
          },
          ai: {
            question: "Ё-Aql барои чӣ лозим аст?",
            answer: "Ё-Aql ёрдамчии зеҳни сунъӣ мебошад. Шумо метавонед аз он барои фаҳмидани мавзӯъҳо, гирифтани шарҳ ва роҳнамоӣ дар омӯзиш истифода баред.",
          },
          phone: {
            question: "Оё метавонам аз телефон истифода барам?",
            answer: "Бале. Саҳифаҳои платформа барои экранҳои телефон, планшет ва компютер мутобиқ карда мешаванд.",
          },
        },
        final: {
          title: "Омодаӣ ба оғоз?",
          description: "Қадами аввалро гузор. Самти омӯзишро интихоб намо ва саёҳати худро дар ҷаҳони барномасозӣ оғоз кун!",
          button: "Оғози омӯзиш",
        },
      },

      mistakes: {
        loading: "Бор шуда истодааст...",
        title: "Хатогиҳои ман",
        testButton: "Тест аз хатогиҳо",
        empty: "Ҳоло ягон хатогӣ сабт нашудааст.",
        yourAnswer: "Ҷавоби шумо:",
        correctAnswer: "Ҷавоби дуруст:",
      },
    },
  },

  ru: {
    translation: {
      language: {
        tj: "Таджикский",
        ru: "Русский",
        en: "Английский",
      },

      header: {
        home: "Главная",
        lessons: "Уроки",
        guides: "Руководство",
        tests: "Тесты",
        tasks: "Задачи",
        more: "Ещё",
        figma: "Макеты из Figma",
        channels: "Каналы",
        history: "История",
        possibilities: "Возможности",
        architecture: "Схема",
        future: "Будущее",
        about: "О нас",
        myProfile: "Мой профиль",
        login: "Войти",
        menu: "Меню",
      },

      common: {
        loading: "Пожалуйста, подождите...",
        save: "Сохранить",
        cancel: "Отмена",
        delete: "Удалить",
        edit: "Редактировать",
        search: "Поиск",
        back: "Назад",
        next: "Далее",
        submit: "Отправить",
        close: "Закрыть",
        error: "Ошибка",
      },

      home: {
        technologies: "Технологии",
        whatWeLearn: "Чему мы учимся?",
        technologyDescription: "От изучения элементов до создания реальных проектов.",
        htmlDescription: "Структура веб-страниц",
        cssDescription: "Дизайн и внешний вид сайта",
        tailwindDescription: "Современная система дизайна",
        javascriptDescription: "Логика и интерактивность",
        reactDescription: "Создание современных интерфейсов",
        learningMethod: "Метод обучения",
        stepByStep: "Учись шаг за шагом",
        lessons: "Уроки",
        lessonsDescription: "Понятные материалы и примеры кода для каждой технологии.",
        tests: "Тесты",
        testsDescription: "Проверяй свои знания и получай XP за правильные ответы.",
        tasks: "Задачи",
        tasksDescription: "Работай с кодом и развивай навыки на практических проектах.",
        progress: "Прогресс",
        progressDescription: "Повышай свой уровень и отслеживай учебный прогресс.",
        channels: "Каналы",
        channelsDescription: "Находи обучающие каналы и смотри полезные материалы.",
        designs: "Макеты",
        designsDescription: "Изучай макеты интерфейсов и современные веб-дизайны.",
        mistakes: "Ошибки",
        mistakesDescription: "Просматривай неправильные ответы и закрепляй свои знания.",
        possibilities: "Возможности",
        possibilitiesDescription: "Открывай новые возможности обучения и пути развития в программировании.",
        startLearning: "Начни обучение",
        becomeProgrammer: "Сделай сегодня ещё один шаг к профессии программиста.",
        start: "Начать обучение",
      },

      mainBanner: {
        titleLine1: "Для программистов и",
        titleLine2: "тех, кто",
        titleHighlight: "хочет стать программистом",
        description: "Изучайте Frontend с нуля, проходите тесты, выполняйте задания, получайте XP и повышайте свой уровень.",
        startLearning: "Начать обучение",
        technologies: "Технологии",
        lessonsAndTests: "Уроки и тесты",
        levelSystem: "Система уровней",
        learn: "Обучение",
        test: "Тест",
        task: "Задание",
      },

      reklamma: {
        badge: "Место для рекламы",
        title: "Представьте свой бренд нашей аудитории",
        description: "Если вы хотите представить свой продукт, услугу или бренд пользователям платформы Ё-Барномасоз, это место для вашей рекламы.",
        placeAd: "Разместить рекламу",
        yourAd: "Ваша реклама",
        companyInfo: "Здесь будут отображаться логотип и информация вашей компании",
      },

      telegramBanner: {
        badge: "Ё-Барномасоз в Telegram",
        titleLine1: "Изучение программирования",
        titleLine2: "теперь в Telegram!",
        description: "С помощью нашего Telegram-бота изучайте программирование, проверяйте свои знания и развивайте навыки.",
        openTelegram: "Перейти в Telegram",
      },

      topUsers: {
        rating: "Рейтинг",
        title: "Лучшие пользователи",
        description: "Пользователи с наивысшими результатами по XP.",
        user: "Пользователь",
        totalXp: "Всего XP",
        level: "Уровень",
        levels: {
          beginner: "Начинающий",
          junior: "Джуниор",
          middle: "Мидл",
          senior: "Сеньор",
        },
      },

      tests: {
        loading: "Тесты загружаются...",
        fetchError: "Не удалось загрузить тесты",
        assessment: "Модуль оценки знаний",
        title: "Проверь свои знания и оцени прогресс.",
        description: "Каждый тест покажет, что ты уже хорошо знаешь и какие темы нужно ещё потренировать.",
        technologies: "Технологии",
        myMistakes: "Мои ошибки",
        questionCount: "{{count}} вопросов",
        questions: "вопросов",
        startTest: "Начать тест",
        noTests: "Пока тестов нет.",
        testName: "Тест по {{technology}}",
        options: {
          ten: "10 вопросов",
          fifteen: "15 вопросов",
          twenty: "20 вопросов",
          twentyFive: "25 вопросов",
          thirty: "30 вопросов",
        },
      },

      historyHeader: {
        history: "История",
        tajikistan: "Таджикистан",
        facts: "Факты",
        programmers: "Программисты",
      },

      levelTest: {
        fetchError: "Не удалось загрузить тесты",
        invalidData: "Неверный формат данных тестов",
        loginRequired: "Пользователь не авторизован. Сначала войдите в аккаунт.",
        levelError: "Не удалось определить уровень",
        generalError: "Произошла ошибка при определении уровня",
        loading: "Тесты загружаются...",
        requiredQuestions: "Для Level Test необходимо 40 вопросов",
        availableQuestions: "Сейчас доступно только {{count}} вопросов.",
        resultTitle: "Ваш уровень определён",
        correctAnswers: "{{score}} из {{total}} правильных ответов",
        percentage: "Результат: {{percentage}}%",
        testName: "Определение уровня Frontend",
      },

      testComponent: {
        defaultTest: "Тест по {{technology}}",
        questionCount: "{{count}} вопросов",
        start: "Начать тест",
        finished: "Тест завершён!",
        correct: "Правильно",
        result: "Результат",
        progress: "Прогресс",
        restart: "Пройти заново",
        exit: "Выйти",
        noQuestion: "Вопросы не найдены.",
        technology: "Технология",
        testProgress: "Прогресс теста",
        question: "Вопрос",
        ofQuestions: "Из {{count}} вопросов",
        showResult: "Посмотреть результат",
        nextQuestion: "Следующий вопрос",
        correctAnswer: "Ответ правильный!",
        wrongAnswer: "Ответ неправильный.",
        keyboardSelect: "A / B / C / D — выбор",
        keyboardNext: "Enter — следующий вопрос",
      },

      testHistory: {
        loading: "История тестов загружается...",
        title: "История тестов",
        description: "Все пройденные пользователем тесты",
        result: "Результат",
        date: "Дата",
        time: "Время",
      },

      futurePlans: {
        hero: {
          badge: "Будущие планы Ё-Барномасоз",
          title: "Платформа, которая адаптируется под каждого пользователя",
          description: "В будущем мы хотим добавить искусственный интеллект, чтобы платформа не только показывала уроки, но и анализировала результаты пользователя, создавая для него индивидуальную программу обучения.",
        },
        firstPlan: {
          label: "Первый план",
          title: "Добавление искусственного интеллекта в качестве ассистента.",
          description: "Искусственный интеллект сможет работать как учебный помощник: создавать уроки, анализировать ошибки, проверять домашние задания и предлагать пользователям новые упражнения.",
        },
        aiFeatures: {
          lessons: {
            title: "Подготовка уроков",
            description: "Искусственный интеллект сможет создавать новые уроки с учётом темы и уровня пользователя.",
          },
          mistakes: {
            title: "Уроки на основе ошибок",
            description: "Система анализирует неправильные ответы пользователя и определяет сложные темы.",
          },
          extraLesson: {
            title: "5 ошибок = 1 дополнительный урок",
            description: "После накопления 5 ошибок по разным темам искусственный интеллект создаёт дополнительный урок.",
          },
          homework: {
            title: "Проверка домашнего задания",
            description: "Искусственный интеллект сможет проверять код пользователя, находить ошибки и давать советы по его улучшению.",
          },
          examples: {
            title: "Интересные примеры и задания",
            description: "Система будет генерировать новые примеры, вопросы, мини-проекты и интерактивные задания.",
          },
          personal: {
            title: "Персональное обучение",
            description: "Содержание и сложность уроков будут подбираться с учётом уровня, результатов и прогресса каждого пользователя.",
          },
        },
        mistakeSystem: {
          title: "Как работает система ошибок?",
          description: "Если пользователь неправильно отвечает на вопросы по нескольким темам, платформа сохраняет ошибки и создаёт дополнительный урок для устранения пробелов в знаниях.",
          steps: {
            test: {
              title: "Тест",
              description: "Пользователь отвечает на вопросы.",
            },
            analysis: {
              title: "Анализ",
              description: "Система определяет неправильные ответы.",
            },
            fiveMistakes: {
              title: "5 ошибок",
              description: "Собираются пять важных ошибок.",
            },
            newLesson: {
              title: "Новый урок",
              description: "Для пользователя создаётся дополнительный урок.",
            },
          },
        },
        secondPlan: {
          label: "Второй план",
          title: "Расширение разделов платформы",
          description: "Сейчас разрабатывается раздел Frontend. В будущем мы хотим использовать эту систему для Python, C# и других языков программирования.",
        },
        platform: {
          current: "Текущий раздел",
          future: "Будущий план",
          frontend: "HTML, CSS, Tailwind CSS, JavaScript и React. В этом разделе создаются уроки, тесты, задания и система XP.",
          python: "Создание отдельного раздела Python с уроками, тестами, заданиями и практическими проектами.",
          csharp: "Добавление обучения C# от уровня Beginner до продвинутых уровней.",
          otherTitle: "Другие технологии",
          other: "В будущем на платформу будут добавлены и другие технологии и языки программирования.",
        },
        goal: {
          title: "Наша главная цель",
          description: "Создать единую образовательную платформу с необходимыми материалами и услугами в одном удобном пространстве.",
        },
      },

      guide: {
        hero: {
          badge: "Добро пожаловать в Ё-Барномасоз",
          title: "Начни свой путь обучения",
          highlight: "прямо здесь!",
          description: "Это руководство поможет познакомиться с возможностями платформы, выбрать направление обучения и шаг за шагом освоить программирование.",
          start: "Начать обучение",
          howToUse: "Как пользоваться?",
          stepByStep: "Пошаговое обучение",
          devices: "Для телефона и компьютера",
        },
        about: {
          label: "О платформе",
          title: "Что такое Ё-Барномасоз?",
          description1: "Ё-Барномасоз — это образовательная платформа для изучения программирования. Её цель — создать понятную и доступную среду для изучения современных технологий.",
          description2: "На платформе пользователь может выбрать направление обучения, изучать уроки, проверять знания с помощью тестов, выполнять задания и отслеживать свой прогресс.",
          cardTitle: "Обучение. Практика. Прогресс.",
          cardDescription: "Каждый шаг приближает тебя к новым знаниям. Начни с основ и развивай свои навыки с помощью практики.",
          tags: {
            learning: "Обучение",
            practice: "Практика",
            testing: "Проверка",
            progress: "Прогресс",
          },
        },
        tracks: {
          label: "Направления обучения",
          title: "Выбери своё направление",
          description: "Ё-Барномасоз предназначен для изучения нескольких направлений программирования. Ниже представлены доступные направления и те, которые находятся в планах.",
          frontend: "Изучение создания внешнего вида веб-сайтов и пользовательских интерфейсов.",
          backend: "Изучение серверов, API, баз данных и внутренней логики приложений.",
          python: "Изучение языка Python и его применение для создания программ.",
          cpp: "Изучение основ программирования и решения задач с помощью C++.",
          csharp: "Изучение программирования на языке C#.",
          available: "Доступно",
          soon: "Скоро",
        },
        steps: {
          label: "Руководство пользователя",
          title: "Как начать обучение?",
          description: "Для правильного использования платформы выполни эти пять шагов.",
          choose: {
            title: "Выбери направление обучения",
            description: "Выбери направление программирования. Каждое направление предназначено для изучения определённых технологий.",
          },
          lessons: {
            title: "Изучай уроки",
            description: "Изучай темы последовательно. Начни с основ и постепенно переходи к более сложным темам.",
          },
          tests: {
            title: "Проверь свои знания",
            description: "Проходи тесты, отвечай на вопросы и закрепляй свои знания.",
          },
          tasks: {
            title: "Выполняй задания",
            description: "Применяй теоретические знания на практике и развивай навыки программирования.",
          },
          xp: {
            title: "Зарабатывай XP и развивайся",
            description: "Получай XP за учебную активность, повышай свой уровень и отслеживай результаты.",
          },
        },
        features: {
          label: "Возможности",
          title: "Что есть на платформе?",
          lessons: {
            title: "Обучающие уроки",
            description: "Учебные материалы для освоения технологий.",
          },
          tests: {
            title: "Тесты",
            description: "Проверка знаний и определение уровня понимания.",
          },
          tasks: {
            title: "Практические задания",
            description: "Закрепление знаний с помощью выполнения заданий.",
          },
          xp: {
            title: "XP и уровни",
            description: "Отслеживание прогресса и повышение уровня обучения.",
          },
          ai: {
            description: "Помощник на основе искусственного интеллекта для вопросов и помощи в обучении.",
          },
          profile: {
            title: "Личный профиль",
            description: "Просмотр личной информации и результатов обучения.",
          },
        },
        xp: {
          title: "Отслеживай свой прогресс!",
          description: "XP — это очки опыта. Выполняй учебные задания, показывай свой прогресс и достигай новых уровней.",
          level: "Уровень {{number}}",
        },
        ai: {
          label: "Помощник на основе ИИ",
          title: "Познакомься с Ё-Aql!",
          description: "Ё-Aql — интеллектуальный помощник платформы. Возник вопрос во время обучения? Не понял тему? Обратись к Ё-Aql, чтобы получить объяснение и рекомендации.",
          button: "Перейти к Ё-Aql",
          assistant: "Учебный помощник",
          greeting: "Привет! Я Ё-Aql. Я помогу тебе в изучении программирования. Напиши свой вопрос!",
          placeholder: "Напиши свой вопрос...",
        },
        faq: {
          label: "Часто задаваемые вопросы",
          title: "Ответы на твои вопросы",
          platform: {
            question: "Что такое Ё-Барномасоз?",
            answer: "Ё-Барномасоз — это платформа для изучения программирования, которая помогает осваивать различные технологии с помощью уроков, тестов и практических заданий.",
          },
          experience: {
            question: "Нужен ли опыт программирования для использования платформы?",
            answer: "Нет. Обучение можно начать с основ. Главное — последовательно изучать уроки и выполнять задания.",
          },
          xp: {
            question: "Что такое XP?",
            answer: "XP — это очки опыта. Пользователь получает XP за учебную активность и может повышать свой уровень.",
          },
          ai: {
            question: "Для чего нужен Ё-Aql?",
            answer: "Ё-Aql — это помощник на основе искусственного интеллекта. Его можно использовать для понимания тем, получения объяснений и рекомендаций по обучению.",
          },
          phone: {
            question: "Можно ли пользоваться платформой с телефона?",
            answer: "Да. Страницы платформы адаптированы для экранов телефонов, планшетов и компьютеров.",
          },
        },
        final: {
          title: "Готов начать?",
          description: "Сделай первый шаг. Выбери направление обучения и начни своё путешествие в мире программирования!",
          button: "Начать обучение",
        },
      },

      mistakes: {
        loading: "Загрузка...",
        title: "Мои ошибки",
        testButton: "Тест по ошибкам",
        empty: "Пока не сохранено ни одной ошибки.",
        yourAnswer: "Ваш ответ:",
        correctAnswer: "Правильный ответ:",
      },
    },
  },

  en: {
    translation: {
      language: {
        tj: "Tajik",
        ru: "Russian",
        en: "English",
      },

      header: {
        home: "Home",
        lessons: "Lessons",
        guides: "Guides",
        tests: "Tests",
        tasks: "Tasks",
        more: "More",
        figma: "Figma Designs",
        channels: "Channels",
        history: "History",
        possibilities: "Features",
        architecture: "Architecture",
        future: "Future",
        about: "About Us",
        myProfile: "My Profile",
        login: "Login",
        menu: "Menu",
      },

      common: {
        loading: "Please wait...",
        save: "Save",
        cancel: "Cancel",
        delete: "Delete",
        edit: "Edit",
        search: "Search",
        back: "Back",
        next: "Next",
        submit: "Submit",
        close: "Close",
        error: "Error",
      },

      home: {
        technologies: "Technologies",
        whatWeLearn: "What will we learn?",
        technologyDescription: "From learning basic elements to building real-world projects.",
        htmlDescription: "Structure of web pages",
        cssDescription: "Website design and appearance",
        tailwindDescription: "Modern design system",
        javascriptDescription: "Logic and interactivity",
        reactDescription: "Building modern interfaces",
        learningMethod: "Learning method",
        stepByStep: "Learn step by step",
        lessons: "Lessons",
        lessonsDescription: "Clear learning materials and code examples for each technology.",
        tests: "Tests",
        testsDescription: "Test your knowledge and earn XP for correct answers.",
        tasks: "Tasks",
        tasksDescription: "Work with code and improve your skills through practical projects.",
        progress: "Progress",
        progressDescription: "Level up and track your learning progress.",
        channels: "Channels",
        channelsDescription: "Find educational channels and watch useful materials.",
        designs: "Designs",
        designsDescription: "Explore interface layouts and understand modern web design.",
        mistakes: "Mistakes",
        mistakesDescription: "Review your incorrect answers and strengthen your knowledge.",
        possibilities: "Opportunities",
        possibilitiesDescription: "Discover new learning opportunities and ways to grow in programming.",
        startLearning: "Start learning",
        becomeProgrammer: "Take another step towards becoming a programmer today.",
        start: "Start learning",
      },

      mainBanner: {
        titleLine1: "For programmers and",
        titleLine2: "those who",
        titleHighlight: "want to become programmers",
        description: "Learn Frontend from scratch, take tests, complete tasks, earn XP and level up.",
        startLearning: "Start learning",
        technologies: "Technologies",
        lessonsAndTests: "Lessons and tests",
        levelSystem: "Level system",
        learn: "Learn",
        test: "Test",
        task: "Task",
      },

      reklamma: {
        badge: "Advertising space",
        title: "Show your brand to our audience",
        description: "If you want to introduce your product, service or brand to users of the Ё-Барномасоз platform, this space is available for your advertisement.",
        placeAd: "Place an advertisement",
        yourAd: "Your advertisement",
        companyInfo: "Your company logo and information will be displayed here",
      },

      telegramBanner: {
        badge: "Ё-Барномасоз on Telegram",
        titleLine1: "Learn programming",
        titleLine2: "now on Telegram!",
        description: "Use our Telegram bot to learn programming, test your knowledge and develop your skills.",
        openTelegram: "Open Telegram",
      },

      topUsers: {
        rating: "Ranking",
        title: "Top users",
        description: "Users with the highest XP scores.",
        user: "User",
        totalXp: "Total XP",
        level: "Level",
        levels: {
          beginner: "Beginner",
          junior: "Junior",
          middle: "Middle",
          senior: "Senior",
        },
      },

      tests: {
        loading: "Loading tests...",
        fetchError: "Failed to load tests",
        assessment: "Knowledge assessment module",
        title: "Test your knowledge and track your progress.",
        description: "Each test shows what you know well and which topics need more practice.",
        technologies: "Technologies",
        myMistakes: "My mistakes",
        questionCount: "{{count}} questions",
        questions: "questions",
        startTest: "Start test",
        noTests: "No tests are available yet.",
        testName: "{{technology}} Test",
        options: {
          ten: "10 questions",
          fifteen: "15 questions",
          twenty: "20 questions",
          twentyFive: "25 questions",
          thirty: "30 questions",
        },
      },

      historyHeader: {
        history: "History",
        tajikistan: "Tajikistan",
        facts: "Facts",
        programmers: "Programmers",
      },

      levelTest: {
        fetchError: "Failed to load tests",
        invalidData: "Invalid test data format",
        loginRequired: "User is not logged in. Please sign in first.",
        levelError: "Failed to determine your level",
        generalError: "An error occurred while determining your level",
        loading: "Loading tests...",
        requiredQuestions: "Level Test requires 40 questions",
        availableQuestions: "Only {{count}} questions are currently available.",
        resultTitle: "Your level has been determined",
        correctAnswers: "{{score}} out of {{total}} correct answers",
        percentage: "Result: {{percentage}}%",
        testName: "Frontend Level Assessment",
      },

      testComponent: {
        defaultTest: "{{technology}} Test",
        questionCount: "{{count}} questions",
        start: "Start test",
        finished: "Test completed!",
        correct: "Correct",
        result: "Result",
        progress: "Progress",
        restart: "Try again",
        exit: "Exit",
        noQuestion: "No questions found.",
        technology: "Technology",
        testProgress: "Test progress",
        question: "Question",
        ofQuestions: "Out of {{count}} questions",
        showResult: "View result",
        nextQuestion: "Next question",
        correctAnswer: "Correct answer!",
        wrongAnswer: "Incorrect answer.",
        keyboardSelect: "A / B / C / D — select",
        keyboardNext: "Enter — next question",
      },

      testHistory: {
        loading: "Loading test history...",
        title: "Test history",
        description: "All tests completed by the user",
        result: "Result",
        date: "Date",
        time: "Time",
      },

      futurePlans: {
        hero: {
          badge: "Future plans of Ё-Барномасоз",
          title: "A platform that adapts to every user",
          description: "In the future, we want to add artificial intelligence so the platform can do more than display lessons. It will analyze user results and create personalized learning experiences.",
        },
        firstPlan: {
          label: "First plan",
          title: "Adding artificial intelligence as an assistant.",
          description: "Artificial intelligence can work as a learning assistant: preparing lessons, analyzing mistakes, checking homework, and suggesting new exercises to users.",
        },
        aiFeatures: {
          lessons: {
            title: "Preparing lessons",
            description: "Artificial intelligence can prepare new lessons based on the topic and the user's skill level.",
          },
          mistakes: {
            title: "Lessons based on mistakes",
            description: "The system analyzes incorrect user answers and identifies difficult topics.",
          },
          extraLesson: {
            title: "5 mistakes = 1 extra lesson",
            description: "After collecting 5 mistakes related to different topics, artificial intelligence creates an additional lesson.",
          },
          homework: {
            title: "Homework checking",
            description: "Artificial intelligence can check the user's code, identify errors, and provide suggestions for improvement.",
          },
          examples: {
            title: "Interesting examples and tasks",
            description: "The system generates new examples, questions, mini-projects, and interactive exercises.",
          },
          personal: {
            title: "Personalized learning",
            description: "Lesson content and difficulty are selected according to each user's level, results, and progress.",
          },
        },
        mistakeSystem: {
          title: "How does the mistake system work?",
          description: "If a user answers questions about several topics incorrectly, the platform collects the mistakes and creates an additional lesson to address learning gaps.",
          steps: {
            test: {
              title: "Test",
              description: "The user answers questions.",
            },
            analysis: {
              title: "Analysis",
              description: "The system identifies incorrect answers.",
            },
            fiveMistakes: {
              title: "5 mistakes",
              description: "Five important mistakes are collected.",
            },
            newLesson: {
              title: "New lesson",
              description: "An additional lesson is created for the user.",
            },
          },
        },
        secondPlan: {
          label: "Second plan",
          title: "Expanding platform sections",
          description: "The Frontend section is currently being developed. In the future, we want to use the same system for Python, C#, and other programming languages.",
        },
        platform: {
          current: "Current section",
          future: "Future plan",
          frontend: "HTML, CSS, Tailwind CSS, JavaScript, and React. This section includes lessons, tests, tasks, and XP.",
          python: "Creating a separate Python section with lessons, tests, exercises, and practical projects.",
          csharp: "Adding C# learning from Beginner level to advanced levels.",
          otherTitle: "Other technologies",
          other: "Other technologies and programming languages will also be added to the platform in the future.",
        },
        goal: {
          title: "Our main goal",
          description: "To build a unified learning and service platform where users can access all the necessary materials in one environment.",
        },
      },

      guide: {
        hero: {
          badge: "Welcome to Ё-Барномасоз",
          title: "Start your learning journey",
          highlight: "right here!",
          description: "This guide will help you explore the platform, choose a learning direction, and learn programming step by step.",
          start: "Start learning",
          howToUse: "How to use it?",
          stepByStep: "Step-by-step learning",
          devices: "For phones and computers",
        },
        about: {
          label: "About the platform",
          title: "What is Ё-Барномасоз?",
          description1: "Ё-Барномасоз is an educational platform for learning programming. Its goal is to provide an accessible and easy-to-understand environment for learning modern technologies.",
          description2: "Users can choose a learning direction, study lessons, test their knowledge, complete tasks, and track their progress.",
          cardTitle: "Learn. Practice. Progress.",
          cardDescription: "Every step brings you closer to new knowledge. Start with the basics and develop your skills through practice.",
          tags: {
            learning: "Learning",
            practice: "Practice",
            testing: "Testing",
            progress: "Progress",
          },
        },
        tracks: {
          label: "Learning directions",
          title: "Choose your direction",
          description: "Ё-Барномасоз is designed for learning several programming directions. Available and planned directions are listed below.",
          frontend: "Learn to build the appearance of websites and user interfaces.",
          backend: "Learn about servers, APIs, databases, and application logic.",
          python: "Learn the Python language and use it to build applications.",
          cpp: "Learn programming fundamentals and solve problems using C++.",
          csharp: "Learn programming with C#.",
          available: "Available",
          soon: "Coming soon",
        },
        steps: {
          label: "User guide",
          title: "How do you start learning?",
          description: "Follow these five steps to use the platform effectively.",
          choose: {
            title: "Choose a learning direction",
            description: "Choose a programming direction. Each direction focuses on specific technologies.",
          },
          lessons: {
            title: "Study the lessons",
            description: "Study topics in order. Start with the basics and gradually move on to more complex topics.",
          },
          tests: {
            title: "Test your knowledge",
            description: "Take tests, answer questions, and strengthen your understanding.",
          },
          tasks: {
            title: "Complete tasks",
            description: "Apply theoretical knowledge in practice and develop your programming skills.",
          },
          xp: {
            title: "Earn XP and make progress",
            description: "Earn XP through learning activities, increase your level, and track your results.",
          },
        },
        features: {
          label: "Features",
          title: "What does the platform offer?",
          lessons: {
            title: "Learning lessons",
            description: "Learning materials to help you master technologies.",
          },
          tests: {
            title: "Tests",
            description: "Check your knowledge and measure your understanding.",
          },
          tasks: {
            title: "Practical tasks",
            description: "Strengthen your knowledge by completing exercises.",
          },
          xp: {
            title: "XP and levels",
            description: "Track your progress and advance your learning level.",
          },
          ai: {
            description: "An artificial intelligence assistant for questions and learning support.",
          },
          profile: {
            title: "Personal profile",
            description: "View your personal information and learning results.",
          },
        },
        xp: {
          title: "Track your progress!",
          description: "XP means experience points. Complete learning activities, show your progress, and reach new levels.",
          level: "Level {{number}}",
        },
        ai: {
          label: "Artificial intelligence assistant",
          title: "Meet Ё-Aql!",
          description: "Ё-Aql is the platform's AI assistant. Have a question while learning? Don't understand a topic? Ask Ё-Aql for explanations and guidance.",
          button: "Go to Ё-Aql",
          assistant: "Learning assistant",
          greeting: "Hello! I'm Ё-Aql. I'll help you learn programming. Write your question!",
          placeholder: "Write your question...",
        },
        faq: {
          label: "Frequently asked questions",
          title: "Answers to your questions",
          platform: {
            question: "What is Ё-Барномасоз?",
            answer: "Ё-Барномасоз is a programming education platform that helps users learn different technologies through lessons, tests, and practical tasks.",
          },
          experience: {
            question: "Do I need programming experience to use the platform?",
            answer: "No. You can start learning from the basics. The important thing is to study lessons in order and complete the tasks.",
          },
          xp: {
            question: "What is XP?",
            answer: "XP means experience points. Users earn XP through learning activities and can increase their level.",
          },
          ai: {
            question: "What is Ё-Aql used for?",
            answer: "Ё-Aql is an artificial intelligence assistant. You can use it to understand topics, get explanations, and receive learning guidance.",
          },
          phone: {
            question: "Can I use the platform on my phone?",
            answer: "Yes. The platform pages are adapted for phone, tablet, and computer screens.",
          },
        },
        final: {
          title: "Ready to get started?",
          description: "Take the first step. Choose a learning direction and begin your journey into the world of programming!",
          button: "Start learning",
        },
      },

      mistakes: {
        loading: "Loading...",
        title: "My mistakes",
        testButton: "Mistake test",
        empty: "No mistakes have been saved yet.",
        yourAnswer: "Your answer:",
        correctAnswer: "Correct answer:",
      },
    },
  },
};

const savedLanguage = localStorage.getItem("language") || "tj";

i18n.use(initReactI18next).init({
  resources,
  lng: ["tj", "ru", "en"].includes(savedLanguage)
    ? savedLanguage
    : "tj",
  fallbackLng: "tj",
  supportedLngs: ["tj", "ru", "en"],
  load: "languageOnly",
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

i18n.on("languageChanged", (language) => {
  localStorage.setItem("language", language);
});

export default i18n;