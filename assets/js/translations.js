/**
 * Centralized SafeTube landing page translations.
 */
const translations = {
  uk: {
    meta: {
      indexTitle: "SafeTube — більше українського контенту, менше небажаних рекомендацій",
      indexDescription:
        "SafeTube — незалежний Android-застосунок для комфортнішого перегляду відео з локальною фільтрацією російськомовного контенту та Shorts.",
      privacyTitle: "Політика конфіденційності — SafeTube",
      privacyDescription:
        "Дізнайтеся, як SafeTube обробляє дані на вашому пристрої, які дозволи використовує та як працює з контентом YouTube.",
      termsTitle: "Умови використання — SafeTube",
      termsDescription:
        "Умови використання незалежного Android-застосунку SafeTube для перегляду відеоконтенту.",
      contactTitle: "Контакти — SafeTube",
      contactDescription:
        "Зв'яжіться з підтримкою SafeTube з питаннями, пропозиціями або повідомленнями про технічні проблеми.",
      notFoundTitle: "Сторінку не знайдено — SafeTube",
      notFoundDescription: "Запитана сторінка не існує на safetube.dev.",
    },
    a11y: {
      skipLink: "Перейти до основного вмісту",
      mainNav: "Головна навігація",
      mobileMenu: "Меню",
      mobileMenuClose: "Закрити меню",
      languageSwitcher: "Перемикач мови",
      languageUk: "Українська",
      languageEn: "English",
      logoAlt: "Логотип SafeTube",
      heroPhoneAlt: "Скриншот SafeTube на Android: стрічка відео з кнопкою SafeTube Панель",
      faqToggle: "Розгорнути відповідь",
      playStoreBadge: "Завантажити SafeTube в Google Play",
    },
    navigation: {
      features: "Можливості",
      howItWorks: "Як це працює",
      privacy: "Безпека",
      faq: "Питання",
      contact: "Контакти",
      download: "Завантажити",
      home: "Головна",
    },
    hero: {
      title: "Більше українського контенту. Менше небажаних рекомендацій.",
      description:
        "SafeTube допомагає приховувати російськомовні відео та Shorts, зберігаючи зручний перегляд і звичні рекомендації.",
      ctaPrimary: "Завантажити в Google Play",
      ctaSecondary: "Дізнатися більше",
      comingSoon: "Незабаром у Google Play",
    },
    features: {
      title: "Можливості",
      subtitle: "Локальна фільтрація, яка допомагає зосередитися на контенті, який вам цікавий.",
      disclaimer:
        "Автоматичне визначення мови може іноді помилятися, особливо для коротких назв, змішаних мов або відео без достатньої текстової інформації.",
      adNotice:
        "SafeTube не блокує рекламу YouTube. Рекламні вставки відображаються відповідно до роботи YouTube. Застосунок не використовує блокувальники реклами та не обходить механізми монетизації.",
      items: [
        {
          title: "Фільтрація відео",
          text: "SafeTube аналізує назви, мовні маркери та доступні метадані відео, щоб приховувати контент, визначений як російськомовний.",
        },
        {
          title: "Чистіша стрічка Shorts",
          text: "Небажані Shorts можуть автоматично пропускатися, щоб ви не витрачали час на ручне перегортання.",
        },
        {
          title: "Україномовний пошук",
          text: "Застосунок може перекладати російськомовні пошукові запити та уточнювати видачу, щоб підвищити ймовірність україномовних результатів.",
        },
        {
          title: "Зворотний зв'язок",
          text: "Через SafeTube Панель можна повідомити про помилкову фільтрацію, поставити запитання або запропонувати покращення.",
        },
        {
          title: "Конфіденційність",
          text: "Основна фільтрація виконується локально на пристрої. Застосунок не містить рекламних або аналітичних SDK.",
        },
        {
          title: "Зручний перегляд",
          text: "Інтерфейс побудовано навколо звичного мобільного перегляду відео, щоб фільтрація не заважала щоденному використанню.",
        },
      ],
    },
    howItWorks: {
      title: "Як це працює",
      subtitle: "Три простих кроки без зміни алгоритмів сторонніх платформ.",
      steps: [
        {
          title: "Відкрийте відеоконтент",
          text: "Переглядайте мобільну версію відеосервісу через SafeTube так само зручно, як звично.",
        },
        {
          title: "Аналіз мовних сигналів",
          text: "Застосунок перевіряє назви, словники, локальні моделі та інші доступні сигнали на вашому пристрої.",
        },
        {
          title: "Локальна фільтрація",
          text: "Контент, визначений як небажаний, приховується або пропускається відповідно до правил застосунку.",
        },
      ],
      note: "SafeTube не змінює алгоритми сторонніх платформ і не контролює контент, який вони надають. Застосунок виконує локальну фільтрацію доступного користувачеві вмісту.",
    },
    privacySection: {
      title: "Конфіденційність",
      text: "SafeTube прагне мінімізувати обробку персональних даних розробником. Основна фільтрація працює на вашому пристрої. Повна інформація про дозволи, WebView, голосовий пошук, ML Kit і сторонні сервіси наведена в Політиці конфіденційності.",
      cta: "Переглянути політику конфіденційності",
    },
    faq: {
      title: "Поширені запитання",
      items: [
        {
          question: "Що робить SafeTube?",
          answer:
            "SafeTube — незалежний Android-застосунок, який допомагає переглядати відеоконтент через WebView і локально приховувати або пропускати російськомовні відео та Shorts, а також покращувати пошукову видачу україномовного контенту.",
        },
        {
          question: "Чи є SafeTube офіційним застосунком YouTube?",
          answer:
            "Ні. SafeTube є незалежним застосунком і не пов'язаний, не підтримується та не схвалений Google LLC або YouTube. YouTube є торговельною маркою Google LLC.",
        },
        {
          question: "Чи гарантує фільтр 100% точність?",
          answer:
            "Ні. Автоматичне визначення мови може помилятися, особливо для коротких назв, змішаних мов або відео з обмеженою текстовою інформацією. SafeTube не гарантує повне видалення будь-якого контенту.",
        },
        {
          question: "Чи змінює SafeTube рекомендації YouTube?",
          answer:
            "Ні. SafeTube не змінює алгоритми YouTube. Він локально приховує або пропускає окремі елементи інтерфейсу на вашому пристрої на основі доступних мовних сигналів.",
        },
        {
          question: "Які дозволи використовує застосунок?",
          answer:
            "INTERNET — для завантаження відеоконтенту; RECORD_AUDIO — для голосового пошуку, коли ви його обираєте. Доступ до мікрофона запитується під час використання, а не при встановленні.",
        },
        {
          question: "Чи збирає SafeTube персональні дані?",
          answer:
            "SafeTube не вимагає облікового запису, не містить рекламних чи аналітичних SDK розробника і не надсилає дані на власний сервер. Основна фільтрація працює локально на пристрої. Взаємодія з YouTube у WebView, голосовий пошук через системні сервіси та Google ML Kit можуть обробляти дані згідно з політиками Google.",
        },
        {
          question: "Як повідомити про проблему?",
          answer:
            "Напишіть на safetubeua@gmail.com або скористайтеся розділом «Зворотний зв'язок» у SafeTube Панелі всередині застосунку.",
        },
        {
          question: "Де завантажити SafeTube?",
          answer:
            "Після публікації застосунок буде доступний у Google Play. Поки що сторінка показує статус «Незабаром у Google Play».",
        },
      ],
    },
    contact: {
      title: "Контакти",
      intro: "Звертайтеся з питаннями, пропозиціями або повідомленнями про технічні проблеми.",
      supportLabel: "Email підтримки",
      cta: "Написати в підтримку",
      emailSubject: "SafeTube Support",
    },
    footer: {
      copyright: "© 2026 SafeTube",
      privacy: "Політика конфіденційності",
      terms: "Умови використання",
      contact: "Контакти",
      disclaimer:
        "SafeTube є незалежним застосунком і не пов'язаний, не підтримується та не схвалений Google LLC або YouTube. YouTube є торговельною маркою Google LLC.",
      madeIn: "Розроблено в Україні",
    },
    legal: {
      effectiveDate: "Дата набрання чинності: 31 липня 2026 року",
      lastUpdated: "Останнє оновлення: 31 липня 2026 року",
    },
    privacyPage: {
      title: "Політика конфіденційності",
      sections: [
        {
          title: "1. Загальна інформація",
          paragraphs: [
            "SafeTube («ми», «застосунок») — незалежний Android-застосунок для перегляду відеоконтенту з локальними функціями фільтрації. Ця Політика конфіденційності пояснює, які дані обробляються під час використання застосунку та відвідування вебсайту <a href=\"https://safetube.dev\">safetube.dev</a>.",
            "Ця Політика конфіденційності застосовується, коли ви користуєтеся застосунком SafeTube або відвідуєте <a href=\"https://safetube.dev\">safetube.dev</a>.",
          ],
        },
        {
          title: "2. Хто відповідає за застосунок",
          paragraphs: [
            "SafeTube розробляє та підтримує Назар Марчук — незалежний розробник з України.",
            "З питань конфіденційності та обробки даних звертайтеся: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Privacy%20Request\">safetubeua@gmail.com</a>.",
          ],
        },
        {
          title: "3. Дані, які обробляє SafeTube",
          paragraphs: [
            "SafeTube не вимагає створення облікового запису SafeTube і в поточній версії не використовує власну серверну інфраструктуру для збирання персональних даних.",
            "SafeTube локально обробляє назви відео, назви каналів, пошукові запити, мовні індикатори, ідентифікатори відео, URL-адреси сторінок, доступні текстові назви субтитрів та аудіодоріжок, а також метадані інтерфейсу, доступні у вбудованому перегляді. Ця обробка використовується для визначення того, чи слід показувати, приховувати, розмивати або пропускати контент.",
            "SafeTube не продає ці дані та не використовує їх для створення рекламних профілів.",
          ],
        },
        {
          title: "4. Shorts у головній стрічці",
          paragraphs: [
            "SafeTube локально приховує блоки Shorts у головній стрічці рекомендацій YouTube, щоб зробити перегляд менш відволікаючим і зручнішим для користувача. Для визначення таких блоків застосунок аналізує метадані інтерфейсу, доступні у вбудованому перегляді, виключно на вашому пристрої.",
            "Це не вимикає функцію Shorts: вкладка «Shorts» і прямі посилання на Shorts продовжують працювати без змін. Приховування стосується виключно рекомендацій на головній сторінці.",
          ],
        },
        {
          title: "5. Дані, які надає користувач",
          paragraphs: [
            "Якщо ви надсилаєте лист на safetubeua@gmail.com або відкриваєте зовнішні посилання (наприклад, добровільну підтримку розробника), ви самостійно вирішуєте, яку інформацію передати.",
            "SafeTube не збирає ці дані автоматично через власну серверну інфраструктуру. У поточній версії застосунку немає власного API, серверної аналітики, Firebase Analytics, Crashlytics або Sentry.",
          ],
        },
        {
          title: "6. Технічні дані та кешування",
          paragraphs: [
            "SafeTube може тимчасово кешувати результати класифікації контенту в пам'яті застосунку для підвищення продуктивності. Ці тимчасові рішення фільтрації не завантажуються на сервер SafeTube.",
            "Застосунок, Android System WebView, Google Play services і ML Kit також можуть зберігати технічні файли локально, включно з кешем WebView, cookies, local storage, завантаженими мовними моделями та конфігураційними даними.",
            "SafeTube не дозволяє автоматичне резервне копіювання даних застосунку засобами Android.",
          ],
        },
        {
          title: "7. Голосовий пошук і доступ до мікрофона",
          paragraphs: [
            "Коли ви активуєте голосовий пошук, SafeTube запитує доступ до мікрофона для запису вашого голосового запиту.",
            "Розпізнавання мовлення може надаватися Android, Google або іншим сервісом розпізнавання мовлення, налаштованим на вашому пристрої. Залежно від обраного сервісу та налаштувань пристрою, аудіо або розпізнаний текст можуть передаватися цьому сервісу для обробки.",
            "SafeTube самостійно не записує, не зберігає та не передає записи з мікрофона на сервери розробника. Обробка голосового запиту може виконуватися системним сервісом розпізнавання мовлення, налаштованим на пристрої користувача. Після розпізнавання отриманий текст може оброблятися локально в SafeTube і перекладатися перед поданням як пошуковий запит.",
          ],
        },
        {
          title: "8. Google ML Kit та сторонні SDK",
          paragraphs: [
            "SafeTube використовує Google ML Kit Translation API, що виконує переклад безпосередньо на пристрої, для перекладу пошукових запитів. Переклад тексту виконується на пристрої після завантаження необхідних мовних моделей.",
            "Google Play services або ML Kit SDK можуть обробляти обмежену інформацію про застосунок, пристрій, установлення, продуктивність або діагностику, як описано в <a href=\"https://developers.google.com/ml-kit/android-data-disclosure\" target=\"_blank\" rel=\"noopener noreferrer\">документації Google щодо розкриття даних ML Kit</a>. SafeTube не використовує цю інформацію для створення рекламних профілів.",
          ],
        },
        {
          title: "9. YouTube та WebView",
          paragraphs: [
            "Коли YouTube завантажується у WebView SafeTube, Google і YouTube можуть отримувати та обробляти IP-адресу, інформацію про пристрій і браузер, cookies, онлайн-ідентифікатори та інші технічні ідентифікатори, інформацію про обліковий запис, пошукові запити, історію переглядів та взаємодію з контентом YouTube.",
            "Ця обробка здійснюється Google і YouTube відповідно до <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">Політики конфіденційності Google</a>, <a href=\"https://www.youtube.com/t/terms\" target=\"_blank\" rel=\"noopener noreferrer\">Умов використання YouTube</a> та налаштувань облікового запису. SafeTube не контролює сервери YouTube, рекламні системи, дані облікового запису чи алгоритми рекомендацій.",
            "SafeTube не керує показом або персоналізацією реклами YouTube. Це визначається самим стороннім сервісом відповідно до його політик.",
            "SafeTube не змінює серверні алгоритми YouTube; він локально змінює відображення доступного вам інтерфейсу.",
          ],
        },
        {
          title: "10. Локальне зберігання",
          paragraphs: [
            "SafeTube не створює профіль користувача та не веде власну базу облікових записів. Налаштування застосунку та тимчасові технічні дані можуть зберігатися локально на пристрої.",
            "WebView може використовувати DOM storage, cookies та локальні сховища YouTube відповідно до звичайної поведінки вебсайту.",
          ],
        },
        {
          title: "11. Cookies та локальне сховище сайту",
          paragraphs: [
            "Сайт safetube.dev зберігає лише ваш вибір мови в localStorage (ключ safetube_language).",
            "Сайт не використовує рекламні трекери, Meta Pixel або Google Analytics.",
          ],
        },
        {
          title: "12. Аналітика",
          paragraphs: [
            "SafeTube не інтегрує аналітичні або маркетингові SDK з метою відстеження поведінки користувачів розробником SafeTube.",
            "Окремі сторонні компоненти, зокрема Google Play services і ML Kit, можуть обробляти технічні та діагностичні дані відповідно до власної документації, як зазначено в розділі 8.",
          ],
        },
        {
          title: "13. Реклама",
          paragraphs: [
            "SafeTube не показує власну рекламу розробника і не містить рекламних SDK.",
            "Реклама, яку показує YouTube у WebView, регулюється політиками YouTube.",
          ],
        },
        {
          title: "14. Передача даних третім сторонам",
          paragraphs: [
            "SafeTube не продає персональні дані користувачів.",
            "Дані можуть оброблятися Google, YouTube, Google Play services та ML Kit під час перегляду контенту, голосового пошуку, перекладу запитів і роботи вбудованого вебконтенту — відповідно до політик цих сервісів.",
          ],
        },
        {
          title: "15. Зберігання та видалення даних",
          paragraphs: [
            "Тимчасові кеші фільтрації зберігаються в пам'яті застосунку під час його роботи.",
            "Видалення SafeTube зазвичай видаляє дані, збережені в приватному сховищі застосунку. Деякі дані, якими окремо керують Android System WebView, Google Play services, Google або YouTube, можуть залишатися відповідно до політик зберігання цих сервісів і налаштувань пристрою або облікового запису.",
          ],
        },
        {
          title: "16. Безпека",
          paragraphs: [
            "SafeTube налаштовано на використання захищених HTTPS-з'єднань і не дозволяє незашифрований HTTP-трафік.",
            "Жодна система не може гарантувати абсолютну безпеку, але ми прагнемо мінімізувати обсяг даних, які обробляє SafeTube безпосередньо.",
          ],
        },
        {
          title: "17. Конфіденційність дітей",
          paragraphs: [
            "SafeTube призначено для широкої аудиторії і не розроблялося спеціально для дітей молодше 13 років. Діти повинні користуватися відеосервісами лише за участі та під наглядом батьків або законних опікунів там, де це вимагається законом.",
            "SafeTube свідомо не збирає персональні дані дітей через власні механізми.",
          ],
        },
        {
          title: "18. Права користувача",
          paragraphs: [
            "Оскільки SafeTube не веде облікових записів користувачів і не підтримує власну базу персональних даних, ми можемо не мати персональних даних, які можна отримати або видалити за запитом.",
            "Ви можете видалити локально збережені дані SafeTube через налаштування Android або деінсталяцію застосунку. Дані облікового запису Google і YouTube можна керувати через відповідні інструменти конфіденційності Google та YouTube.",
            "Щодо інформації, яку ви добровільно надіслали на email підтримки, ви можете звернутися до нас з проханням про доступ, виправлення або видалення там, де це застосовно.",
          ],
        },
        {
          title: "19. Зміни до політики",
          paragraphs: [
            "Ми можемо оновлювати цю Політику конфіденційності. Нова редакція буде опублікована на цій сторінці з оновленою датою набрання чинності.",
          ],
        },
        {
          title: "20. Контактна інформація",
          paragraphs: [
            "Розробник: Назар Марчук",
            "Email: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Privacy%20Request\">safetubeua@gmail.com</a>",
            "Тема листа: Запит щодо конфіденційності SafeTube",
          ],
        },
      ],
    },
    termsPage: {
      title: "Умови використання",
      sections: [
        {
          title: "1. Прийняття умов",
          paragraphs: [
            "Користуючись SafeTube, ви погоджуєтеся з цими Умовами використання. Якщо ви не погоджуєтеся, не використовуйте застосунок.",
          ],
        },
        {
          title: "2. Опис SafeTube",
          paragraphs: [
            "SafeTube надає інтерфейс для перегляду відеоконтенту через WebView та містить локальні функції фільтрації контенту, обробки Shorts і допоміжні функції пошуку.",
          ],
        },
        {
          title: "3. Shorts у головній стрічці",
          paragraphs: [
            "SafeTube приховує блоки Shorts у головній стрічці рекомендацій YouTube, щоб зробити перегляд менш відволікаючим і зручнішим для користувача.",
            "Це не вимикає функцію Shorts: вкладка «Shorts» і прямі посилання на Shorts продовжують працювати без змін. Приховування стосується виключно рекомендацій на головній сторінці.",
          ],
        },
        {
          title: "4. Незалежний статус застосунку",
          paragraphs: [
            "SafeTube є незалежним застосунком і не є офіційним продуктом Google LLC або YouTube. Він не пов'язаний, не підтримується та не схвалений Google LLC. YouTube є торговельною маркою Google LLC.",
          ],
        },
        {
          title: "5. Реклама та монетизація",
          paragraphs: [
            "SafeTube не блокує, не приховує і не пропускає рекламу YouTube. Застосунок не використовує блокувальники реклами та не обходить платні функції, технічні обмеження або механізми монетизації сторонніх сервісів.",
          ],
        },
        {
          title: "6. Право на використання",
          paragraphs: [
            "Користувачу надається обмежене, невиключне, відкличне право використовувати SafeTube лише відповідно до цих Умов.",
          ],
        },
        {
          title: "7. Дозволене використання",
          paragraphs: [
            "Ви можете використовувати SafeTube для особистого перегляду відеоконтенту відповідно до чинного законодавства та умов сторонніх сервісів.",
          ],
        },
        {
          title: "8. Заборонене використання",
          paragraphs: [
            "Заборонено використовувати SafeTube для порушення законів, зловживання роботою застосунку, обходу технічних обмежень або порушення прав третіх осіб.",
          ],
        },
        {
          title: "9. Автоматична фільтрація та можливі помилки",
          paragraphs: [
            "Рішення фільтрації автоматизовані і можуть бути неточними. SafeTube не гарантує повне приховування або пропуск усього небажаного контенту.",
          ],
        },
        {
          title: "10. Сторонній контент і сторонні сервіси",
          paragraphs: [
            "Увесь відеоконтент, який відображається через SafeTube, надається сторонніми сервісами (зокрема YouTube). SafeTube не створює, не редагує та не контролює цей контент.",
            "Зовнішні посилання (email, підтримка розробника) відкриваються лише за вашим вибором.",
          ],
        },
        {
          title: "11. Інтелектуальна власність",
          paragraphs: [
            "SafeTube, його дизайн і код належать розробникам SafeTube, якщо не зазначено інше. Торгові марки третіх осіб належать їхнім власникам.",
          ],
        },
        {
          title: "12. Відсутність гарантії безперервної роботи",
          paragraphs: [
            "SafeTube надається «як є». Ми не гарантуємо безперервну роботу застосунку, доступність сторонніх сервісів або відсутність помилок під час роботи функцій фільтрації.",
          ],
        },
        {
          title: "13. Обмеження відповідальності",
          paragraphs: [
            "У межах, дозволених чинним законодавством, розробники SafeTube не несуть відповідальності за будь-які непрямі, випадкові, спеціальні або похідні збитки, пов'язані з використанням або неможливістю використання застосунку.",
          ],
        },
        {
          title: "14. Зміни функціональності",
          paragraphs: [
            "Ми можемо змінювати, додавати або прибирати функції SafeTube без попереднього повідомлення.",
          ],
        },
        {
          title: "15. Припинення підтримки",
          paragraphs: [
            "Ми можемо припинити підтримку або публікацію SafeTube у будь-який час.",
          ],
        },
        {
          title: "16. Зміни до умов",
          paragraphs: [
            "Ми можемо оновлювати ці Умови використання. Оновлена редакція набирає чинності з моменту її публікації на сайті SafeTube.",
            "Актуальна версія завжди доступна на <a href=\"https://safetube.dev/terms.html\">safetube.dev/terms.html</a>.",
          ],
        },
        {
          title: "17. Контактна інформація",
          paragraphs: [
            "Email: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Support\">safetubeua@gmail.com</a>",
            "Вебсайт: <a href=\"https://safetube.dev\">safetube.dev</a>",
          ],
        },
      ],
    },
    notFound: {
      title: "Сторінку не знайдено",
      text: "На жаль, запитана адреса не існує.",
      cta: "На головну",
    },
  },
  en: {
    meta: {
      indexTitle: "SafeTube — more Ukrainian content, fewer unwanted recommendations",
      indexDescription:
        "SafeTube is an independent Android app for a more comfortable video experience with local filtering of Russian-language videos and Shorts.",
      privacyTitle: "Privacy Policy — SafeTube",
      privacyDescription:
        "Learn how SafeTube handles data on your device, which permissions it uses, and how it interacts with YouTube content.",
      termsTitle: "Terms of Use — SafeTube",
      termsDescription:
        "Terms of use for the independent SafeTube Android app for browsing video content.",
      contactTitle: "Contact — SafeTube",
      contactDescription:
        "Contact SafeTube support with questions, suggestions, or technical issue reports.",
      notFoundTitle: "Page not found — SafeTube",
      notFoundDescription: "The requested page does not exist on safetube.dev.",
    },
    a11y: {
      skipLink: "Skip to main content",
      mainNav: "Main navigation",
      mobileMenu: "Menu",
      mobileMenuClose: "Close menu",
      languageSwitcher: "Language switcher",
      languageUk: "Українська",
      languageEn: "English",
      logoAlt: "SafeTube logo",
      heroPhoneAlt: "SafeTube on Android: video feed screenshot with the SafeTube Panel button",
      faqToggle: "Expand answer",
      playStoreBadge: "Get SafeTube on Google Play",
    },
    navigation: {
      features: "Features",
      howItWorks: "How it works",
      privacy: "Privacy",
      faq: "FAQ",
      contact: "Contact",
      download: "Download",
      home: "Home",
    },
    hero: {
      title: "More Ukrainian content. Fewer unwanted recommendations.",
      description:
        "SafeTube helps hide Russian-language videos and Shorts while keeping video discovery simple and familiar.",
      ctaPrimary: "Get it on Google Play",
      ctaSecondary: "Learn more",
      comingSoon: "Coming soon on Google Play",
    },
    features: {
      title: "Features",
      subtitle: "Local filtering that helps you focus on content that matters to you.",
      disclaimer:
        "Automatic language detection may occasionally be inaccurate, especially for short titles, mixed-language content, or videos with limited textual information.",
      adNotice:
        "SafeTube does not block YouTube ads. Ad placements are displayed according to how YouTube operates. The app does not use ad blockers and does not bypass monetization mechanisms.",
      items: [
        {
          title: "Video filtering",
          text: "SafeTube analyzes titles, language markers, and available video metadata to hide content identified as Russian-language.",
        },
        {
          title: "Cleaner Shorts feed",
          text: "Unwanted Shorts can be skipped automatically so you spend less time swiping past content you do not want.",
        },
        {
          title: "Ukrainian-focused search",
          text: "The app may translate Russian search queries and refine results to improve the chances of Ukrainian-language videos.",
        },
        {
          title: "Feedback",
          text: "Use the SafeTube Panel to report incorrect filtering, ask questions, or suggest improvements.",
        },
        {
          title: "Privacy-focused design",
          text: "Core filtering runs locally on your device. The app does not include advertising or analytics SDKs.",
        },
        {
          title: "Familiar viewing experience",
          text: "The interface is built around familiar mobile video browsing so filtering stays out of your way.",
        },
      ],
    },
    howItWorks: {
      title: "How it works",
      subtitle: "Three simple steps without changing third-party platform algorithms.",
      steps: [
        {
          title: "Open video content",
          text: "Browse the mobile video service through SafeTube just as you normally would.",
        },
        {
          title: "Analyze language signals",
          text: "The app checks titles, dictionaries, on-device models, and other available signals locally.",
        },
        {
          title: "Filter locally",
          text: "Content identified as unwanted is hidden or skipped according to the app's rules.",
        },
      ],
      note: "SafeTube does not modify third-party platform algorithms or control the content they provide. The app filters content made available to the user.",
    },
    privacySection: {
      title: "Privacy",
      text: "SafeTube aims to minimize personal data processing by the developer. Core filtering runs on your device. Full details about permissions, WebView usage, voice search, ML Kit, and third-party services are in the Privacy Policy.",
      cta: "Read the Privacy Policy",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "What does SafeTube do?",
          answer:
            "SafeTube is an independent Android app that helps you browse video content through a WebView and locally hide or skip Russian-language videos and Shorts while improving Ukrainian-language search results.",
        },
        {
          question: "Is SafeTube an official YouTube app?",
          answer:
            "No. SafeTube is an independent application and is not affiliated with, endorsed by, or sponsored by Google LLC or YouTube. YouTube is a trademark of Google LLC.",
        },
        {
          question: "Does the filter guarantee 100% accuracy?",
          answer:
            "No. Automatic language detection can be wrong, especially for short titles, mixed-language content, or videos with limited text. SafeTube does not guarantee complete removal of any content.",
        },
        {
          question: "Does SafeTube change YouTube recommendations?",
          answer:
            "No. SafeTube does not change YouTube's algorithms. It locally hides or skips individual interface elements on your device based on available language signals.",
        },
        {
          question: "Which permissions does the app use?",
          answer:
            "INTERNET — to load video content; RECORD_AUDIO — for voice search when you choose it. Microphone access is requested at runtime, not at install time.",
        },
        {
          question: "Does SafeTube collect personal data?",
          answer:
            "SafeTube does not require an account, includes no developer-owned advertising or analytics SDKs, and does not send data to developer-operated server infrastructure. Core filtering runs locally on your device. YouTube WebView interactions, voice search through system services, and Google ML Kit may process data under Google's policies.",
        },
        {
          question: "How can I report a problem?",
          answer:
            "Email safetubeua@gmail.com or use the Feedback section in the SafeTube Panel inside the app.",
        },
        {
          question: "Where can I download SafeTube?",
          answer:
            "After publication, the app will be available on Google Play. Until then, this site shows a Coming soon on Google Play status.",
        },
      ],
    },
    contact: {
      title: "Contact",
      intro: "Contact us with questions, suggestions, or reports about technical issues.",
      supportLabel: "Support email",
      cta: "Contact support",
      emailSubject: "SafeTube Support",
    },
    footer: {
      copyright: "© 2026 SafeTube",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      contact: "Contact",
      disclaimer:
        "SafeTube is an independent application and is not affiliated with, endorsed by, or sponsored by Google LLC or YouTube. YouTube is a trademark of Google LLC.",
      madeIn: "Developed in Ukraine",
    },
    legal: {
      effectiveDate: "Effective date: July 31, 2026",
      lastUpdated: "Last updated: July 31, 2026",
    },
    privacyPage: {
      title: "Privacy Policy",
      sections: [
        {
          title: "1. General information",
          paragraphs: [
            "SafeTube (\"we\", \"the app\") is an independent Android application for browsing video content with local filtering features. This Privacy Policy explains what data is processed when you use the app and visit the <a href=\"https://safetube.dev\">safetube.dev</a> website.",
            "This Privacy Policy applies when you use the SafeTube application or visit <a href=\"https://safetube.dev\">safetube.dev</a>.",
          ],
        },
        {
          title: "2. Who is responsible for the app",
          paragraphs: [
            "SafeTube is developed and maintained by Nazar Marchuk, an independent developer based in Ukraine.",
            "For privacy and data-processing questions, contact: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Privacy%20Request\">safetubeua@gmail.com</a>.",
          ],
        },
        {
          title: "3. Data processed by SafeTube",
          paragraphs: [
            "SafeTube does not require a SafeTube account and, in the current version, does not operate its own server infrastructure for collecting personal data.",
            "SafeTube locally processes video titles, channel names, search queries, language indicators, video identifiers, page URLs, available text names of captions and audio tracks, and interface metadata visible within the embedded browsing interface. This processing is used to determine whether content should be displayed, hidden, blurred, or skipped.",
            "SafeTube does not sell this data and does not use it to build advertising profiles.",
          ],
        },
        {
          title: "4. Shorts on the home feed",
          paragraphs: [
            "SafeTube locally hides Shorts blocks in YouTube's main recommendation feed to make browsing less distracting and more convenient. To identify such blocks, the app analyzes interface metadata available in the embedded view exclusively on your device.",
            "This does not disable Shorts: the Shorts tab and direct Shorts links continue to work unchanged. Hiding applies exclusively to recommendations on the home page.",
          ],
        },
        {
          title: "5. Data you provide",
          paragraphs: [
            "If you email safetubeua@gmail.com or open external links (such as optional developer support), you decide what information to share.",
            "SafeTube does not automatically collect that information through its own server infrastructure. The current app version does not include its own API, server-side analytics, Firebase Analytics, Crashlytics, or Sentry.",
          ],
        },
        {
          title: "6. Technical data and caching",
          paragraphs: [
            "SafeTube may temporarily cache content classification results in application memory to improve performance. These temporary filter decisions are not uploaded to a SafeTube-operated server.",
            "The application, Android System WebView, Google Play services, and ML Kit may also store technical files locally, including WebView cache, cookies, local storage, downloaded language models, and application configuration data.",
            "SafeTube does not allow automatic backup of app data through Android backup features.",
          ],
        },
        {
          title: "7. Voice search and microphone access",
          paragraphs: [
            "When you activate voice search, SafeTube requests access to the microphone to capture your spoken query.",
            "Speech recognition may be provided by Android, Google, or another speech-recognition service configured on your device. Depending on the selected service and device settings, audio or recognized text may be transmitted to that service for processing.",
            "SafeTube does not itself record, store, or transmit microphone recordings to the developer's servers. Voice query processing may be performed by the speech-recognition service configured on the user's device. After recognition, the resulting text may be processed locally by SafeTube and translated before being submitted as a search query.",
          ],
        },
        {
          title: "8. Google ML Kit and third-party SDKs",
          paragraphs: [
            "SafeTube uses Google ML Kit Translation API with on-device translation for search query translation. Text translation is performed on the device after the required language models have been downloaded.",
            "Google Play services or the ML Kit SDK may process limited app, device, installation, performance, or diagnostic information as described in <a href=\"https://developers.google.com/ml-kit/android-data-disclosure\" target=\"_blank\" rel=\"noopener noreferrer\">Google's ML Kit data disclosure documentation</a>. SafeTube does not use this information to build advertising profiles.",
          ],
        },
        {
          title: "9. YouTube and WebView",
          paragraphs: [
            "When YouTube is loaded inside SafeTube's WebView, Google and YouTube may receive and process your IP address, device and browser information, cookies, online identifiers and other technical identifiers, account information, search queries, viewing activity, and interactions with YouTube content.",
            "This processing is performed by Google and YouTube under the <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">Google Privacy Policy</a>, <a href=\"https://www.youtube.com/t/terms\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Terms of Service</a>, and your account settings. SafeTube does not control YouTube's servers, advertising systems, account data, or recommendation algorithms.",
            "SafeTube does not control the display or personalization of YouTube ads. This is determined by the third-party service itself in accordance with its policies.",
            "SafeTube does not modify YouTube's server-side algorithms; it only changes how available interface content is displayed locally.",
          ],
        },
        {
          title: "10. Local storage",
          paragraphs: [
            "SafeTube does not create a user profile or maintain its own account database. Application settings and temporary technical data may be stored locally on the device.",
            "The WebView may use DOM storage, cookies, and YouTube local storage according to normal website behavior.",
          ],
        },
        {
          title: "11. Website cookies and local storage",
          paragraphs: [
            "The safetube.dev website stores only your language choice in localStorage (safetube_language key).",
            "This website does not use ad trackers, Meta Pixel, or Google Analytics.",
          ],
        },
        {
          title: "12. Analytics",
          paragraphs: [
            "SafeTube does not integrate analytics or marketing SDKs for the purpose of tracking user behavior by the SafeTube developer.",
            "Certain third-party components, including Google Play services and ML Kit, may process technical and diagnostic data under their own documentation, as described in Section 8.",
          ],
        },
        {
          title: "13. Advertising",
          paragraphs: [
            "SafeTube does not show developer-owned advertising and includes no ad SDKs.",
            "Advertising shown by YouTube inside the WebView is governed by YouTube policies.",
          ],
        },
        {
          title: "14. Data sharing with third parties",
          paragraphs: [
            "SafeTube does not sell user personal data.",
            "Data may be processed by Google, YouTube, Google Play services, and ML Kit during content browsing, voice search, query translation, and embedded web content use, in accordance with those services' policies.",
          ],
        },
        {
          title: "15. Data retention and deletion",
          paragraphs: [
            "Temporary filter caches are kept in application memory while the app is running.",
            "Uninstalling SafeTube normally removes data stored in the app's private storage. Some data managed separately by Android System WebView, Google Play services, Google, or YouTube may remain subject to those services' retention policies and the user's device or account settings.",
          ],
        },
        {
          title: "16. Security",
          paragraphs: [
            "SafeTube is configured to use secure HTTPS connections and does not allow unencrypted HTTP traffic.",
            "No system can guarantee absolute security, but we aim to minimize the amount of data processed directly by SafeTube.",
          ],
        },
        {
          title: "17. Children's privacy",
          paragraphs: [
            "SafeTube is intended for a general audience and is not specifically designed or marketed for children under 13. Children should use video services only with the involvement and supervision of a parent or legal guardian where required.",
            "SafeTube does not knowingly collect children's personal data through its own mechanisms.",
          ],
        },
        {
          title: "18. Your rights",
          paragraphs: [
            "Because SafeTube does not maintain user accounts or a personal-data database, we may not possess personal data that can be retrieved or deleted in response to a request.",
            "You may remove SafeTube's locally stored application data through Android settings or by uninstalling the app. You can manage Google and YouTube account data through the relevant Google account and YouTube privacy controls.",
            "For information voluntarily sent to our support email, you may contact us to request access, correction, or deletion where applicable.",
          ],
        },
        {
          title: "19. Changes to this policy",
          paragraphs: [
            "We may update this Privacy Policy. The revised version will be published on this page with an updated effective date.",
          ],
        },
        {
          title: "20. Contact information",
          paragraphs: [
            "Developer: Nazar Marchuk",
            "Email: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Privacy%20Request\">safetubeua@gmail.com</a>",
            "Subject line: SafeTube Privacy Request",
          ],
        },
      ],
    },
    termsPage: {
      title: "Terms of Use",
      sections: [
        {
          title: "1. Acceptance of terms",
          paragraphs: [
            "By using SafeTube, you agree to these Terms of Use. If you do not agree, do not use the app.",
          ],
        },
        {
          title: "2. Description of SafeTube",
          paragraphs: [
            "SafeTube provides an interface for browsing video content through a WebView and includes local content filtering features, Shorts handling, and auxiliary search features.",
          ],
        },
        {
          title: "3. Shorts on the home feed",
          paragraphs: [
            "SafeTube hides Shorts blocks in YouTube's main recommendation feed to make browsing less distracting and more convenient.",
            "This does not disable Shorts: the Shorts tab and direct Shorts links continue to work unchanged. Hiding applies exclusively to recommendations on the home page.",
          ],
        },
        {
          title: "4. Independent app status",
          paragraphs: [
            "SafeTube is an independent application and is not an official product of Google LLC or YouTube. It is not affiliated with, endorsed by, or sponsored by Google LLC. YouTube is a trademark of Google LLC.",
          ],
        },
        {
          title: "5. Advertising and monetization",
          paragraphs: [
            "SafeTube does not block, hide, or skip YouTube ads. The app does not use ad blockers and does not bypass paid features, technical restrictions, or monetization mechanisms of third-party services.",
          ],
        },
        {
          title: "6. Right to use",
          paragraphs: [
            "You are granted a limited, non-exclusive, revocable right to use SafeTube only in accordance with these Terms.",
          ],
        },
        {
          title: "7. Permitted use",
          paragraphs: [
            "You may use SafeTube for personal video browsing in compliance with applicable laws and third-party service terms.",
          ],
        },
        {
          title: "8. Prohibited use",
          paragraphs: [
            "You may not use SafeTube to break laws, misuse the app, bypass technical limits, or infringe third-party rights.",
          ],
        },
        {
          title: "9. Automated filtering and possible errors",
          paragraphs: [
            "Filtering decisions are automated and may be inaccurate. SafeTube does not guarantee complete hiding or skipping of all unwanted content.",
          ],
        },
        {
          title: "10. Third-party content and services",
          paragraphs: [
            "All video content displayed through SafeTube is provided by third-party services (including YouTube). SafeTube does not create, edit, or control that content.",
            "External links (email, developer support) open only when you choose them.",
          ],
        },
        {
          title: "11. Intellectual property",
          paragraphs: [
            "SafeTube, its design, and code belong to the SafeTube developers unless otherwise stated. Third-party trademarks belong to their owners.",
          ],
        },
        {
          title: "12. No uptime guarantee",
          paragraphs: [
            "SafeTube is provided \"as is\". We do not guarantee uninterrupted app operation, availability of third-party services, or error-free filtering features.",
          ],
        },
        {
          title: "13. Limitation of liability",
          paragraphs: [
            "To the extent permitted by applicable law, the developers of SafeTube are not liable for any indirect, incidental, special, or consequential damages related to the use of or inability to use the app.",
          ],
        },
        {
          title: "14. Changes to functionality",
          paragraphs: [
            "We may change, add, or remove SafeTube features without prior notice.",
          ],
        },
        {
          title: "15. End of support",
          paragraphs: [
            "We may stop supporting or distributing SafeTube at any time.",
          ],
        },
        {
          title: "16. Changes to these terms",
          paragraphs: [
            "We may update these Terms of Use. The updated version takes effect when it is published on the SafeTube website.",
            "The current version is always available at <a href=\"https://safetube.dev/terms.html\">safetube.dev/terms.html</a>.",
          ],
        },
        {
          title: "17. Contact information",
          paragraphs: [
            "Email: <a href=\"mailto:safetubeua@gmail.com?subject=SafeTube%20Support\">safetubeua@gmail.com</a>",
            "Website: <a href=\"https://safetube.dev\">safetube.dev</a>",
          ],
        },
      ],
    },
    notFound: {
      title: "Page not found",
      text: "Sorry, the address you requested does not exist.",
      cta: "Back to home",
    },
  },
};

