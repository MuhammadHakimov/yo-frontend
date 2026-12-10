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
        login: "Воридшавӣ",
        menu: "Меню",
      },

      common: {
        loading: "Бор шуда истодааст...",
        search: "Ҷустуҷӯ",
        all: "Ҳама",
        open: "Кушодан",
        more: "Бештар",
        back: "Бозгашт",
        next: "Баъдӣ",
        previous: "Қаблӣ",
        save: "Сабт кардан",
        cancel: "Бекор кардан",
        close: "Пӯшидан",
        error: "Хато рӯй дод",
        notFound: "Маълумот ёфт нашуд",
        noData: "Маълумот мавҷуд нест",
        points: "хол",
        xp: "XP",
      },

      home: {
        title: "Ба ҷаҳони барномасозӣ ворид шавед",
        description: "Барномасозиро омӯзед, машқ кунед ва малакаҳои худро инкишоф диҳед.",
        start: "Оғози омӯзиш",
      },

      mainBanner: {
        title: "Барномасозиро аз сифр омӯзед",
        description: "Бо Ё-Барномасоз донишҳои худро дар соҳаи технологияҳои муосир инкишоф диҳед.",
        button: "Оғоз кардан",
      },

      reklamma: {
        title: "Дониши худро инкишоф диҳед",
        description: "Ҳар рӯз як қадам ба сӯи муваффақият.",
        button: "Бештар омӯзед",
      },

      telegramBanner: {
        title: "Ба ҷомеаи мо ҳамроҳ шавед",
        description: "Аз хабарҳо, дарсҳо ва навгониҳои платформа бохабар бошед.",
        button: "Ба Telegram гузаштан",
      },

      topUsers: {
        title: "Истифодабарандагони беҳтарин",
        description: "Иштирокчиёне, ки дар омӯзиш натиҷаҳои баланд нишон медиҳанд.",
        level: "Сатҳ",
        xp: "Таҷриба",
        empty: "Ҳоло истифодабарандагон мавҷуд нестанд.",
      },

      tests: {
        title: "Тестҳо",
        description: "Дониши худро санҷед ва натиҷаҳои худро беҳтар намоед.",
        start: "Оғози тест",
        question: "Савол",
        next: "Саволи навбатӣ",
        finish: "Анҷом додан",
        result: "Натиҷаи тест",
        correct: "Ҷавоби дуруст",
        incorrect: "Ҷавоби нодуруст",
        score: "Холи шумо",
        empty: "Тестҳо мавҷуд нестанд.",
      },

      testComponent: {
        question: "Савол",
        next: "Баъдӣ",
        previous: "Қаблӣ",
        finish: "Анҷом додан",
        correct: "Дуруст",
        incorrect: "Нодуруст",
        result: "Натиҷа",
        retry: "Аз нав гузаштан",
        explanation: "Шарҳ",
      },

      testHistory: {
        title: "Таърихи тестҳо",
        description: "Натиҷаҳои тестҳои қаблии шумо.",
        date: "Сана",
        score: "Хол",
        correct: "Ҷавобҳои дуруст",
        empty: "Таърихи тестҳо холӣ аст.",
      },

      historyHeader: {
        history: "Таърих",
        tajikistan: "Тоҷикистон",
        facts: "Далелҳо",
        programmers: "Барномасозон",
        architecture: "Меъморӣ",
      },

      levelTest: {
        title: "Муайян кардани сатҳ",
        description: "Барои муайян кардани сатҳи дониши худ тестро гузаред.",
        start: "Оғози тест",
        beginner: "Навомӯз",
        junior: "Ҷуниор",
        middle: "Мидл",
        senior: "Сениор",
        result: "Сатҳи шумо",
      },

      chatbot: {
        title: "Ё-Aql",
        badge: "Зеҳни сунъӣ",
        subtitle: "Ёрдамчии зеҳни сунъии шумо",
        purpose: "Ё-Aql ёрдамчии зеҳнии платформа мебошад, ки ба шумо дар омӯзиши барномасозӣ кӯмак мекунад.",
        welcomeTitle: "Хуш омадед ба Ё-Aql!",
        welcomeDescription: "Ман омодаам ба саволҳои шумо дар бораи барномасозӣ ва технология ҷавоб диҳам.",
        initialMessage: "Салом! Ман Ё-Aql ҳастам. Дар омӯзиши барномасозӣ чӣ гуна кӯмак карда метавонам?",
        placeholder: "Саволи худро нависед...",
        send: "Фиристодан",
        thinking: "Ё-Aql фикр карда истодааст...",
        error: "Ҳангоми ирсоли паём хато рӯй дод.",
        newChat: "Сӯҳбати нав",
        clear: "Тоза кардан",
      },

      channels: {
        title: "Каналҳои омӯзишӣ",
        description: "Каналҳои муфидро барои омӯзиши технология ва барномасозӣ пайдо кунед.",
        loading: "Каналҳо бор шуда истодаанд...",
        open: "Кушодани канал",
        filters: {
          all: "Ҳама",
          technology: "Технология",
        },
        empty: {
          title: "Каналҳо ёфт нашуданд",
          description: "Барои дидани каналҳои дигар филтрро тағйир диҳед.",
        },
      },

      figmaDesigns: {
        title: "Макетҳои Figma",
        description: "Тарҳҳо ва макетҳои интерфейси лоиҳаҳо.",
        allCategories: "Ҳамаи категорияҳо",
        searchPlaceholder: "Ҷустуҷӯи макет...",
        loading: "Макетҳо бор шуда истодаанд...",
        loadError: "Ҳангоми бор кардани макетҳо хато рӯй дод.",
        notFound: "Макет ёфт нашуд",
        changeSearch: "Ҷустуҷӯ ё категорияро тағйир диҳед.",
        xp: "XP",
        openFigma: "Кушодан дар Figma",
      },

      aboutPlatform: {
        hero: {
          badge: "Платформаи рақамии омӯзишӣ",
          subtitle: "Муҳити ягона барои омӯзиши барномасозӣ ва технологияҳои муосир",
          description: "Ё-Барномасоз платформаи таълимии рақамӣ мебошад, ки барои омӯзиши барномасозӣ, технологияҳои иттилоотӣ ва малакаҳои рақамӣ сохта шудааст.",
          directions: "5 самти омӯзиш",
          accessTypes: "Дастрасӣ аз чанд платформа",
          learningPractice: "Омӯзиш ва амалия",
        },

        purpose: {
          title: "Мақсади платформа",
          paragraph1: "Мақсади асосии Ё-Барномасоз фароҳам овардани муҳити ягона барои омӯзиши барномасозӣ мебошад.",
          paragraph2: "Истифодабарандагон метавонанд дарсҳоро омӯзанд, тестҳоро иҷро кунанд ва масъалаҳои амалӣ ҳал намоянд.",
          paragraph3: "Платформа раванди омӯзишро бо системаи XP, сатҳҳо ва пайгирии пешрафт шавқовар мегардонад.",
        },

        benefits: {
          simple: "Омӯзиши содда ва фаҳмо",
          check: "Санҷиши дониш",
          practice: "Машқҳои амалӣ",
          progress: "Назорати пешрафт",
        },

        creator: {
          title: "Муаллифи лоиҳа",
          description: "Ё-Барномасоз бо мақсади фароҳам овардани имконияти омӯзиши барномасозӣ барои ҳар як хоҳишманд таҳия шудааст.",
          ideaLabel: "Ғояи асосӣ",
          idea: "Омӯзиши технологияҳои муосир бояд дастрас, фаҳмо ва амалӣ бошад.",
        },

        structure: {
          label: "Самтҳои омӯзиш",
          title: "Сохтори платформа",
          description: "Платформа аз панҷ самти асосии омӯзиш иборат аст.",
        },

        parts: {
          frontend: {
            name: "Frontend",
            title: "Таҳияи интерфейс",
            description: "Омӯзиши HTML, CSS, JavaScript, React ва Tailwind CSS барои сохтани интерфейси веб.",
          },
          backend: {
            name: "Backend",
            title: "Таҳияи қисми серверӣ",
            description: "Омӯзиши сервер, API, пойгоҳи додаҳо ва мантиқи барнома.",
          },
          python: {
            name: "Python",
            title: "Забони Python",
            description: "Омӯзиши асосҳои Python, алгоритмҳо ва автоматизатсия.",
          },
          csharp: {
            name: "C#",
            title: "Барномасозӣ бо C#",
            description: "Омӯзиши C#, .NET ва барномасозии объектгаро.",
          },
          cpp: {
            name: "C++",
            title: "Барномасозӣ бо C++",
            description: "Омӯзиши C++, алгоритмҳо ва сохторҳои додаҳо.",
          },
        },

        status: {
          completed: "Фаъол",
          planned: "Дар нақша",
        },

        currentStatus: {
          label: "Ҳолати лоиҳа",
          title: "Рушди марҳила ба марҳила",
          description: "Айни замон самти Frontend фаъол буда, самтҳои дигари омӯзиш дар нақшаи рушди платформа қарор доранд.",
          counter: "Самтҳои омодашуда",
        },

        access: {
          label: "Дастрасӣ",
          title: "Роҳҳои истифодаи платформа",
          telegram: "Омӯзиш ва гирифтани маълумот тавассути боти Telegram.",
          web: "Истифодаи платформа тавассути браузери интернетӣ.",
          desktop: "Нақшаи таҳияи версияи компютерӣ.",
          mobile: "Нақшаи таҳияи версияи мобилӣ.",
        },

        functions: {
          label: "Имкониятҳо",
          title: "Хизматрасониҳои платформа",
          description: "Воситаҳои асосӣ барои омӯзиш, машқ ва рушди малакаҳои барномасозӣ.",
          lessons: {
            title: "Дарсҳо",
            description: "Дарсҳои назариявӣ барои омӯзиши технологияҳо.",
          },
          tests: {
            title: "Тестҳо",
            description: "Санҷиши дониш ва муайян кардани сатҳи омӯзиш.",
          },
          tasks: {
            title: "Масъалаҳо",
            description: "Машқҳои амалӣ барои мустаҳкам кардани дониш.",
          },
          figmas: {
            title: "Макетҳои Figma",
            description: "Макетҳои интерфейс барои машқи таҳияи веб.",
          },
          lectures: {
            title: "Лексияҳо",
            description: "Маводи иловагӣ барои омӯзиши мустақилона.",
          },
          nicknames: {
            title: "Истифодабарандагон",
            description: "Шиносоӣ бо иштирокчиён ва пешрафти онҳо.",
          },
          channels: {
            title: "Каналҳо",
            description: "Манбаъҳои иловагӣ барои омӯзиши технологияҳо.",
          },
          youtube: {
            title: "Видеоҳо",
            description: "Маводи видеоӣ барои беҳтар кардани дониш.",
          },
        },

        future: {
          title: "Ояндаи платформа",
          description: "Ё-Барномасоз минбаъд бо илова намудани самтҳои нав, имкониятҳои иловагӣ ва версияҳои гуногун рушд хоҳад кард.",
        },
      },

      futurePlans: {
        hero: {
          badge: "Нақшаҳои рушди лоиҳа",
          title: "Ояндаи Ё-Барномасоз",
          description: "Мо барои васеъ кардани имкониятҳои омӯзишӣ ва беҳтар намудани таҷрибаи истифодабарандагон нақшаҳои зиёд дорем.",
        },
        aiFeatures: {
          lessons: {
            title: "Дарсҳои зеҳнӣ",
            description: "Дарсҳои мутобиқ ба сатҳ ва пешрафти ҳар як истифодабаранда.",
          },
          mistakes: {
            title: "Таҳлили хатогиҳо",
            description: "Муайян ва шарҳи хатогиҳо барои беҳтар кардани дониш.",
          },
          extraLesson: {
            title: "Дарсҳои иловагӣ",
            description: "Пешниҳоди маводи иловагӣ вобаста ба натиҷаҳои омӯзиш.",
          },
          homework: {
            title: "Вазифаҳои хонагӣ",
            description: "Машқҳои мувофиқ барои мустаҳкам кардани дониш.",
          },
          examples: {
            title: "Намунаҳои код",
            description: "Намунаҳои амалӣ барои фаҳмидани мавзӯъҳо.",
          },
          personal: {
            title: "Омӯзиши инфиродӣ",
            description: "Тавсияҳои омӯзишӣ вобаста ба сатҳи дониш.",
          },
        },
        platform: {
          current: "Самти Frontend аллакай фаъол аст.",
          future: "Самтҳои дигари омӯзиш дар марҳилаҳои оянда илова мешаванд.",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Самтҳои дигар",
          other: "Backend ва C++",
        },
        firstPlan: {
          label: "Марҳилаи аввал",
          title: "Рушди имкониятҳои омӯзишӣ",
          description: "Такмил додани дарсҳо, тестҳо, масъалаҳо ва системаи пайгирии пешрафт.",
        },
        mistakeSystem: {
          title: "Системаи омӯзиш аз рӯйи хатогиҳо",
          description: "Платформа хатогиҳои истифодабарандаро таҳлил карда, барои такрори мавзӯъҳо кӯмак мерасонад.",
          steps: {
            test: "Гузаштани тест",
            analysis: "Таҳлили ҷавобҳо",
            fiveMistakes: "Муайян кардани хатогиҳо",
            newLesson: {
              title: "Дарси нав",
              description: "Пешниҳоди маводи омӯзишӣ барои ислоҳи хатогиҳо.",
            },
          },
        },
        secondPlan: {
          label: "Марҳилаи дуюм",
          title: "Васеъ кардани самтҳои омӯзиш",
          description: "Илова кардани самтҳои нави барномасозӣ ва маводи таълимӣ.",
        },
        goal: {
          title: "Ҳадафи мо",
          description: "Фароҳам овардани муҳити муосир, дастрас ва амалӣ барои омӯзиши технологияҳои рақамӣ.",
        },
      },

      guide: {
        hero: {
          badge: "Роҳнамои омӯзиш",
          title: "Хизматрасониҳои мо",
          description: "Бо имкониятҳо ва самтҳои омӯзишии Ё-Барномасоз шинос шавед.",
          button: "Оғози омӯзиш",
        },
        about: {
          title: "Дар бораи платформа",
          description: "Ё-Барномасоз муҳити ягона барои омӯзиши назария, гузаштани тестҳо ва иҷрои масъалаҳои амалӣ мебошад.",
        },
        tracks: {
          title: "Самтҳои омӯзиш",
          description: "Самти мувофиқро интихоб намуда, омӯзишро оғоз кунед.",
          items: {
            frontend: {
              title: "Таҳияи интерфейс",
              description: "HTML, CSS, JavaScript, React ва Tailwind CSS.",
            },
            python: {
              title: "Барномасозӣ бо Python",
              description: "Асосҳои Python, алгоритмҳо ва автоматизатсия.",
            },
            backend: {
              title: "Таҳияи Backend",
              description: "Сервер, API ва пойгоҳи додаҳо.",
            },
            csharp: {
              title: "Барномасозӣ бо C#",
              description: "C#, .NET ва барномасозии объектгаро.",
            },
            cpp: {
              title: "Барномасозӣ бо C++",
              description: "Алгоритмҳо ва сохторҳои додаҳо.",
            },
          },
        },
        steps: {
          title: "Тарзи омӯзиш",
          description: "Раванди омӯзиш аз чанд марҳилаи асосӣ иборат аст.",
          items: {
            choose: {
              title: "Интихоби самт",
              description: "Самти барномасозии мувофиқро интихоб кунед.",
            },
            learn: {
              title: "Омӯзиши дарсҳо",
              description: "Маводи назариявиро омӯзед.",
            },
            practice: {
              title: "Машқ ва санҷиш",
              description: "Тестҳоро гузаред ва масъалаҳоро ҳал кунед.",
            },
            progress: {
              title: "Пайгирии пешрафт",
              description: "XP гиред ва сатҳи худро баланд бардоред.",
            },
          },
        },
        features: {
          title: "Имкониятҳои асосӣ",
          description: "Воситаҳои муҳим барои омӯзиши самаранок.",
          items: {
            lessons: {
              title: "Дарсҳо",
              description: "Маводи назариявӣ ва омӯзишӣ.",
            },
            tests: {
              title: "Тестҳо",
              description: "Санҷиши дониш аз рӯйи мавзӯъҳо.",
            },
            tasks: {
              title: "Масъалаҳо",
              description: "Машқҳои амалӣ барои барномасозӣ.",
            },
            progress: {
              title: "Пешрафт",
              description: "Назорати XP ва сатҳи омӯзиш.",
            },
          },
        },
        levels: {
          title: "Сатҳҳои омӯзиш",
          description: "Бо зиёд шудани XP сатҳи шумо баланд мешавад.",
          beginner: "Навомӯз",
          junior: "Ҷуниор",
          middle: "Мидл",
          senior: "Сениор",
        },
        ai: {
          title: "Ё-Aql — ёрдамчии зеҳнӣ",
          description: "Барои гирифтани кӯмак дар омӯзиши барномасозӣ аз ёрдамчии зеҳнӣ истифода баред.",
        },
        faq: {
          title: "Саволҳои маъмул",
          items: {
            platform: {
              question: "Ё-Барномасоз чист?",
              answer: "Платформаи рақамӣ барои омӯзиши барномасозӣ ва технологияҳои муосир.",
            },
            free: {
              question: "Оё омӯзиш дастрас аст?",
              answer: "Шумо метавонед аз имкониятҳои мавҷудаи платформа истифода баред.",
            },
            start: {
              question: "Чӣ тавр омӯзишро оғоз кунам?",
              answer: "Самти омӯзишро интихоб намуда, аз дарсҳои аввал оғоз кунед.",
            },
          },
        },
        cta: {
          title: "Омӯзишро имрӯз оғоз кунед!",
          description: "Қадами аввалро ба сӯи ҷаҳони барномасозӣ гузоред.",
          button: "Оғози омӯзиш",
        },
      },

      mistakes: {
        loading: "Бор шуда истодааст...",
        title: "Хатогиҳои ман",
        testButton: "Тест аз хатогиҳо",
        empty: "Ҳоло ягон хатогӣ сабт нашудааст.",
        date: "Сана",
        yourAnswer: "Ҷавоби шумо:",
        correctAnswer: "Ҷавоби дуруст:",
      },

      footer: {
        description: "Платформаи рақамӣ барои омӯзиши барномасозӣ ва технологияҳои муосир.",
        navigation: "Пайвандҳо",
        contacts: "Тамос",
        rights: "Ҳамаи ҳуқуқҳо ҳифз шудаанд.",
        creator: "Муаллиф",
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
        search: "Поиск",
        all: "Все",
        open: "Открыть",
        more: "Подробнее",
        back: "Назад",
        next: "Далее",
        previous: "Предыдущий",
        save: "Сохранить",
        cancel: "Отмена",
        close: "Закрыть",
        error: "Произошла ошибка",
        notFound: "Информация не найдена",
        noData: "Нет данных",
        points: "баллов",
        xp: "XP",
      },

      home: {
        title: "Добро пожаловать в мир программирования",
        description: "Изучайте программирование, практикуйтесь и развивайте свои навыки.",
        start: "Начать обучение",
      },

      mainBanner: {
        title: "Изучайте программирование с нуля",
        description: "Развивайте свои знания в сфере современных технологий вместе с Ё-Барномасоз.",
        button: "Начать",
      },

      reklamma: {
        title: "Развивайте свои знания",
        description: "Каждый день — шаг к успеху.",
        button: "Узнать больше",
      },

      telegramBanner: {
        title: "Присоединяйтесь к нашему сообществу",
        description: "Следите за новостями, уроками и обновлениями платформы.",
        button: "Перейти в Telegram",
      },

      topUsers: {
        title: "Лучшие пользователи",
        description: "Участники, показывающие высокие результаты в обучении.",
        level: "Уровень",
        xp: "Опыт",
        empty: "Пользователей пока нет.",
      },

      tests: {
        title: "Тесты",
        description: "Проверьте свои знания и улучшайте результаты.",
        start: "Начать тест",
        question: "Вопрос",
        next: "Следующий вопрос",
        finish: "Завершить",
        result: "Результат теста",
        correct: "Правильный ответ",
        incorrect: "Неправильный ответ",
        score: "Ваш результат",
        empty: "Тесты отсутствуют.",
      },

      testComponent: {
        question: "Вопрос",
        next: "Далее",
        previous: "Назад",
        finish: "Завершить",
        correct: "Правильно",
        incorrect: "Неправильно",
        result: "Результат",
        retry: "Пройти снова",
        explanation: "Объяснение",
      },

      testHistory: {
        title: "История тестов",
        description: "Результаты ваших предыдущих тестов.",
        date: "Дата",
        score: "Баллы",
        correct: "Правильные ответы",
        empty: "История тестов пуста.",
      },

      historyHeader: {
        history: "История",
        tajikistan: "Таджикистан",
        facts: "Факты",
        programmers: "Программисты",
        architecture: "Архитектура",
      },

      levelTest: {
        title: "Определение уровня",
        description: "Пройдите тест, чтобы определить свой уровень знаний.",
        start: "Начать тест",
        beginner: "Начинающий",
        junior: "Джуниор",
        middle: "Мидл",
        senior: "Сеньор",
        result: "Ваш уровень",
      },

      chatbot: {
        title: "Ё-Aql",
        badge: "Искусственный интеллект",
        subtitle: "Ваш ИИ-помощник",
        purpose: "Ё-Aql — интеллектуальный помощник платформы, который помогает изучать программирование.",
        welcomeTitle: "Добро пожаловать в Ё-Aql!",
        welcomeDescription: "Я готов отвечать на ваши вопросы о программировании и технологиях.",
        initialMessage: "Здравствуйте! Я Ё-Aql. Чем могу помочь вам в изучении программирования?",
        placeholder: "Введите свой вопрос...",
        send: "Отправить",
        thinking: "Ё-Aql думает...",
        error: "Произошла ошибка при отправке сообщения.",
        newChat: "Новый чат",
        clear: "Очистить",
      },

      channels: {
        title: "Обучающие каналы",
        description: "Находите полезные каналы для изучения технологий и программирования.",
        loading: "Загрузка каналов...",
        open: "Открыть канал",
        filters: {
          all: "Все",
          technology: "Технология",
        },
        empty: {
          title: "Каналы не найдены",
          description: "Измените фильтр, чтобы увидеть другие каналы.",
        },
      },

      figmaDesigns: {
        title: "Макеты Figma",
        description: "Дизайны и макеты интерфейсов проектов.",
        allCategories: "Все категории",
        searchPlaceholder: "Поиск макета...",
        loading: "Загрузка макетов...",
        loadError: "Ошибка при загрузке макетов.",
        notFound: "Макеты не найдены",
        changeSearch: "Измените поисковый запрос или категорию.",
        xp: "XP",
        openFigma: "Открыть в Figma",
      },

      aboutPlatform: {
        hero: {
          badge: "Цифровая образовательная платформа",
          subtitle: "Единая среда для изучения программирования и современных технологий",
          description: "Ё-Барномасоз — цифровая образовательная платформа для изучения программирования, информационных технологий и цифровых навыков.",
          directions: "5 направлений обучения",
          accessTypes: "Доступ с разных платформ",
          learningPractice: "Обучение и практика",
        },

        purpose: {
          title: "Цель платформы",
          paragraph1: "Главная цель Ё-Барномасоз — создать единую среду для изучения программирования.",
          paragraph2: "Пользователи могут изучать уроки, проходить тесты и решать практические задачи.",
          paragraph3: "Платформа делает обучение интереснее благодаря системе XP, уровням и отслеживанию прогресса.",
        },

        benefits: {
          simple: "Простое и понятное обучение",
          check: "Проверка знаний",
          practice: "Практические задания",
          progress: "Отслеживание прогресса",
        },

        creator: {
          title: "Автор проекта",
          description: "Ё-Барномасоз создан для того, чтобы предоставить каждому желающему возможность изучать программирование.",
          ideaLabel: "Основная идея",
          idea: "Изучение современных технологий должно быть доступным, понятным и практичным.",
        },

        structure: {
          label: "Направления обучения",
          title: "Структура платформы",
          description: "Платформа состоит из пяти основных направлений обучения.",
        },

        parts: {
          frontend: {
            name: "Frontend",
            title: "Разработка интерфейсов",
            description: "Изучение HTML, CSS, JavaScript, React и Tailwind CSS для создания веб-интерфейсов.",
          },
          backend: {
            name: "Backend",
            title: "Серверная разработка",
            description: "Изучение серверов, API, баз данных и логики приложений.",
          },
          python: {
            name: "Python",
            title: "Язык Python",
            description: "Изучение основ Python, алгоритмов и автоматизации.",
          },
          csharp: {
            name: "C#",
            title: "Программирование на C#",
            description: "Изучение C#, .NET и объектно-ориентированного программирования.",
          },
          cpp: {
            name: "C++",
            title: "Программирование на C++",
            description: "Изучение C++, алгоритмов и структур данных.",
          },
        },

        status: {
          completed: "Активно",
          planned: "В планах",
        },

        currentStatus: {
          label: "Состояние проекта",
          title: "Поэтапное развитие",
          description: "На данный момент активно направление Frontend, остальные направления находятся в плане развития платформы.",
          counter: "Подготовленные направления",
        },

        access: {
          label: "Доступ",
          title: "Способы использования платформы",
          telegram: "Обучение и получение информации через Telegram-бота.",
          web: "Использование платформы через интернет-браузер.",
          desktop: "Планируется разработка компьютерной версии.",
          mobile: "Планируется разработка мобильной версии.",
        },

        functions: {
          label: "Возможности",
          title: "Сервисы платформы",
          description: "Основные инструменты для обучения, практики и развития навыков программирования.",
          lessons: {
            title: "Уроки",
            description: "Теоретические уроки для изучения технологий.",
          },
          tests: {
            title: "Тесты",
            description: "Проверка знаний и определение уровня обучения.",
          },
          tasks: {
            title: "Задачи",
            description: "Практические задания для закрепления знаний.",
          },
          figmas: {
            title: "Макеты Figma",
            description: "Макеты интерфейсов для практики веб-разработки.",
          },
          lectures: {
            title: "Лекции",
            description: "Дополнительные материалы для самостоятельного обучения.",
          },
          nicknames: {
            title: "Пользователи",
            description: "Знакомство с участниками и их прогрессом.",
          },
          channels: {
            title: "Каналы",
            description: "Дополнительные ресурсы для изучения технологий.",
          },
          youtube: {
            title: "Видео",
            description: "Видеоматериалы для улучшения знаний.",
          },
        },

        future: {
          title: "Будущее платформы",
          description: "В дальнейшем Ё-Барномасоз будет развиваться за счёт добавления новых направлений, дополнительных возможностей и разных версий.",
        },
      },

      futurePlans: {
        hero: {
          badge: "Планы развития проекта",
          title: "Будущее Ё-Барномасоз",
          description: "У нас много планов по расширению образовательных возможностей и улучшению пользовательского опыта.",
        },
        aiFeatures: {
          lessons: {
            title: "Интеллектуальные уроки",
            description: "Уроки, адаптированные к уровню и прогрессу каждого пользователя.",
          },
          mistakes: {
            title: "Анализ ошибок",
            description: "Определение и объяснение ошибок для улучшения знаний.",
          },
          extraLesson: {
            title: "Дополнительные уроки",
            description: "Предложение дополнительных материалов в зависимости от результатов обучения.",
          },
          homework: {
            title: "Домашние задания",
            description: "Подходящие упражнения для закрепления знаний.",
          },
          examples: {
            title: "Примеры кода",
            description: "Практические примеры для понимания тем.",
          },
          personal: {
            title: "Персональное обучение",
            description: "Рекомендации по обучению в зависимости от уровня знаний.",
          },
        },
        platform: {
          current: "Направление Frontend уже активно.",
          future: "Остальные направления обучения будут добавлены на следующих этапах.",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Другие направления",
          other: "Backend и C++",
        },
        firstPlan: {
          label: "Первый этап",
          title: "Развитие образовательных возможностей",
          description: "Улучшение уроков, тестов, задач и системы отслеживания прогресса.",
        },
        mistakeSystem: {
          title: "Система обучения на основе ошибок",
          description: "Платформа анализирует ошибки пользователя и помогает повторить необходимые темы.",
          steps: {
            test: "Прохождение теста",
            analysis: "Анализ ответов",
            fiveMistakes: "Определение ошибок",
            newLesson: {
              title: "Новый урок",
              description: "Предложение учебных материалов для исправления ошибок.",
            },
          },
        },
        secondPlan: {
          label: "Второй этап",
          title: "Расширение направлений обучения",
          description: "Добавление новых направлений программирования и учебных материалов.",
        },
        goal: {
          title: "Наша цель",
          description: "Создать современную, доступную и практичную среду для изучения цифровых технологий.",
        },
      },

      guide: {
        hero: {
          badge: "Руководство по обучению",
          title: "Наши сервисы",
          description: "Познакомьтесь с возможностями и направлениями обучения Ё-Барномасоз.",
          button: "Начать обучение",
        },
        about: {
          title: "О платформе",
          description: "Ё-Барномасоз — единая среда для изучения теории, прохождения тестов и выполнения практических задач.",
        },
        tracks: {
          title: "Направления обучения",
          description: "Выберите подходящее направление и начните обучение.",
          items: {
            frontend: {
              title: "Разработка интерфейсов",
              description: "HTML, CSS, JavaScript, React и Tailwind CSS.",
            },
            python: {
              title: "Программирование на Python",
              description: "Основы Python, алгоритмы и автоматизация.",
            },
            backend: {
              title: "Backend-разработка",
              description: "Серверы, API и базы данных.",
            },
            csharp: {
              title: "Программирование на C#",
              description: "C#, .NET и объектно-ориентированное программирование.",
            },
            cpp: {
              title: "Программирование на C++",
              description: "Алгоритмы и структуры данных.",
            },
          },
        },
        steps: {
          title: "Процесс обучения",
          description: "Обучение состоит из нескольких основных этапов.",
          items: {
            choose: {
              title: "Выбор направления",
              description: "Выберите подходящее направление программирования.",
            },
            learn: {
              title: "Изучение уроков",
              description: "Изучайте теоретические материалы.",
            },
            practice: {
              title: "Практика и проверка",
              description: "Проходите тесты и решайте задачи.",
            },
            progress: {
              title: "Отслеживание прогресса",
              description: "Получайте XP и повышайте свой уровень.",
            },
          },
        },
        features: {
          title: "Основные возможности",
          description: "Важные инструменты для эффективного обучения.",
          items: {
            lessons: {
              title: "Уроки",
              description: "Теоретические и учебные материалы.",
            },
            tests: {
              title: "Тесты",
              description: "Проверка знаний по темам.",
            },
            tasks: {
              title: "Задачи",
              description: "Практические задания по программированию.",
            },
            progress: {
              title: "Прогресс",
              description: "Контроль XP и уровня обучения.",
            },
          },
        },
        levels: {
          title: "Уровни обучения",
          description: "По мере увеличения XP ваш уровень повышается.",
          beginner: "Начинающий",
          junior: "Джуниор",
          middle: "Мидл",
          senior: "Сеньор",
        },
        ai: {
          title: "Ё-Aql — интеллектуальный помощник",
          description: "Используйте интеллектуального помощника для получения помощи в изучении программирования.",
        },
        faq: {
          title: "Часто задаваемые вопросы",
          items: {
            platform: {
              question: "Что такое Ё-Барномасоз?",
              answer: "Цифровая платформа для изучения программирования и современных технологий.",
            },
            free: {
              question: "Доступно ли обучение?",
              answer: "Вы можете пользоваться доступными возможностями платформы.",
            },
            start: {
              question: "Как начать обучение?",
              answer: "Выберите направление обучения и начните с первых уроков.",
            },
          },
        },
        cta: {
          title: "Начните обучение уже сегодня!",
          description: "Сделайте первый шаг в мир программирования.",
          button: "Начать обучение",
        },
      },

      mistakes: {
        loading: "Загрузка...",
        title: "Мои ошибки",
        testButton: "Тест по ошибкам",
        empty: "Пока не сохранено ни одной ошибки.",
        date: "Дата",
        yourAnswer: "Ваш ответ:",
        correctAnswer: "Правильный ответ:",
      },

      footer: {
        description: "Цифровая платформа для изучения программирования и современных технологий.",
        navigation: "Ссылки",
        contacts: "Контакты",
        rights: "Все права защищены.",
        creator: "Автор",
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
        possibilities: "Features",
        architecture: "Architecture",
        future: "Future",
        about: "About",
        myProfile: "My Profile",
        login: "Login",
        menu: "Menu",
      },

      common: {
        loading: "Loading...",
        search: "Search",
        all: "All",
        open: "Open",
        more: "Learn more",
        back: "Back",
        next: "Next",
        previous: "Previous",
        save: "Save",
        cancel: "Cancel",
        close: "Close",
        error: "An error occurred",
        notFound: "Information not found",
        noData: "No data available",
        points: "points",
        xp: "XP",
      },

      home: {
        title: "Welcome to the world of programming",
        description: "Learn programming, practice, and develop your skills.",
        start: "Start learning",
      },

      mainBanner: {
        title: "Learn programming from scratch",
        description: "Develop your knowledge of modern technologies with Ё-Барномасоз.",
        button: "Get started",
      },

      reklamma: {
        title: "Develop your knowledge",
        description: "Every day is a step towards success.",
        button: "Learn more",
      },

      telegramBanner: {
        title: "Join our community",
        description: "Stay updated with platform news, lessons, and updates.",
        button: "Go to Telegram",
      },

      topUsers: {
        title: "Top users",
        description: "Participants achieving excellent learning results.",
        level: "Level",
        xp: "Experience",
        empty: "There are no users yet.",
      },

      tests: {
        title: "Tests",
        description: "Check your knowledge and improve your results.",
        start: "Start test",
        question: "Question",
        next: "Next question",
        finish: "Finish",
        result: "Test result",
        correct: "Correct answer",
        incorrect: "Incorrect answer",
        score: "Your score",
        empty: "No tests available.",
      },

      testComponent: {
        question: "Question",
        next: "Next",
        previous: "Previous",
        finish: "Finish",
        correct: "Correct",
        incorrect: "Incorrect",
        result: "Result",
        retry: "Try again",
        explanation: "Explanation",
      },

      testHistory: {
        title: "Test history",
        description: "Your previous test results.",
        date: "Date",
        score: "Score",
        correct: "Correct answers",
        empty: "Test history is empty.",
      },

      historyHeader: {
        history: "History",
        tajikistan: "Tajikistan",
        facts: "Facts",
        programmers: "Programmers",
        architecture: "Architecture",
      },

      levelTest: {
        title: "Determine your level",
        description: "Take the test to determine your knowledge level.",
        start: "Start test",
        beginner: "Beginner",
        junior: "Junior",
        middle: "Middle",
        senior: "Senior",
        result: "Your level",
      },

      chatbot: {
        title: "Ё-Aql",
        badge: "AI",
        subtitle: "Your AI assistant",
        purpose: "Ё-Aql is the platform's intelligent assistant, designed to help you learn programming.",
        welcomeTitle: "Welcome to Ё-Aql!",
        welcomeDescription: "I am ready to answer your questions about programming and technology.",
        initialMessage: "Hello! I am Ё-Aql. How can I help you learn programming?",
        placeholder: "Type your question...",
        send: "Send",
        thinking: "Ё-Aql is thinking...",
        error: "An error occurred while sending the message.",
        newChat: "New chat",
        clear: "Clear",
      },

      channels: {
        title: "Learning channels",
        description: "Find useful channels for learning technology and programming.",
        loading: "Loading channels...",
        open: "Open channel",
        filters: {
          all: "All",
          technology: "Technology",
        },
        empty: {
          title: "No channels found",
          description: "Change the filter to see other channels.",
        },
      },

      figmaDesigns: {
        title: "Figma Designs",
        description: "Project interface designs and mockups.",
        allCategories: "All categories",
        searchPlaceholder: "Search designs...",
        loading: "Loading designs...",
        loadError: "An error occurred while loading designs.",
        notFound: "No designs found",
        changeSearch: "Change your search or category.",
        xp: "XP",
        openFigma: "Open in Figma",
      },

      aboutPlatform: {
        hero: {
          badge: "Digital learning platform",
          subtitle: "A unified environment for learning programming and modern technologies",
          description: "Ё-Барномасоз is a digital educational platform designed for learning programming, information technology, and digital skills.",
          directions: "5 learning directions",
          accessTypes: "Access from multiple platforms",
          learningPractice: "Learning and practice",
        },

        purpose: {
          title: "Platform purpose",
          paragraph1: "The main goal of Ё-Барномасоз is to provide a unified environment for learning programming.",
          paragraph2: "Users can study lessons, take tests, and solve practical tasks.",
          paragraph3: "The platform makes learning more engaging with XP, levels, and progress tracking.",
        },

        benefits: {
          simple: "Simple and clear learning",
          check: "Knowledge assessment",
          practice: "Practical exercises",
          progress: "Progress tracking",
        },

        creator: {
          title: "Project creator",
          description: "Ё-Барномасоз was created to provide everyone with the opportunity to learn programming.",
          ideaLabel: "Main idea",
          idea: "Learning modern technologies should be accessible, understandable, and practical.",
        },

        structure: {
          label: "Learning directions",
          title: "Platform structure",
          description: "The platform consists of five main learning directions.",
        },

        parts: {
          frontend: {
            name: "Frontend",
            title: "Interface development",
            description: "Learn HTML, CSS, JavaScript, React, and Tailwind CSS to build web interfaces.",
          },
          backend: {
            name: "Backend",
            title: "Server-side development",
            description: "Learn servers, APIs, databases, and application logic.",
          },
          python: {
            name: "Python",
            title: "Python language",
            description: "Learn Python fundamentals, algorithms, and automation.",
          },
          csharp: {
            name: "C#",
            title: "C# programming",
            description: "Learn C#, .NET, and object-oriented programming.",
          },
          cpp: {
            name: "C++",
            title: "C++ programming",
            description: "Learn C++, algorithms, and data structures.",
          },
        },

        status: {
          completed: "Active",
          planned: "Planned",
        },

        currentStatus: {
          label: "Project status",
          title: "Step-by-step development",
          description: "The Frontend direction is currently active, while the other directions are included in the platform's development plans.",
          counter: "Prepared directions",
        },

        access: {
          label: "Access",
          title: "Ways to use the platform",
          telegram: "Learn and receive information through the Telegram bot.",
          web: "Use the platform through an internet browser.",
          desktop: "A desktop version is planned.",
          mobile: "A mobile version is planned.",
        },

        functions: {
          label: "Features",
          title: "Platform services",
          description: "Essential tools for learning, practicing, and developing programming skills.",
          lessons: {
            title: "Lessons",
            description: "Theoretical lessons for learning technologies.",
          },
          tests: {
            title: "Tests",
            description: "Knowledge assessment and learning-level evaluation.",
          },
          tasks: {
            title: "Tasks",
            description: "Practical exercises to reinforce knowledge.",
          },
          figmas: {
            title: "Figma Designs",
            description: "Interface mockups for web development practice.",
          },
          lectures: {
            title: "Lectures",
            description: "Additional materials for independent learning.",
          },
          nicknames: {
            title: "Users",
            description: "Explore participants and their progress.",
          },
          channels: {
            title: "Channels",
            description: "Additional resources for learning technologies.",
          },
          youtube: {
            title: "Videos",
            description: "Video materials to improve your knowledge.",
          },
        },

        future: {
          title: "The future of the platform",
          description: "Ё-Барномасоз will continue to grow by adding new directions, extra features, and different platform versions.",
        },
      },

      futurePlans: {
        hero: {
          badge: "Project development plans",
          title: "The future of Ё-Барномасоз",
          description: "We have many plans to expand learning opportunities and improve the user experience.",
        },
        aiFeatures: {
          lessons: {
            title: "Smart lessons",
            description: "Lessons adapted to each user's level and progress.",
          },
          mistakes: {
            title: "Mistake analysis",
            description: "Identify and explain mistakes to improve knowledge.",
          },
          extraLesson: {
            title: "Additional lessons",
            description: "Recommend extra materials based on learning results.",
          },
          homework: {
            title: "Homework",
            description: "Suitable exercises to reinforce knowledge.",
          },
          examples: {
            title: "Code examples",
            description: "Practical examples to help understand topics.",
          },
          personal: {
            title: "Personalized learning",
            description: "Learning recommendations based on knowledge level.",
          },
        },
        platform: {
          current: "The Frontend direction is already active.",
          future: "Other learning directions will be added in future stages.",
          frontend: "Frontend",
          python: "Python",
          csharp: "C#",
          otherTitle: "Other directions",
          other: "Backend and C++",
        },
        firstPlan: {
          label: "First stage",
          title: "Improving learning features",
          description: "Improve lessons, tests, tasks, and progress tracking.",
        },
        mistakeSystem: {
          title: "Learning from mistakes",
          description: "The platform analyzes user mistakes and helps review relevant topics.",
          steps: {
            test: "Take a test",
            analysis: "Analyze answers",
            fiveMistakes: "Identify mistakes",
            newLesson: {
              title: "New lesson",
              description: "Recommend learning materials to correct mistakes.",
            },
          },
        },
        secondPlan: {
          label: "Second stage",
          title: "Expanding learning directions",
          description: "Add new programming directions and learning materials.",
        },
        goal: {
          title: "Our goal",
          description: "Create a modern, accessible, and practical environment for learning digital technologies.",
        },
      },

      guide: {
        hero: {
          badge: "Learning guide",
          title: "Our services",
          description: "Explore the features and learning directions of Ё-Барномасоз.",
          button: "Start learning",
        },
        about: {
          title: "About the platform",
          description: "Ё-Барномасоз is a unified environment for studying theory, taking tests, and completing practical tasks.",
        },
        tracks: {
          title: "Learning directions",
          description: "Choose a suitable direction and start learning.",
          items: {
            frontend: {
              title: "Interface development",
              description: "HTML, CSS, JavaScript, React, and Tailwind CSS.",
            },
            python: {
              title: "Python programming",
              description: "Python fundamentals, algorithms, and automation.",
            },
            backend: {
              title: "Backend development",
              description: "Servers, APIs, and databases.",
            },
            csharp: {
              title: "C# programming",
              description: "C#, .NET, and object-oriented programming.",
            },
            cpp: {
              title: "C++ programming",
              description: "Algorithms and data structures.",
            },
          },
        },
        steps: {
          title: "Learning process",
          description: "Learning consists of several main stages.",
          items: {
            choose: {
              title: "Choose a direction",
              description: "Choose a suitable programming direction.",
            },
            learn: {
              title: "Study lessons",
              description: "Study theoretical materials.",
            },
            practice: {
              title: "Practice and assessment",
              description: "Take tests and solve tasks.",
            },
            progress: {
              title: "Track progress",
              description: "Earn XP and increase your level.",
            },
          },
        },
        features: {
          title: "Main features",
          description: "Essential tools for effective learning.",
          items: {
            lessons: {
              title: "Lessons",
              description: "Theoretical and educational materials.",
            },
            tests: {
              title: "Tests",
              description: "Knowledge assessment by topic.",
            },
            tasks: {
              title: "Tasks",
              description: "Practical programming exercises.",
            },
            progress: {
              title: "Progress",
              description: "Track XP and learning levels.",
            },
          },
        },
        levels: {
          title: "Learning levels",
          description: "Your level increases as you earn more XP.",
          beginner: "Beginner",
          junior: "Junior",
          middle: "Middle",
          senior: "Senior",
        },
        ai: {
          title: "Ё-Aql — intelligent assistant",
          description: "Use the intelligent assistant to get help with learning programming.",
        },
        faq: {
          title: "Frequently asked questions",
          items: {
            platform: {
              question: "What is Ё-Барномасоз?",
              answer: "A digital platform for learning programming and modern technologies.",
            },
            free: {
              question: "Is learning available?",
              answer: "You can use the available features of the platform.",
            },
            start: {
              question: "How do I start learning?",
              answer: "Choose a learning direction and start with the first lessons.",
            },
          },
        },
        cta: {
          title: "Start learning today!",
          description: "Take your first step into the world of programming.",
          button: "Start learning",
        },
      },

      mistakes: {
        loading: "Loading...",
        title: "My mistakes",
        testButton: "Test based on mistakes",
        empty: "No mistakes have been saved yet.",
        date: "Date",
        yourAnswer: "Your answer:",
        correctAnswer: "Correct answer:",
      },

      footer: {
        description: "A digital platform for learning programming and modern technologies.",
        navigation: "Links",
        contacts: "Contacts",
        rights: "All rights reserved.",
        creator: "Creator",
      },
    },
  },
};

const savedLanguage =
  typeof localStorage !== "undefined"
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
  if (typeof localStorage !== "undefined") {
    localStorage.setItem("language", language);
  }
});

export default i18n;