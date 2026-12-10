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
        figma: "Figma",
        channels: "Каналҳо",
        history: "Таърих",
        possibilities: "Имкониятҳо",
        architecture: "Меъморӣ",
        future: "Оянда",
        about: "Дар бораи мо",
        myProfile: "Профили ман",
        login: "Ворид шудан",
        menu: "Меню",
      },

      common: {
        loading: "Бор шуда истодааст...",
        error: "Хато рух дод",
        success: "Амалиёт бомуваффақият иҷро шуд",
        back: "Бозгашт",
        next: "Баъдӣ",
        previous: "Қаблӣ",
        save: "Сабт кардан",
        cancel: "Бекор кардан",
        close: "Пӯшидан",
        search: "Ҷустуҷӯ",
        more: "Бештар",
        viewAll: "Ҳамаро дидан",
        start: "Оғоз кардан",
        continue: "Идома додан",
        send: "Фиристодан",
        name: "Ном",
        email: "Почтаи электронӣ",
        password: "Рамз",
      },

      home: {
        title: "Ба ҷаҳони барномасозӣ хуш омадед",
        description: "Барномасозиро бо Ё-Барномасоз омӯзед",
        startLearning: "Оғози омӯзиш",
        learnMore: "Маълумоти бештар",
      },

      mainBanner: {
        title: "Барномасозиро аз сифр омӯзед",
        description: "Бо Ё-Барномасоз малакаҳои барномасозии худро инкишоф диҳед.",
        button: "Оғози омӯзиш",
      },

      reklamma: {
        title: "Донишро ба малака табдил диҳед",
        description: "Ҳар рӯз як қадам ба сӯи муваффақият.",
        button: "Оғоз кардан",
      },

      telegramBanner: {
        title: "Ба канали мо ҳамроҳ шавед",
        description: "Аз навгониҳо ва хабарҳои лоиҳа бохабар бошед.",
        button: "Ба Telegram гузаштан",
      },

      topUsers: {
        title: "Истифодабарандагони беҳтарин",
        description: "Омӯзандагони фаъолтарини платформа",
        xp: "XP",
        level: "Сатҳ",
        empty: "Ҳоло маълумот мавҷуд нест.",
      },

      tests: {
        title: "Тестҳо",
        description: "Дониши худро санҷед",
        start: "Оғози тест",
        finish: "Анҷоми тест",
        question: "Савол",
        correct: "Ҷавоби дуруст",
        incorrect: "Ҷавоби нодуруст",
        result: "Натиҷаи тест",
        score: "Хол",
        time: "Вақт",
        next: "Саволи навбатӣ",
        previous: "Саволи гузашта",
        submit: "Супоридани тест",
        empty: "Тестҳо мавҷуд нестанд.",
      },

      historyHeader: {
        history: "Таърих",
        programmers: "Барномасозон",
        tajikistan: "Тоҷикистон",
        facts: "Далелҳо",
        architecture: "Меъморӣ",
        title: "Таърих",
        description: "Бо таърих ва дастовардҳои ҷаҳони мо шинос шавед.",
        people: "Шахсиятҳо",
      },

      levelTest: {
        title: "Санҷиши сатҳи дониш",
        description: "Сатҳи дониши барномасозии худро муайян кунед.",
        start: "Оғози санҷиш",
        finish: "Анҷоми санҷиш",
        result: "Натиҷаи шумо",
        beginner: "Beginner",
        junior: "Junior",
        middle: "Middle",
        senior: "Senior",
      },

      testComponent: {
        question: "Савол",
        next: "Саволи навбатӣ",
        previous: "Саволи гузашта",
        finish: "Анҷом додан",
        result: "Натиҷа",
        correct: "Дуруст",
        incorrect: "Нодуруст",
        unanswered: "Ҷавоб дода нашудааст",
        explanation: "Шарҳ",
        tryAgain: "Аз нав гузаштан",
      },

      testHistory: {
        title: "Таърихи тестҳо",
        empty: "Таърихи тестҳо холӣ аст.",
        date: "Сана",
        technology: "Технология",
        result: "Натиҷа",
        correct: "Ҷавобҳои дуруст",
        total: "Ҳамагӣ саволҳо",
        view: "Дидани натиҷа",
      },

      chatbot: {
        title: "Ё-Aql",
        subtitle: "Ёрдамчии зеҳни сунъии шумо",
        purpose: "Ёрдамчии зеҳнӣ барои омӯзиш ва ҳалли саволҳои шумо.",
        welcomeTitle: "Ба Ё-Aql хуш омадед!",
        welcomeDescription: "Ман омодаам ба шумо дар омӯзиши барномасозӣ ва технологияҳои муосир кӯмак расонам.",
        initialMessage: "Салом! Ман Ё-Aql ҳастам. Саволи худро нависед, ман бо камоли майл кӯмак мекунам.",
        greeting: "Салом! Ман Ё-Aql ҳастам. Чӣ гуна метавонам ба шумо кӯмак кунам?",
        placeholder: "Паёми худро нависед...",
        send: "Фиристодан",
        loading: "Ё-Aql ҷавоб омода мекунад...",
        error: "Ҳангоми гирифтани ҷавоб хато рух дод.",
        newChat: "Сӯҳбати нав",
        clear: "Тоза кардани сӯҳбат",
        thinking: "Фикр карда истодаам...",
      },

      figmaDesigns: {
        title: "Макетҳои Figma",
        description: "Тарҳҳо ва макетҳои интерфейси лоиҳа",
        view: "Дидани макет",
        open: "Кушодан",
        design: "Тарҳ",
        empty: "Макетҳо ҳоло дастрас нестанд.",
      },

      footer: {
        description: "Ё-Барномасоз — платформаи рақамии омӯзиши барномасозӣ ва технологияҳои муосир.",
        navigation: "Пайвандҳо",
        home: "Асосӣ",
        lessons: "Дарсҳо",
        tests: "Тестҳо",
        tasks: "Масъалаҳо",
        about: "Дар бораи мо",
        contacts: "Тамос",
        social: "Шабакаҳои иҷтимоӣ",
        rights: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
        author: "Муаллиф: Ҳакимов Муҳаммад",
      },

      aboutPlatform: {
        title: "Дар бораи платформа",
        description: "Ё-Барномасоз платформаи рақамии омӯзиши барномасозӣ, технологияҳои муосири IT ва малакаҳои рақамӣ мебошад.",
        mission: "Ҳадафи мо",
        missionDescription: "Фароҳам овардани муҳити қулай барои омӯзиши барномасозӣ.",
        technologies: "Самтҳои омӯзиш",
        features: "Имкониятҳои платформа",
        lessons: "Дарсҳои назариявӣ",
        tests: "Санҷиши дониш",
        tasks: "Масъалаҳои амалӣ",
        progress: "Назорати пешрафт",

        hero: {
          badge: "Платформаи омӯзишӣ",
          subtitle: "Омӯзиши барномасозӣ барои ҳама",
          description: "Ё-Барномасоз платформаи рақамӣ барои омӯзиши барномасозӣ, технологияҳои муосири IT ва малакаҳои рақамӣ мебошад.",
          directions: "Самтҳои омӯзиш",
          accessTypes: "Дастрасӣ ба маводи омӯзишӣ",
          learningPractice: "Омӯзиш ва амалия",
        },

        purpose: {
          title: "Ҳадафи платформа",
          paragraph1: "Ҳадафи Ё-Барномасоз фароҳам овардани муҳити ягона ва қулай барои омӯзиши барномасозӣ мебошад.",
          paragraph2: "Истифодабарандагон метавонанд назария омӯзанд, тест супоранд ва масъалаҳои амалиро иҷро кунанд.",
          paragraph3: "Мо мехоҳем омӯзиши технологияҳои муосирро барои ҳар як хоҳишманд дастрас гардонем.",
        },

        benefits: {
          simple: "Омӯзиши осон ва фаҳмо",
          check: "Санҷиши дониши гирифташуда",
          practice: "Иҷрои масъалаҳои амалӣ",
          progress: "Назорат ва рушди пешрафт",
        },

        creator: {
          title: "Муаллифи лоиҳа",
          description: "Лоиҳаи Ё-Барномасоз аз ҷониби Ҳакимов Муҳаммад таҳия шудааст.",
          ideaLabel: "Ғояи асосӣ",
          idea: "Таъсис додани платформаи муосири омӯзишӣ, ки ба ҷавонон барои аз худ кардани барномасозӣ ва технологияҳои рақамӣ кӯмак мекунад.",
        },
      },

      channels: {
        title: "Каналҳои мо",
        description: "Ба каналҳои мо ҳамроҳ шавед ва аз навгониҳо бохабар бошед.",
        telegram: "Канали Telegram",
        youtube: "Канали YouTube",
        join: "Ҳамроҳ шудан",
        subscribe: "Обуна шудан",

        filters: {
          technology: "Технология",
        },
      },

      futurePlans: {
        aiFeatures: {
          lessons: {
            title: "Дарсҳои зеҳнӣ",
            description: "Дарсҳои мувофиқ ба сатҳи дониш ва пешрафти истифодабаранда.",
          },
          mistakes: {
            title: "Таҳлили хатогиҳо",
            description: "Муайян ва таҳлили хатогиҳо барои беҳтар кардани дониш.",
          },
          extraLesson: {
            title: "Дарсҳои иловагӣ",
            description: "Пешниҳоди маводи иловагӣ вобаста ба натиҷаҳои омӯзиш.",
          },
          homework: {
            title: "Ёрӣ дар вазифаҳо",
            description: "Кӯмак барои фаҳмидани масъалаҳо ва вазифаҳои амалӣ.",
          },
          examples: {
            title: "Намунаҳои код",
            description: "Намунаҳои фаҳмо барои омӯзиши мавзӯъҳои гуногун.",
          },
          personal: {
            title: "Ёрдамчии шахсӣ",
            description: "Ёрдамчии зеҳнӣ барои дастгирии раванди омӯзиш.",
          },
        },

        platform: {
          current: "Имкониятҳои ҳозира",
          future: "Нақшаҳои оянда",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Самтҳои дигар",
          other: "Backend ва C++",
        },

        hero: {
          badge: "Нақшаҳои рушди лоиҳа",
          title: "Ояндаи Ё-Барномасоз",
          description: "Мо платформаеро месозем, ки омӯзиши барномасозиро осонтар, самараноктар ва дастрас мекунад.",
        },

        firstPlan: {
          label: "Марҳилаи аввал",
          title: "Рушди низоми омӯзиш",
          description: "Такмил додани дарсҳо, тестҳо, масъалаҳо ва низоми пайгирии пешрафти истифодабарандагон.",
        },

        mistakeSystem: {
          title: "Низоми таҳлили хатогиҳо",
          description: "Низоме, ки ҷавобҳои нодурустро таҳлил карда, барои бартараф кардани камбудиҳои дониш кӯмак мекунад.",
          steps: {
            test: "Иҷрои тест",
            analysis: "Таҳлили ҷавобҳо",
            fiveMistakes: "Муайян кардани панҷ хатогии асосӣ",
            newLesson: {
              title: "Дарси нав",
              description: "Пешниҳоди дарси мувофиқ барои ислоҳи хатогиҳо.",
            },
          },
        },

        secondPlan: {
          label: "Марҳилаи дуюм",
          title: "Тавсеаи платформа",
          description: "Илова кардани имкониятҳои нав, самтҳои омӯзиш ва версияҳои гуногуни платформа.",
        },

        goal: {
          title: "Ҳадафи мо",
          description: "Табдил додани Ё-Барномасоз ба муҳити ягонаи омӯзиши технологияҳои муосир.",
        },
      },

      guide: {
        hero: {
          badge: "Роҳнамои омӯзиш",
          title: "Омӯзишро бо Ё-Барномасоз оғоз кунед",
          description: "Ҳамаи имкониятҳои платформаро истифода бурда, қадам ба қадам барномасозиро омӯзед.",
          button: "Оғози омӯзиш",
        },
        about: {
          title: "Дар бораи платформа",
          description: "Ё-Барномасоз муҳити ягона барои омӯзиши назария, санҷиши дониш ва иҷрои масъалаҳои амалӣ мебошад.",
        },
        tracks: {
          title: "Самтҳои омӯзиш",
          description: "Самти мувофиқи худро интихоб кунед.",
          items: {
            frontend: {
              title: "Frontend",
              description: "Омӯзиши сохтани интерфейси веб.",
            },
            python: {
              title: "Python",
              description: "Омӯзиши забони барномасозии Python.",
            },
            backend: {
              title: "Backend",
              description: "Омӯзиши қисми серверии барномаҳо.",
            },
            csharp: {
              title: "C#",
              description: "Омӯзиши барномасозӣ бо C#.",
            },
            cpp: {
              title: "C++",
              description: "Омӯзиши асосҳои барномасозӣ бо C++.",
            },
          },
        },
        steps: {
          title: "Чӣ гуна омӯзишро оғоз кунем?",
          description: "Раванди омӯзиш аз чанд қадами одӣ иборат аст.",
          items: {
            choose: {
              title: "Интихоби самт",
              description: "Технологияи дилхоҳи худро интихоб кунед.",
            },
            learn: {
              title: "Омӯзиши дарсҳо",
              description: "Мавзӯъҳоро пайдарпай омӯзед.",
            },
            practice: {
              title: "Машқ ва санҷиш",
              description: "Дониши худро бо тестҳо ва масъалаҳо санҷед.",
            },
            progress: {
              title: "Пешрафт",
              description: "XP ҷамъ кунед ва сатҳи худро баланд бардоред.",
            },
          },
        },
        features: {
          title: "Хизматрасониҳои платформа",
          description: "Воситаҳои асосӣ барои омӯзиши самаранок.",
          items: {
            lessons: {
              title: "Дарсҳо",
              description: "Маводи назариявӣ барои омӯзиши мавзӯъҳо.",
            },
            tests: {
              title: "Тестҳо",
              description: "Санҷиши дониши гирифташуда.",
            },
            tasks: {
              title: "Масъалаҳо",
              description: "Машқҳои амалӣ барои мустаҳкам кардани дониш.",
            },
            progress: {
              title: "Пешрафт",
              description: "Назорати XP ва сатҳи омӯзиш.",
            },
          },
        },
        levels: {
          title: "Сатҳҳои омӯзиш",
          description: "Бо ҷамъ кардани XP сатҳи худро баланд бардоред.",
          beginner: "Оғозкунанда",
          junior: "Барномасози навкор",
          middle: "Барномасози миёна",
          senior: "Барномасози пешрафта",
        },
        ai: {
          title: "Ёрдамчии зеҳни сунъӣ",
          description: "Барои гирифтани кӯмак ва фаҳмидани мавзӯъҳо аз Ё-Aql истифода баред.",
        },
        faq: {
          title: "Саволҳои маъмул",
          items: {
            first: {
              question: "Ё-Барномасоз чист?",
              answer: "Платформаи рақамӣ барои омӯзиши барномасозӣ ва технологияҳои муосир.",
            },
            second: {
              question: "Омӯзишро аз куҷо оғоз кунам?",
              answer: "Аввал самти омӯзишро интихоб карда, баъд дарсҳоро оғоз намоед.",
            },
            third: {
              question: "Оё дониши пешакӣ зарур аст?",
              answer: "Не, шумо метавонед омӯзишро аз сатҳи ибтидоӣ оғоз кунед.",
            },
          },
        },
        cta: {
          title: "Омӯзишро имрӯз оғоз кунед",
          description: "Қадамҳои аввалини худро ба сӯи ҷаҳони барномасозӣ гузоред.",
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
        date: "Сана:",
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
        figma: "Figma",
        channels: "Каналы",
        history: "История",
        possibilities: "Возможности",
        architecture: "Архитектура",
        future: "Будущее",
        about: "О нас",
        myProfile: "Мой профиль",
        login: "Войти",
        menu: "Меню",
      },

      common: {
        loading: "Загрузка...",
        error: "Произошла ошибка",
        success: "Операция успешно выполнена",
        back: "Назад",
        next: "Далее",
        previous: "Предыдущий",
        save: "Сохранить",
        cancel: "Отмена",
        close: "Закрыть",
        search: "Поиск",
        more: "Подробнее",
        viewAll: "Посмотреть всё",
        start: "Начать",
        continue: "Продолжить",
        send: "Отправить",
        name: "Имя",
        email: "Электронная почта",
        password: "Пароль",
      },

      home: {
        title: "Добро пожаловать в мир программирования",
        description: "Изучайте программирование вместе с Ё-Барномасоз",
        startLearning: "Начать обучение",
        learnMore: "Подробнее",
      },

      mainBanner: {
        title: "Изучайте программирование с нуля",
        description: "Развивайте свои навыки программирования вместе с Ё-Барномасоз.",
        button: "Начать обучение",
      },

      reklamma: {
        title: "Превратите знания в навыки",
        description: "Каждый день — один шаг к успеху.",
        button: "Начать",
      },

      telegramBanner: {
        title: "Присоединяйтесь к нашему каналу",
        description: "Следите за новостями и обновлениями проекта.",
        button: "Перейти в Telegram",
      },

      topUsers: {
        title: "Лучшие пользователи",
        description: "Самые активные ученики платформы",
        xp: "XP",
        level: "Уровень",
        empty: "Пока нет данных.",
      },

      tests: {
        title: "Тесты",
        description: "Проверьте свои знания",
        start: "Начать тест",
        finish: "Завершить тест",
        question: "Вопрос",
        correct: "Правильный ответ",
        incorrect: "Неправильный ответ",
        result: "Результат теста",
        score: "Баллы",
        time: "Время",
        next: "Следующий вопрос",
        previous: "Предыдущий вопрос",
        submit: "Отправить тест",
        empty: "Тесты отсутствуют.",
      },

      historyHeader: {
        history: "История",
        programmers: "Программисты",
        tajikistan: "Таджикистан",
        facts: "Факты",
        architecture: "Архитектура",
        title: "История",
        description: "Познакомьтесь с историей и достижениями нашего мира.",
        people: "Личности",
      },

      levelTest: {
        title: "Проверка уровня знаний",
        description: "Определите свой уровень знаний программирования.",
        start: "Начать проверку",
        finish: "Завершить проверку",
        result: "Ваш результат",
        beginner: "Beginner",
        junior: "Junior",
        middle: "Middle",
        senior: "Senior",
      },

      testComponent: {
        question: "Вопрос",
        next: "Следующий вопрос",
        previous: "Предыдущий вопрос",
        finish: "Завершить",
        result: "Результат",
        correct: "Правильно",
        incorrect: "Неправильно",
        unanswered: "Без ответа",
        explanation: "Объяснение",
        tryAgain: "Попробовать снова",
      },

      testHistory: {
        title: "История тестов",
        empty: "История тестов пуста.",
        date: "Дата",
        technology: "Технология",
        result: "Результат",
        correct: "Правильные ответы",
        total: "Всего вопросов",
        view: "Посмотреть результат",
      },

      chatbot: {
        title: "Ё-Aql",
        subtitle: "Ваш помощник на основе искусственного интеллекта",
        purpose: "Интеллектуальный помощник для обучения и ответов на ваши вопросы.",
        welcomeTitle: "Добро пожаловать в Ё-Aql!",
        welcomeDescription: "Я готов помочь вам в изучении программирования и современных технологий.",
        initialMessage: "Здравствуйте! Я Ё-Aql. Напишите свой вопрос, и я с удовольствием помогу.",
        greeting: "Здравствуйте! Я Ё-Aql. Чем могу вам помочь?",
        placeholder: "Введите сообщение...",
        send: "Отправить",
        loading: "Ё-Aql готовит ответ...",
        error: "Произошла ошибка при получении ответа.",
        newChat: "Новый чат",
        clear: "Очистить чат",
        thinking: "Думаю...",
      },

      figmaDesigns: {
        title: "Макеты Figma",
        description: "Дизайны и макеты интерфейса проекта",
        view: "Посмотреть макет",
        open: "Открыть",
        design: "Дизайн",
        empty: "Макеты пока недоступны.",
      },

      footer: {
        description: "Ё-Барномасоз — цифровая платформа для изучения программирования и современных технологий.",
        navigation: "Навигация",
        home: "Главная",
        lessons: "Уроки",
        tests: "Тесты",
        tasks: "Задачи",
        about: "О нас",
        contacts: "Контакты",
        social: "Социальные сети",
        rights: "Все права защищены.",
        author: "Автор: Ҳакимов Муҳаммад",
      },

      aboutPlatform: {
        title: "О платформе",
        description: "Ё-Барномасоз — цифровая платформа для изучения программирования, современных IT-технологий и цифровых навыков.",
        mission: "Наша цель",
        missionDescription: "Создать удобную среду для изучения программирования.",
        technologies: "Направления обучения",
        features: "Возможности платформы",
        lessons: "Теоретические уроки",
        tests: "Проверка знаний",
        tasks: "Практические задачи",
        progress: "Отслеживание прогресса",

        hero: {
          badge: "Образовательная платформа",
          subtitle: "Изучение программирования для каждого",
          description: "Ё-Барномасоз — цифровая платформа для изучения программирования, современных IT-технологий и цифровых навыков.",
          directions: "Направления обучения",
          accessTypes: "Доступ к учебным материалам",
          learningPractice: "Обучение и практика",
        },

        purpose: {
          title: "Цель платформы",
          paragraph1: "Цель Ё-Барномасоз — создать единую и удобную среду для изучения программирования.",
          paragraph2: "Пользователи могут изучать теорию, проходить тесты и выполнять практические задания.",
          paragraph3: "Мы стремимся сделать изучение современных технологий доступным для каждого желающего.",
        },

        benefits: {
          simple: "Простое и понятное обучение",
          check: "Проверка полученных знаний",
          practice: "Выполнение практических задач",
          progress: "Отслеживание и развитие прогресса",
        },

        creator: {
          title: "Автор проекта",
          description: "Проект Ё-Барномасоз разработан Ҳакимовым Муҳаммадом.",
          ideaLabel: "Основная идея",
          idea: "Создание современной образовательной платформы, которая поможет молодёжи освоить программирование и цифровые технологии.",
        },
      },

      channels: {
        title: "Наши каналы",
        description: "Присоединяйтесь к нашим каналам и следите за новостями.",
        telegram: "Канал Telegram",
        youtube: "Канал YouTube",
        join: "Присоединиться",
        subscribe: "Подписаться",

        filters: {
          technology: "Технология",
        },
      },

      futurePlans: {
        aiFeatures: {
          lessons: {
            title: "Умные уроки",
            description: "Уроки, адаптированные под уровень знаний и прогресс пользователя.",
          },
          mistakes: {
            title: "Анализ ошибок",
            description: "Выявление и анализ ошибок для улучшения знаний.",
          },
          extraLesson: {
            title: "Дополнительные уроки",
            description: "Предложение дополнительных материалов на основе результатов обучения.",
          },
          homework: {
            title: "Помощь с заданиями",
            description: "Помощь в понимании задач и практических заданий.",
          },
          examples: {
            title: "Примеры кода",
            description: "Понятные примеры для изучения различных тем.",
          },
          personal: {
            title: "Персональный помощник",
            description: "Интеллектуальный помощник для поддержки процесса обучения.",
          },
        },

        platform: {
          current: "Текущие возможности",
          future: "Планы на будущее",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Другие направления",
          other: "Backend и C++",
        },

        hero: {
          badge: "Планы развития проекта",
          title: "Будущее Ё-Барномасоз",
          description: "Мы создаём платформу, которая делает изучение программирования проще, эффективнее и доступнее.",
        },

        firstPlan: {
          label: "Первый этап",
          title: "Развитие системы обучения",
          description: "Улучшение уроков, тестов, задач и системы отслеживания прогресса пользователей.",
        },

        mistakeSystem: {
          title: "Система анализа ошибок",
          description: "Система, которая анализирует неправильные ответы и помогает устранить пробелы в знаниях.",
          steps: {
            test: "Прохождение теста",
            analysis: "Анализ ответов",
            fiveMistakes: "Определение пяти основных ошибок",
            newLesson: {
              title: "Новый урок",
              description: "Предложение подходящего урока для исправления ошибок.",
            },
          },
        },

        secondPlan: {
          label: "Второй этап",
          title: "Расширение платформы",
          description: "Добавление новых возможностей, направлений обучения и версий платформы.",
        },

        goal: {
          title: "Наша цель",
          description: "Превратить Ё-Барномасоз в единую среду для изучения современных технологий.",
        },
      },

      guide: {
        hero: {
          badge: "Руководство по обучению",
          title: "Начните обучение с Ё-Барномасоз",
          description: "Используйте все возможности платформы и шаг за шагом изучайте программирование.",
          button: "Начать обучение",
        },
        about: {
          title: "О платформе",
          description: "Ё-Барномасоз — единая среда для изучения теории, проверки знаний и выполнения практических задач.",
        },
        tracks: {
          title: "Направления обучения",
          description: "Выберите подходящее направление.",
          items: {
            frontend: {
              title: "Frontend",
              description: "Изучение создания веб-интерфейсов.",
            },
            python: {
              title: "Python",
              description: "Изучение языка программирования Python.",
            },
            backend: {
              title: "Backend",
              description: "Изучение серверной части приложений.",
            },
            csharp: {
              title: "C#",
              description: "Изучение программирования на C#.",
            },
            cpp: {
              title: "C++",
              description: "Изучение основ программирования на C++.",
            },
          },
        },
        steps: {
          title: "Как начать обучение?",
          description: "Процесс обучения состоит из нескольких простых шагов.",
          items: {
            choose: {
              title: "Выбор направления",
              description: "Выберите интересующую вас технологию.",
            },
            learn: {
              title: "Изучение уроков",
              description: "Последовательно изучайте темы.",
            },
            practice: {
              title: "Практика и тестирование",
              description: "Проверяйте свои знания с помощью тестов и задач.",
            },
            progress: {
              title: "Прогресс",
              description: "Накапливайте XP и повышайте свой уровень.",
            },
          },
        },
        features: {
          title: "Услуги платформы",
          description: "Основные инструменты для эффективного обучения.",
          items: {
            lessons: {
              title: "Уроки",
              description: "Теоретические материалы для изучения тем.",
            },
            tests: {
              title: "Тесты",
              description: "Проверка полученных знаний.",
            },
            tasks: {
              title: "Задачи",
              description: "Практические упражнения для закрепления знаний.",
            },
            progress: {
              title: "Прогресс",
              description: "Отслеживание XP и уровня обучения.",
            },
          },
        },
        levels: {
          title: "Уровни обучения",
          description: "Повышайте свой уровень, накапливая XP.",
          beginner: "Начинающий",
          junior: "Младший разработчик",
          middle: "Разработчик среднего уровня",
          senior: "Продвинутый разработчик",
        },
        ai: {
          title: "Помощник на основе ИИ",
          description: "Используйте Ё-Aql для получения помощи и объяснения тем.",
        },
        faq: {
          title: "Часто задаваемые вопросы",
          items: {
            first: {
              question: "Что такое Ё-Барномасоз?",
              answer: "Цифровая платформа для изучения программирования и современных технологий.",
            },
            second: {
              question: "С чего начать обучение?",
              answer: "Сначала выберите направление обучения, затем приступайте к урокам.",
            },
            third: {
              question: "Нужны ли предварительные знания?",
              answer: "Нет, вы можете начать обучение с начального уровня.",
            },
          },
        },
        cta: {
          title: "Начните обучение сегодня",
          description: "Сделайте первые шаги в мире программирования.",
          button: "Начать обучение",
        },
      },

      mistakes: {
        loading: "Загрузка...",
        title: "Мои ошибки",
        testButton: "Тест по ошибкам",
        empty: "Ошибки пока не сохранены.",
        yourAnswer: "Ваш ответ:",
        correctAnswer: "Правильный ответ:",
        date: "Дата:",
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
        figma: "Figma",
        channels: "Channels",
        history: "History",
        possibilities: "Possibilities",
        architecture: "Architecture",
        future: "Future",
        about: "About",
        myProfile: "My Profile",
        login: "Sign in",
        menu: "Menu",
      },

      common: {
        loading: "Loading...",
        error: "An error occurred",
        success: "Operation completed successfully",
        back: "Back",
        next: "Next",
        previous: "Previous",
        save: "Save",
        cancel: "Cancel",
        close: "Close",
        search: "Search",
        more: "More",
        viewAll: "View all",
        start: "Start",
        continue: "Continue",
        send: "Send",
        name: "Name",
        email: "Email",
        password: "Password",
      },

      home: {
        title: "Welcome to the world of programming",
        description: "Learn programming with Ё-Барномасоз",
        startLearning: "Start learning",
        learnMore: "Learn more",
      },

      mainBanner: {
        title: "Learn programming from scratch",
        description: "Develop your programming skills with Ё-Барномасоз.",
        button: "Start learning",
      },

      reklamma: {
        title: "Turn knowledge into skills",
        description: "Every day is one step towards success.",
        button: "Get started",
      },

      telegramBanner: {
        title: "Join our channel",
        description: "Stay updated with project news and announcements.",
        button: "Go to Telegram",
      },

      topUsers: {
        title: "Top Users",
        description: "The most active learners on the platform",
        xp: "XP",
        level: "Level",
        empty: "No data available yet.",
      },

      tests: {
        title: "Tests",
        description: "Check your knowledge",
        start: "Start test",
        finish: "Finish test",
        question: "Question",
        correct: "Correct answer",
        incorrect: "Incorrect answer",
        result: "Test result",
        score: "Score",
        time: "Time",
        next: "Next question",
        previous: "Previous question",
        submit: "Submit test",
        empty: "No tests available.",
      },

      historyHeader: {
        history: "History",
        programmers: "Programmers",
        tajikistan: "Tajikistan",
        facts: "Facts",
        architecture: "Architecture",
        title: "History",
        description: "Explore the history and achievements of our world.",
        people: "People",
      },

      levelTest: {
        title: "Knowledge Level Assessment",
        description: "Determine your programming knowledge level.",
        start: "Start assessment",
        finish: "Finish assessment",
        result: "Your result",
        beginner: "Beginner",
        junior: "Junior",
        middle: "Middle",
        senior: "Senior",
      },

      testComponent: {
        question: "Question",
        next: "Next question",
        previous: "Previous question",
        finish: "Finish",
        result: "Result",
        correct: "Correct",
        incorrect: "Incorrect",
        unanswered: "Unanswered",
        explanation: "Explanation",
        tryAgain: "Try again",
      },

      testHistory: {
        title: "Test History",
        empty: "Test history is empty.",
        date: "Date",
        technology: "Technology",
        result: "Result",
        correct: "Correct answers",
        total: "Total questions",
        view: "View result",
      },

      chatbot: {
        title: "Ё-Aql",
        subtitle: "Your AI assistant",
        purpose: "An intelligent assistant for learning and answering your questions.",
        welcomeTitle: "Welcome to Ё-Aql!",
        welcomeDescription: "I am ready to help you learn programming and modern technologies.",
        initialMessage: "Hello! I am Ё-Aql. Send me your question, and I will be happy to help.",
        greeting: "Hello! I am Ё-Aql. How can I help you?",
        placeholder: "Type your message...",
        send: "Send",
        loading: "Ё-Aql is preparing an answer...",
        error: "An error occurred while receiving the response.",
        newChat: "New chat",
        clear: "Clear chat",
        thinking: "Thinking...",
      },

      figmaDesigns: {
        title: "Figma Designs",
        description: "Project interface designs and mockups",
        view: "View design",
        open: "Open",
        design: "Design",
        empty: "No designs are available yet.",
      },

      footer: {
        description: "Ё-Барномасоз is a digital platform for learning programming and modern technologies.",
        navigation: "Navigation",
        home: "Home",
        lessons: "Lessons",
        tests: "Tests",
        tasks: "Tasks",
        about: "About",
        contacts: "Contact",
        social: "Social media",
        rights: "All rights reserved.",
        author: "Author: Ҳакимов Муҳаммад",
      },

      aboutPlatform: {
        title: "About the Platform",
        description: "Ё-Барномасоз is a digital platform for learning programming, modern IT technologies, and digital skills.",
        mission: "Our Mission",
        missionDescription: "To provide a convenient environment for learning programming.",
        technologies: "Learning Tracks",
        features: "Platform Features",
        lessons: "Theoretical lessons",
        tests: "Knowledge assessment",
        tasks: "Practical tasks",
        progress: "Progress tracking",

        hero: {
          badge: "Educational Platform",
          subtitle: "Learn programming for everyone",
          description: "Ё-Барномасоз is a digital platform for learning programming, modern IT technologies, and digital skills.",
          directions: "Learning Tracks",
          accessTypes: "Access to Learning Materials",
          learningPractice: "Learning and Practice",
        },

        purpose: {
          title: "Platform Purpose",
          paragraph1: "The purpose of Ё-Барномасоз is to provide a unified and convenient environment for learning programming.",
          paragraph2: "Users can study theory, take tests, and complete practical tasks.",
          paragraph3: "We aim to make learning modern technologies accessible to everyone.",
        },

        benefits: {
          simple: "Simple and easy-to-understand learning",
          check: "Knowledge assessment",
          practice: "Practical exercises",
          progress: "Progress tracking and development",
        },

        creator: {
          title: "Project Author",
          description: "The Ё-Барномасоз project was developed by Ҳакимов Муҳаммад.",
          ideaLabel: "Main Idea",
          idea: "To create a modern educational platform that helps young people learn programming and digital technologies.",
        },
      },

      channels: {
        title: "Our Channels",
        description: "Join our channels and stay updated with the latest news.",
        telegram: "Telegram Channel",
        youtube: "YouTube Channel",
        join: "Join",
        subscribe: "Subscribe",

        filters: {
          technology: "Technology",
        },
      },

      futurePlans: {
        aiFeatures: {
          lessons: {
            title: "Smart Lessons",
            description: "Lessons adapted to the user's knowledge level and progress.",
          },
          mistakes: {
            title: "Mistake Analysis",
            description: "Identify and analyze mistakes to improve knowledge.",
          },
          extraLesson: {
            title: "Additional Lessons",
            description: "Recommend extra learning materials based on results.",
          },
          homework: {
            title: "Homework Assistance",
            description: "Help users understand problems and practical assignments.",
          },
          examples: {
            title: "Code Examples",
            description: "Clear examples for learning different topics.",
          },
          personal: {
            title: "Personal Assistant",
            description: "An intelligent assistant that supports the learning process.",
          },
        },

        platform: {
          current: "Current Features",
          future: "Future Plans",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Other Tracks",
          other: "Backend and C++",
        },

        hero: {
          badge: "Project Development Plans",
          title: "The Future of Ё-Барномасоз",
          description: "We are building a platform that makes learning programming easier, more effective, and accessible.",
        },

        firstPlan: {
          label: "First Stage",
          title: "Improving the Learning System",
          description: "Enhancing lessons, tests, tasks, and the user progress tracking system.",
        },

        mistakeSystem: {
          title: "Mistake Analysis System",
          description: "A system that analyzes incorrect answers and helps users improve knowledge gaps.",
          steps: {
            test: "Take a test",
            analysis: "Analyze answers",
            fiveMistakes: "Identify the five main mistakes",
            newLesson: {
              title: "New Lesson",
              description: "Recommend a suitable lesson to correct mistakes.",
            },
          },
        },

        secondPlan: {
          label: "Second Stage",
          title: "Expanding the Platform",
          description: "Adding new features, learning tracks, and platform versions.",
        },

        goal: {
          title: "Our Goal",
          description: "To turn Ё-Барномасоз into a unified environment for learning modern technologies.",
        },
      },

      guide: {
        hero: {
          badge: "Learning Guide",
          title: "Start Learning with Ё-Барномасоз",
          description: "Use all the platform features and learn programming step by step.",
          button: "Start learning",
        },
        about: {
          title: "About the Platform",
          description: "Ё-Барномасоз is a unified environment for learning theory, testing knowledge, and completing practical tasks.",
        },
        tracks: {
          title: "Learning Tracks",
          description: "Choose the track that suits you.",
          items: {
            frontend: {
              title: "Frontend",
              description: "Learn how to build web interfaces.",
            },
            python: {
              title: "Python",
              description: "Learn the Python programming language.",
            },
            backend: {
              title: "Backend",
              description: "Learn server-side application development.",
            },
            csharp: {
              title: "C#",
              description: "Learn programming with C#.",
            },
            cpp: {
              title: "C++",
              description: "Learn the fundamentals of C++ programming.",
            },
          },
        },
        steps: {
          title: "How to Start Learning",
          description: "The learning process consists of a few simple steps.",
          items: {
            choose: {
              title: "Choose a Track",
              description: "Select the technology you want to learn.",
            },
            learn: {
              title: "Study Lessons",
              description: "Learn topics step by step.",
            },
            practice: {
              title: "Practice and Test",
              description: "Check your knowledge with tests and tasks.",
            },
            progress: {
              title: "Progress",
              description: "Earn XP and increase your level.",
            },
          },
        },
        features: {
          title: "Platform Services",
          description: "Essential tools for effective learning.",
          items: {
            lessons: {
              title: "Lessons",
              description: "Theoretical materials for learning different topics.",
            },
            tests: {
              title: "Tests",
              description: "Assess your acquired knowledge.",
            },
            tasks: {
              title: "Tasks",
              description: "Practical exercises to strengthen your knowledge.",
            },
            progress: {
              title: "Progress",
              description: "Track your XP and learning level.",
            },
          },
        },
        levels: {
          title: "Learning Levels",
          description: "Increase your level by earning XP.",
          beginner: "Beginner",
          junior: "Junior Developer",
          middle: "Middle Developer",
          senior: "Senior Developer",
        },
        ai: {
          title: "AI Assistant",
          description: "Use Ё-Aql to get help and understand different topics.",
        },
        faq: {
          title: "Frequently Asked Questions",
          items: {
            first: {
              question: "What is Ё-Барномасоз?",
              answer: "A digital platform for learning programming and modern technologies.",
            },
            second: {
              question: "Where should I start learning?",
              answer: "First choose a learning track, then start studying the lessons.",
            },
            third: {
              question: "Do I need prior knowledge?",
              answer: "No, you can start learning from the beginner level.",
            },
          },
        },
        cta: {
          title: "Start Learning Today",
          description: "Take your first steps into the world of programming.",
          button: "Start learning",
        },
      },

      mistakes: {
        loading: "Loading...",
        title: "My Mistakes",
        testButton: "Test Based on Mistakes",
        empty: "No mistakes have been saved yet.",
        yourAnswer: "Your answer:",
        correctAnswer: "Correct answer:",
        date: "Date:",
      },
    },
  },
};

const savedLanguage =
  typeof window !== "undefined"
    ? localStorage.getItem("language") || "tj"
    : "tj";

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
  if (typeof window !== "undefined") {
    localStorage.setItem("language", language);
  }
});

export default i18n;