function getNestedValue(object, path) {
  return path.split(".").reduce(function (current, key) {
    if (current == null) return undefined;
    return current[key];
  }, object);
}

function detectBrowserLanguage() {
  var preferred = navigator.languages && navigator.languages.length
    ? Array.prototype.slice.call(navigator.languages)
    : [navigator.language || "en"];

  for (var i = 0; i < preferred.length; i += 1) {
    var code = String(preferred[i] || "").toLowerCase();
    if (code.indexOf("uk") === 0 || code.indexOf("ru") === 0) {
      return "uk";
    }
  }
  return "en";
}

function getStoredLanguage() {
  try {
    var stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === "uk" || stored === "en") {
      return stored;
    }
  } catch (error) {
    return null;
  }
  return null;
}

function resolveLanguage(explicitLanguage) {
  if (explicitLanguage === "uk" || explicitLanguage === "en") {
    return explicitLanguage;
  }
  return getStoredLanguage() || detectBrowserLanguage();
}

function applyTranslations(language, pageKey) {
  var lang = resolveLanguage(language);
  var bundle = translations[lang];
  if (!bundle) {
    lang = "en";
    bundle = translations.en;
  }

  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);

  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (node) {
    var key = node.getAttribute("data-i18n");
    var value = getNestedValue(bundle, key);
    if (typeof value === "string") {
      node.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
    var key = node.getAttribute("data-i18n-placeholder");
    var value = getNestedValue(bundle, key);
    if (typeof value === "string") {
      node.setAttribute("placeholder", value);
    }
  });

  document.querySelectorAll("[data-i18n-alt]").forEach(function (node) {
    var key = node.getAttribute("data-i18n-alt");
    var value = getNestedValue(bundle, key);
    if (typeof value === "string") {
      node.setAttribute("alt", value);
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
    var key = node.getAttribute("data-i18n-aria");
    var value = getNestedValue(bundle, key);
    if (typeof value === "string") {
      node.setAttribute("aria-label", value);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(function (node) {
    var key = node.getAttribute("data-i18n-title");
    var value = getNestedValue(bundle, key);
    if (typeof value === "string") {
      node.setAttribute("title", value);
    }
  });

  if (pageKey && bundle.meta && bundle.meta[pageKey + "Title"]) {
    document.title = bundle.meta[pageKey + "Title"];
  }

  var descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta && pageKey && bundle.meta && bundle.meta[pageKey + "Description"]) {
    descriptionMeta.setAttribute("content", bundle.meta[pageKey + "Description"]);
  }

  document.querySelectorAll(".lang-switch__btn").forEach(function (button) {
    var isActive = button.getAttribute("data-lang") === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", isActive ? "true" : "false");
  });

  document.documentElement.setAttribute("data-i18n-ready", "true");
  return lang;
}

function renderFeatureCards(language) {
  var container = document.getElementById("features-grid");
  if (!container) return;

  var items = translations[language].features.items;
  container.innerHTML = items
    .map(function (item, index) {
      return (
        '<article class="feature-card">' +
        '<div class="feature-card__icon" aria-hidden="true">' +
        String(index + 1) +
        "</div>" +
        "<h3>" +
        item.title +
        "</h3>" +
        "<p>" +
        item.text +
        "</p>" +
        "</article>"
      );
    })
    .join("");
}

function renderHowItWorks(language) {
  var container = document.getElementById("steps-grid");
  if (!container) return;

  var steps = translations[language].howItWorks.steps;
  container.innerHTML = steps
    .map(function (step, index) {
      return (
        '<article class="step-card">' +
        '<div class="step-card__number" aria-hidden="true">' +
        String(index + 1) +
        "</div>" +
        "<h3>" +
        step.title +
        "</h3>" +
        "<p>" +
        step.text +
        "</p>" +
        "</article>"
      );
    })
    .join("");
}

function renderFaq(language) {
  var container = document.getElementById("faq-list");
  if (!container) return;

  var items = translations[language].faq.items;
  container.innerHTML = items
    .map(function (item, index) {
      var panelId = "faq-panel-" + index;
      var buttonId = "faq-button-" + index;
      return (
        '<div class="faq-item">' +
        '<h3 class="faq-item__heading">' +
        '<button id="' +
        buttonId +
        '" class="faq-item__trigger" type="button" aria-expanded="false" aria-controls="' +
        panelId +
        '">' +
        '<span>' +
        item.question +
        "</span>" +
        '<span class="faq-item__icon" aria-hidden="true"></span>' +
        "</button>" +
        "</h3>" +
        '<div id="' +
        panelId +
        '" class="faq-item__panel" role="region" aria-labelledby="' +
        buttonId +
        '" hidden>' +
        "<p>" +
        item.answer +
        "</p>" +
        "</div>" +
        "</div>"
      );
    })
    .join("");
}

function renderLegalSections(language, sectionKey, containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  var sections = translations[language][sectionKey].sections;
  container.innerHTML = sections
    .map(function (section) {
      var paragraphs = section.paragraphs
        .map(function (paragraph) {
          return "        <p>" + paragraph + "</p>";
        })
        .join("\n");
      return (
        "\n      <section class=\"legal-section\">\n" +
        "        <h2>" +
        section.title +
        "</h2>\n" +
        paragraphs +
        "\n      </section>"
      );
    })
    .join("\n");
}

function updatePlayStoreLinks(language) {
  var isPlaceholder = GOOGLE_PLAY_URL === "GOOGLE_PLAY_URL_PLACEHOLDER";
  var label = isPlaceholder
    ? translations[language].hero.comingSoon
    : translations[language].hero.ctaPrimary;

  document.querySelectorAll("[data-play-store]").forEach(function (link) {
    if (isPlaceholder) {
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      link.removeAttribute("href");
      link.setAttribute("role", "link");
    } else {
      link.setAttribute("href", GOOGLE_PLAY_URL);
      link.setAttribute("aria-disabled", "false");
      link.classList.remove("is-disabled");
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
    var textNode = link.querySelector("[data-i18n='hero.ctaPrimary']");
    if (textNode) {
      textNode.textContent = label;
    }
    if (link.hasAttribute("data-play-store-label")) {
      link.textContent = label;
    }
  });
}

function buildJsonLd(language) {
  var script = document.getElementById("json-ld-app");
  if (!script) return;

  var isPlaceholder = GOOGLE_PLAY_URL === "GOOGLE_PLAY_URL_PLACEHOLDER";
  var payload = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: APP_FACTS.name,
    operatingSystem: "Android",
    applicationCategory: "MultimediaApplication",
    description: translations[language].meta.indexDescription,
    url: APP_FACTS.siteUrl,
    softwareVersion: APP_FACTS.version,
    inLanguage: [language === "uk" ? "uk-UA" : "en-US"],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: "SafeTube",
      url: APP_FACTS.siteUrl,
    },
  };

  if (!isPlaceholder) {
    payload.downloadUrl = GOOGLE_PLAY_URL;
  }

  script.textContent = JSON.stringify(payload);
}
