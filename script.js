document.addEventListener("DOMContentLoaded", () => {
    const SERVICES = [
        {
            title: "Отделение фотоателье и приютов",
            subtitle: "Найдите ближайшие к вам фотоателье и приюты",
            index: 1,
            color: "#92785B"
        },
        {
            title: "Получение фотографий",
            subtitle: "Получайте фотографии в любом отделении нашей компании",
            index: 2,
            color: "#EDD7BF"
        },
        {
            title: "Сфотографировать любимца",
            subtitle: "Приводите своего питомца для фотосесcии",
            index: 3,
            color: "#DCBD95"
        },
        {
            title: "Обработать фотографии",
            subtitle: "Приносите фотографии своих любимцев и делайте их ещё лучше",
            index: 4,
            color: "#C9A58B"
        }
    ];



    const CARDS = {
        all: [
            {
                title: "Милые котики",
                subtitle: "Смешные фото бесплатно",
                image: "assets/main1.png"
            },
            {
                title: "Печать фото",
                subtitle: "Напечатаем снимки за 0 ₽",
                image: "assets/main1.png"
            },
            {
                title: "Фотосессии",
                subtitle: "Кадры для ваших питомцев",
                image: "assets/main1.png"
            },
            {
                title: "Волонтерство",
                subtitle: "Запишитесь на добрые дела",
                image: "assets/main1.png"
            },
            {
                title: "Кото-календари",
                subtitle: "Подарки для всей семьи",
                image: "assets/main1.png"
            },
            {
                title: "Клуб любителей",
                subtitle: "Общение и ценные советы",
                image: "assets/main1.png"
            },
            {
                title: "Помощь приютам",
                subtitle: "Сбор корма и теплых вещей",
                image: "assets/main1.png"
            },
            {
                title: "Детские мастер-классы",
                subtitle: "Учим заботе о животных",
                image: "assets/main1.png"
            }
        ],
        small: [
            {
                title: "Контент для соцсетей",
                subtitle: "Вирусные фото с котиками",
                image: "assets/main1.png"
            },
            {
                title: "Акции под ключ",
                subtitle: "Печать брендированных фото",
                image: "assets/main1.png"
            },
            {
                title: "Съемка товаров",
                subtitle: "Ваш продукт вместе с питомцем",
                image: "assets/main1.png"
            },
            {
                title: "Локальный маркетинг",
                subtitle: "Организация добрых акций",
                image: "assets/main1.png"
            },
            {
                title: "Карты лояльности",
                subtitle: "Кото-дизайн для клиентов",
                image: "assets/main1.png"
            },
            {
                title: "Инфоповоды",
                subtitle: "Готовые идеи для рекламы",
                image: "assets/main1.png"
            },
            {
                title: "Коллаборации",
                subtitle: "Совместные благотворительные дни",
                image: "assets/main1.png"
            },
            {
                title: "PR без бюджета",
                subtitle: "Привлечение внимания СМИ",
                image: "assets/main1.png"
            },
        ],
        hug: [
            {
                title: "ESG-стратегия",
                subtitle: "Системная помощь приютам",
                image: "assets/main1.png"
            },
            {
                title: "Корпоративное волонтерство",
                subtitle: "Тимбилдинги на добрых делах",
                image: "assets/main1.png"
            },
            {
                title: "Дни питомцев в офисе",
                subtitle: "Масштабные выездные фотосессии",
                image: "assets/main1.png"
            },
            {
                title: "Массовая печать",
                subtitle: "Полиграфия для промо-кампаний",
                image: "assets/main1.png"
            },
            {
                title: "Глобальный спонсоринг",
                subtitle: "Финансирование фестивалей животных",
                image: "assets/main1.png"
            },
            {
                title: "Имиджевая реклама",
                subtitle: "Интеграция котиков в брендбук",
                image: "assets/main1.png"
            },
            {
                title: "Программы лояльности",
                subtitle: "Эксклюзивный мерч для экосистемы",
                image: "assets/main1.png"
            },
            {
                title: "Социальный PR",
                subtitle: "Освещение КСО в федеральных СМИ",
                image: "assets/main1.png"
            },
        ]
    };

    let divCards;
    if(window.innerWidth > 1024){
        divCards = document.querySelector('[data-test="cards-desktop"]');
    }
    else{
        divCards = document.querySelector('[data-test="cards-phone"]');
    }
    const cards = [...divCards.children];
    const divButtons = document.querySelector('[data-test="buttons"]');
    const buttons = [...divButtons.children];
    const smallCompany = document.querySelector('[data-test="smallCompany"]');
    const hugCompany = document.querySelector('[data-test="hugCompany"]');
    const more = document.querySelector('[data-test="more"]');
    const clone = more.cloneNode(true);

    divCards.innerHTML = "";
    const cardsType = CARDS["all"];
    create(cardsType);
    if(window.innerWidth < 1025){
        divCards.appendChild(more);
    }


    buttons.forEach(button => {
        button.addEventListener("click", () => {
            buttons.forEach(button => {
                button.classList.remove("active");
            });
            button.classList.add("active");
            divCards.innerHTML = "";
            const type = button.dataset.test;
            if(type == "hug"){
                hugCompany.style.display = "block";
                smallCompany.style.display = "none";
            }
            else if(type == "small"){
                hugCompany.style.display = "none";
                smallCompany.style.display = "block";
            }
            else{
                hugCompany.style.display = "none";
                smallCompany.style.display = "none";
            }
            const cardsType = CARDS[type];
            create(cardsType);
            if(window.innerWidth < 1025){
                divCards.appendChild(more);
            }
        });
    });



    const buttonOffline = document.querySelector('[data-test="button-offline"]');
    const buttonOnline = document.querySelector('[data-test="button-online"]');
    const offline = document.querySelectorAll('[data-test="offline"]');
    const online = document.querySelectorAll('[data-test="online"]');
    
    buttonOffline.addEventListener("click", () => {
        buttonOffline.classList.remove("notActive");
        buttonOnline.classList.remove("active");
        buttonOnline.classList.add("notActive");
        buttonOffline.classList.add("active");
        offline.forEach(element => {
            element.classList.remove("notActive");
        });
        online.forEach(element => {
            element.classList.add("notActive");
        });
    });
    buttonOnline.addEventListener("click", () => {
        buttonOnline.classList.remove("notActive");
        buttonOffline.classList.remove("active");
        buttonOffline.classList.add("notActive");
        buttonOnline.classList.add("active");
        offline.forEach(element => {
            element.classList.add("notActive");
        });
        online.forEach(element => {
            element.classList.remove("notActive");
        });
    });



    const service = document.querySelector('[data-test="service"]');
    const divServices = document.querySelector('[data-test="services"]');
    SERVICES.forEach(element => {
        const newService = document.createElement('div');
        newService.classList.add('second');
        newService.classList.add('divInGrid');
        newService.classList.add(`service${element.index}`);
        newService.style.backgroundColor = element.color;
        const title = document.createElement('p');
        title.classList.add('title');
        const subtitle = document.createElement('p');
        subtitle.classList.add('subtitle');
        newService.appendChild(title);
        newService.appendChild(subtitle);
        title.textContent = element.title;
        subtitle.textContent = element.subtitle;
        divServices.appendChild(newService);
    });

    const bVolunteering = document.querySelector('[data-test="button-volunteering"]');
    const bAchievement = document.querySelector('[data-test="button-achievement"]');
    const volunteering = document.querySelectorAll('[data-test="volunteering"]');
    const achievement = document.querySelectorAll('[data-test="achievement"]');

    bVolunteering.addEventListener("click", () => {
        bAchievement.classList.remove("active");
        bVolunteering.classList.add("active");
        volunteering.forEach(element => {
            element.classList.remove("notActive");
        });
        achievement.forEach(element => {
            element.classList.add("notActive");
        });
    });
    bAchievement.addEventListener("click", () => {
        bVolunteering.classList.remove("active");
        bAchievement.classList.add("active");
        volunteering.forEach(element => {
            element.classList.add("notActive");
        });
        achievement.forEach(element => {
            element.classList.remove("notActive");
        });
    });


    function create(cardsType){
        cardsType.forEach(element => {
            const newCard = document.createElement('div');
            newCard.classList.add("card");
            const title = document.createElement('p')
            title.classList.add("title");
            const subtitle = document.createElement('p');
            subtitle.classList.add("subtitle");
            const image = document.createElement('img');
            const newDiv = document.createElement('div');
            if(window.innerWidth > 1024){
                newDiv.appendChild(title);
                newDiv.appendChild(subtitle);
                newDiv.classList.add("text");
                newCard.appendChild(newDiv);
                newCard.appendChild(image);
                subtitle.textContent = element.subtitle;
            }
            else{
                newDiv.appendChild(image);
                newDiv.classList.add("smallCard");
                newCard.appendChild(newDiv);
                newCard.appendChild(title);
            }
            title.textContent = element.title;
            image.src = element.image;
            divCards.appendChild(newCard);
        });
    };
});

