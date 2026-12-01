import type {Chunk,Example,OtherWordClass,StudyItem} from "./types.ts";

type RelationsMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"verb"|"chunk"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** Reviewed bounded senses; exact IDs, no runtime spelling inference. */
export const relationsMeanings:readonly RelationsMeaning[]=[
  {
    "key": "antipatico",
    "wordId": "general-vocabulary:adjective:antipatico",
    "lemma": "antipático",
    "partOfSpeech": "adjective",
    "ru": "Неприятный / неприветливый",
    "example": {
      "pt": "O colega foi antipático comigo.",
      "ru": "Коллега был со мной неприветлив."
    },
    "note": "Характеристика человека в выбранном контексте; формы согласуются по роду и числу.",
    "forms": "antipático / antipática — antipáticos / antipáticas"
  },
  {
    "key": "chato-boring",
    "wordId": "general-vocabulary:adjective:chato",
    "lemma": "chato",
    "partOfSpeech": "adjective",
    "ru": "Скучный",
    "example": {
      "pt": "O filme é chato.",
      "ru": "Фильм скучный."
    },
    "note": "Здесь вызывает скуку; отдельно от надоедливого поведения.",
    "forms": "chato / chata — chatos / chatas"
  },
  {
    "key": "chato-annoying",
    "wordId": "general-vocabulary:adjective:chato",
    "lemma": "chato",
    "partOfSpeech": "adjective",
    "ru": "Надоедливый",
    "example": {
      "pt": "Esse barulho é chato.",
      "ru": "Этот шум надоедливый."
    },
    "note": "Здесь раздражает или надоедает; отдельно от скучного фильма.",
    "forms": "chato / chata — chatos / chatas"
  },
  {
    "key": "educado",
    "wordId": "general-vocabulary:adjective:educado",
    "lemma": "educado",
    "partOfSpeech": "adjective",
    "ru": "Воспитанный / вежливый",
    "example": {
      "pt": "Ela é educada com toda a gente.",
      "ru": "Она вежлива со всеми."
    },
    "note": "Здесь хорошие манеры, не уровень образования.",
    "forms": "educado / educada — educados / educadas"
  },
  {
    "key": "engracado",
    "wordId": "general-vocabulary:adjective:engracado",
    "lemma": "engraçado",
    "partOfSpeech": "adjective",
    "ru": "Смешной / забавный",
    "example": {
      "pt": "Ele contou uma história engraçada.",
      "ru": "Он рассказал забавную историю."
    },
    "note": "Характеристика человека в выбранном контексте; формы согласуются по роду и числу.",
    "forms": "engraçado / engraçada — engraçados / engraçadas"
  },
  {
    "key": "estupido",
    "wordId": "general-vocabulary:adjective:estupido",
    "lemma": "estúpido",
    "partOfSpeech": "adjective",
    "ru": "Глупый",
    "example": {
      "pt": "Foi uma decisão estúpida.",
      "ru": "Это было глупое решение."
    },
    "note": "Резкая отрицательная оценка; в адрес человека может оскорбить. Пример относится к решению.",
    "forms": "estúpido / estúpida — estúpidos / estúpidas"
  },
  {
    "key": "gentil",
    "wordId": "general-vocabulary:adjective:gentil",
    "lemma": "gentil",
    "partOfSpeech": "adjective",
    "ru": "Любезный / добрый",
    "example": {
      "pt": "A vizinha foi gentil comigo.",
      "ru": "Соседка была со мной любезна."
    },
    "note": "Характеристика человека в выбранном контексте; формы согласуются по роду и числу.",
    "forms": "gentil — gentis"
  },
  {
    "key": "honesto",
    "wordId": "general-vocabulary:adjective:honesto",
    "lemma": "honesto",
    "partOfSpeech": "adjective",
    "ru": "Честный",
    "example": {
      "pt": "Ele é honesto com os amigos.",
      "ru": "Он честен с друзьями."
    },
    "note": "Характеристика человека в выбранном контексте; формы согласуются по роду и числу.",
    "forms": "honesto / honesta — honestos / honestas"
  },
  {
    "key": "jovem",
    "wordId": "general-vocabulary:adjective:jovem",
    "lemma": "jovem",
    "partOfSpeech": "adjective",
    "ru": "Молодой",
    "example": {
      "pt": "A professora é jovem.",
      "ru": "Учительница молодая."
    },
    "note": "Здесь прилагательное, одинаковое для обоих родов; существительное jovem — отдельное употребление.",
    "forms": "jovem — jovens"
  },
  {
    "key": "livre",
    "wordId": "general-vocabulary:adjective:livre",
    "lemma": "livre",
    "partOfSpeech": "adjective",
    "ru": "Свободный",
    "example": {
      "pt": "Tenho a tarde livre.",
      "ru": "Вторая половина дня у меня свободна."
    },
    "note": "Здесь свободный от дел, о времени: a tarde livre — свободная вторая половина дня.",
    "forms": "livre — livres"
  },
  {
    "key": "ocupado",
    "wordId": "general-vocabulary:adjective:ocupado",
    "lemma": "ocupado",
    "partOfSpeech": "adjective",
    "ru": "Занятой",
    "example": {
      "pt": "Estou ocupado com o trabalho.",
      "ru": "Я занят работой."
    },
    "note": "Здесь занятость делами; не занятое место.",
    "forms": "ocupado / ocupada — ocupados / ocupadas"
  },
  {
    "key": "serio",
    "wordId": "general-vocabulary:adjective:serio",
    "lemma": "sério",
    "partOfSpeech": "adjective",
    "ru": "Серьёзный",
    "example": {
      "pt": "Estamos a falar de um assunto sério.",
      "ru": "Мы говорим о серьёзном вопросе."
    },
    "note": "Характеристика человека в выбранном контексте; формы согласуются по роду и числу.",
    "forms": "sério / séria — sérios / sérias"
  },
  {
    "key": "alegria",
    "wordId": "general-vocabulary:noun:alegria",
    "lemma": "alegria",
    "partOfSpeech": "noun",
    "ru": "Радость",
    "example": {
      "pt": "Sinto alegria quando vejo os meus amigos.",
      "ru": "Я чувствую радость, когда вижу друзей."
    },
    "note": "Чувство радости; обычно единственное число, alegrias — отдельные радости.",
    "noun": {
      "article": "a",
      "plural": "alegrias",
      "pluralArticle": "as"
    }
  },
  {
    "key": "amor",
    "wordId": "general-vocabulary:noun:amor",
    "lemma": "amor",
    "partOfSpeech": "noun",
    "ru": "Любовь",
    "example": {
      "pt": "O amor pela família é importante para ela.",
      "ru": "Любовь к семье важна для неё."
    },
    "note": "Чувство любви; обычно единственное число, amores — отдельные привязанности.",
    "noun": {
      "article": "o",
      "plural": "amores",
      "pluralArticle": "os"
    }
  },
  {
    "key": "esperanca",
    "wordId": "general-vocabulary:noun:esperanca",
    "lemma": "esperança",
    "partOfSpeech": "noun",
    "ru": "Надежда",
    "example": {
      "pt": "Tenho esperança de voltar a vê-la.",
      "ru": "Я надеюсь снова её увидеть."
    },
    "note": "Esperança de + infinitivo. Esperanças — отдельные надежды или ожидания.",
    "noun": {
      "article": "a",
      "plural": "esperanças",
      "pluralArticle": "as"
    }
  },
  {
    "key": "esposa",
    "wordId": "general-vocabulary:noun:esposa",
    "lemma": "esposa",
    "partOfSpeech": "noun",
    "ru": "Жена",
    "example": {
      "pt": "A minha esposa chega amanhã.",
      "ru": "Моя жена приезжает завтра."
    },
    "note": "Сохраняем существительное с артиклем и множественным числом.",
    "noun": {
      "article": "a",
      "plural": "esposas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "felicidade",
    "wordId": "general-vocabulary:noun:felicidade",
    "lemma": "felicidade",
    "partOfSpeech": "noun",
    "ru": "Счастье",
    "example": {
      "pt": "Ela encontrou felicidade nas coisas simples.",
      "ru": "Она нашла счастье в простых вещах."
    },
    "note": "В выбранном значении обычно единственное число. Felicidades встречается в пожеланиях счастья.",
    "noun": {
      "article": "a",
      "plural": "felicidades",
      "pluralArticle": "as"
    }
  },
  {
    "key": "gente",
    "wordId": "general-vocabulary:noun:gente",
    "lemma": "gente",
    "partOfSpeech": "noun",
    "ru": "Люди",
    "example": {
      "pt": "Há muita gente na praça.",
      "ru": "На площади много людей."
    },
    "note": "Собирательное существительное женского рода: muita gente, a gente espera. Gentes — особое множественное для народов или групп, не обычная замена pessoas. Здесь не разговорное местоимение a gente = nós.",
    "noun": {
      "article": "a",
      "plural": "gentes",
      "pluralArticle": "as"
    }
  },
  {
    "key": "gente-jovem",
    "wordId": "general-vocabulary:noun:gente-jovem",
    "lemma": "gente jovem",
    "partOfSpeech": "chunk",
    "ru": "Молодёжь",
    "example": {
      "pt": "Há muita gente jovem neste bairro.",
      "ru": "В этом районе много молодёжи."
    },
    "note": "Собирательная именная группа: muita gente jovem. Обозначает молодых людей вместе; согласование остаётся в единственном числе."
  },
  {
    "key": "marido",
    "wordId": "general-vocabulary:noun:marido",
    "lemma": "marido",
    "partOfSpeech": "noun",
    "ru": "Муж",
    "example": {
      "pt": "O meu marido trabalha aqui.",
      "ru": "Мой муж работает здесь."
    },
    "note": "Сохраняем существительное с артиклем и множественным числом.",
    "noun": {
      "article": "o",
      "plural": "maridos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "odio",
    "wordId": "general-vocabulary:noun:odio",
    "lemma": "ódio",
    "partOfSpeech": "noun",
    "ru": "Ненависть",
    "example": {
      "pt": "O ódio não resolve o problema.",
      "ru": "Ненависть не решает проблему."
    },
    "note": "Чувство ненависти; обычно единственное число, ódios — отдельные проявления или объекты ненависти.",
    "noun": {
      "article": "o",
      "plural": "ódios",
      "pluralArticle": "os"
    }
  },
  {
    "key": "raiva",
    "wordId": "general-vocabulary:noun:raiva",
    "lemma": "raiva",
    "partOfSpeech": "noun",
    "ru": "Злость",
    "example": {
      "pt": "Senti raiva quando ouvi a mentira.",
      "ru": "Я почувствовал злость, когда услышал ложь."
    },
    "note": "Здесь чувство злости; не заболевание. Обычно единственное число; raivas — отдельные вспышки или виды злости.",
    "noun": {
      "article": "a",
      "plural": "raivas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "surpresa",
    "wordId": "general-vocabulary:noun:surpresa",
    "lemma": "surpresa",
    "partOfSpeech": "noun",
    "ru": "Удивление",
    "example": {
      "pt": "Para minha surpresa, ele aceitou a proposta.",
      "ru": "К моему удивлению, он принял предложение."
    },
    "note": "Здесь чувство удивления; surpresas — отдельные неожиданности, не обязательно подарки.",
    "noun": {
      "article": "a",
      "plural": "surpresas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "tristeza",
    "wordId": "general-vocabulary:noun:tristeza",
    "lemma": "tristeza",
    "partOfSpeech": "noun",
    "ru": "Грусть",
    "example": {
      "pt": "Senti tristeza ao ouvir a notícia.",
      "ru": "Я почувствовал грусть, услышав новость."
    },
    "note": "Чувство грусти; обычно единственное число, tristezas — отдельные печали.",
    "noun": {
      "article": "a",
      "plural": "tristezas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "abracar",
    "wordId": "general-vocabulary:verb:abracar",
    "lemma": "abraçar",
    "partOfSpeech": "verb",
    "ru": "Обнимать",
    "example": {
      "pt": "Ela abraçou a irmã.",
      "ru": "Она обняла сестру."
    },
    "note": "Abraçar alguém; сохраняем ç."
  },
  {
    "key": "aceitar-receive",
    "wordId": "general-vocabulary:verb:aceitar",
    "lemma": "aceitar",
    "partOfSpeech": "verb",
    "ru": "Принимать предложенное",
    "example": {
      "pt": "Aceitei o presente.",
      "ru": "Я принял подарок."
    },
    "note": "Принять предмет или предложение; здесь подарок."
  },
  {
    "key": "aceitar-agree",
    "wordId": "general-vocabulary:verb:aceitar",
    "lemma": "aceitar",
    "partOfSpeech": "verb",
    "ru": "Соглашаться сделать",
    "example": {
      "pt": "Aceitei ajudar a equipa.",
      "ru": "Я согласился помочь команде."
    },
    "note": "Aceitar + infinitivo — согласиться на действие."
  },
  {
    "key": "acreditar",
    "wordId": "general-vocabulary:verb:acreditar",
    "lemma": "acreditar",
    "partOfSpeech": "verb",
    "ru": "Верить",
    "example": {
      "pt": "Acredito no que dizes.",
      "ru": "Я верю тому, что ты говоришь."
    },
    "note": "Acreditar em algo; no = em + o."
  },
  {
    "key": "admirar",
    "wordId": "general-vocabulary:verb:admirar",
    "lemma": "admirar",
    "partOfSpeech": "verb",
    "ru": "Восхищаться",
    "example": {
      "pt": "Admiro a tua coragem.",
      "ru": "Я восхищаюсь твоей смелостью."
    },
    "note": "Admirar algo/alguém без предлога."
  },
  {
    "key": "admitir-allow",
    "wordId": "general-vocabulary:verb:admitir",
    "lemma": "admitir",
    "partOfSpeech": "verb",
    "ru": "Допускать возможность",
    "example": {
      "pt": "Admito a possibilidade de estar errado.",
      "ru": "Я допускаю возможность того, что ошибаюсь."
    },
    "note": "Допустить возможность; отдельно от признания факта."
  },
  {
    "key": "admitir-acknowledge",
    "wordId": "general-vocabulary:verb:admitir",
    "lemma": "admitir",
    "partOfSpeech": "verb",
    "ru": "Признавать факт",
    "example": {
      "pt": "Admiti o meu erro.",
      "ru": "Я признал свою ошибку."
    },
    "note": "Признать существующий факт или ошибку."
  },
  {
    "key": "agradecer",
    "wordId": "general-vocabulary:verb:agradecer",
    "lemma": "agradecer",
    "partOfSpeech": "verb",
    "ru": "Благодарить",
    "example": {
      "pt": "Agradeci a ajuda à minha colega.",
      "ru": "Я поблагодарил коллегу за помощь."
    },
    "note": "Agradecer algo a alguém: благодарить кого-либо за что-либо."
  },
  {
    "key": "amar",
    "wordId": "general-vocabulary:verb:amar",
    "lemma": "amar",
    "partOfSpeech": "verb",
    "ru": "Любить",
    "example": {
      "pt": "Amo a minha família.",
      "ru": "Я люблю свою семью."
    },
    "note": "Amar alguém; здесь сильная привязанность к людям, не gostar de занятия."
  },
  {
    "key": "apaixonar-se",
    "wordId": "general-vocabulary:verb:apaixonar-se",
    "lemma": "apaixonar-se",
    "partOfSpeech": "verb",
    "ru": "Влюбляться",
    "example": {
      "pt": "Ela apaixonou-se por ele.",
      "ru": "Она влюбилась в него."
    },
    "note": "Apaixonar-se por alguém; сохраняем возвратную форму."
  },
  {
    "key": "beijar",
    "wordId": "general-vocabulary:verb:beijar",
    "lemma": "beijar",
    "partOfSpeech": "verb",
    "ru": "Целовать",
    "example": {
      "pt": "Ela beijou o filho na testa.",
      "ru": "Она поцеловала сына в лоб."
    },
    "note": "Beijar alguém; здесь семейный поцелуй."
  },
  {
    "key": "calar-se",
    "wordId": "general-vocabulary:verb:calar-se",
    "lemma": "calar-se",
    "partOfSpeech": "verb",
    "ru": "Замолчать",
    "example": {
      "pt": "Ele calou-se para ouvir a resposta.",
      "ru": "Он замолчал, чтобы услышать ответ."
    },
    "note": "Calar-se — перестать говорить; не переходное calar alguém."
  },
  {
    "key": "cantar",
    "wordId": "general-vocabulary:verb:cantar",
    "lemma": "cantar",
    "partOfSpeech": "verb",
    "ru": "Петь",
    "example": {
      "pt": "Cantamos juntos na escola.",
      "ru": "Мы поём вместе в школе."
    },
    "note": "Инфинитив cantar; cantamos — настоящее время первого лица множественного числа."
  },
  {
    "key": "casar-se",
    "wordId": "general-vocabulary:verb:casar-se",
    "lemma": "casar-se",
    "partOfSpeech": "verb",
    "ru": "Жениться / выходить замуж",
    "example": {
      "pt": "Ela casou-se com o Rui.",
      "ru": "Она вышла замуж за Руя."
    },
    "note": "Casar-se com alguém; русский перевод зависит от участника, цель одна."
  },
  {
    "key": "confiar",
    "wordId": "general-vocabulary:verb:confiar",
    "lemma": "confiar",
    "partOfSpeech": "verb",
    "ru": "Доверять",
    "example": {
      "pt": "Confio na minha amiga.",
      "ru": "Я доверяю своей подруге."
    },
    "note": "Confiar em alguém; na = em + a."
  },
  {
    "key": "confirmar",
    "wordId": "general-vocabulary:verb:confirmar",
    "lemma": "confirmar",
    "partOfSpeech": "verb",
    "ru": "Подтверждать",
    "example": {
      "pt": "Confirmei a hora da reunião.",
      "ru": "Я подтвердил время встречи."
    },
    "note": "Confirmar algo — подтвердить информацию."
  },
  {
    "key": "convencer",
    "wordId": "general-vocabulary:verb:convencer",
    "lemma": "convencer",
    "partOfSpeech": "verb",
    "ru": "Убеждать",
    "example": {
      "pt": "Convenci o Rui a participar.",
      "ru": "Я убедил Руя принять участие."
    },
    "note": "Convencer alguém a + infinitivo."
  },
  {
    "key": "criar-create",
    "wordId": "general-vocabulary:verb:criar",
    "lemma": "criar",
    "partOfSpeech": "verb",
    "ru": "Создавать",
    "example": {
      "pt": "Criámos um plano em conjunto.",
      "ru": "Мы вместе создали план."
    },
    "note": "Создать результат; criámos — pt-PT прошедшее время."
  },
  {
    "key": "criar-raise",
    "wordId": "general-vocabulary:verb:criar",
    "lemma": "criar",
    "partOfSpeech": "verb",
    "ru": "Растить / воспитывать",
    "example": {
      "pt": "Ela criou os filhos com carinho.",
      "ru": "Она растила детей с любовью."
    },
    "note": "Растить детей; отдельно от создания плана."
  },
  {
    "key": "cumprimentar",
    "wordId": "general-vocabulary:verb:cumprimentar",
    "lemma": "cumprimentar",
    "partOfSpeech": "verb",
    "ru": "Приветствовать",
    "example": {
      "pt": "Cumprimentei os meus vizinhos.",
      "ru": "Я поприветствовал соседей."
    },
    "note": "Cumprimentar alguém; не cumprir обязательство."
  },
  {
    "key": "desconfiar",
    "wordId": "general-vocabulary:verb:desconfiar",
    "lemma": "desconfiar",
    "partOfSpeech": "verb",
    "ru": "Не доверять",
    "example": {
      "pt": "Desconfio dessa promessa.",
      "ru": "Я не доверяю этому обещанию."
    },
    "note": "Desconfiar de algo; dessa = de + essa."
  },
  {
    "key": "desculpar-se",
    "wordId": "general-vocabulary:verb:desculpar-se",
    "lemma": "desculpar-se",
    "partOfSpeech": "verb",
    "ru": "Извиняться",
    "example": {
      "pt": "Desculpei-me pelo atraso.",
      "ru": "Я извинился за опоздание."
    },
    "note": "Desculpar-se por algo; pelo = por + o. Не desculpar alguém — прощать кого-либо."
  },
  {
    "key": "desobedecer",
    "wordId": "general-vocabulary:verb:desobedecer",
    "lemma": "desobedecer",
    "partOfSpeech": "verb",
    "ru": "Не подчиняться",
    "example": {
      "pt": "Ele desobedeceu às instruções.",
      "ru": "Он не выполнил инструкции."
    },
    "note": "Desobedecer a algo; às = a + as."
  },
  {
    "key": "despedir-se",
    "wordId": "general-vocabulary:verb:despedir-se",
    "lemma": "despedir-se",
    "partOfSpeech": "verb",
    "ru": "Прощаться",
    "example": {
      "pt": "Despedi-me dos meus amigos.",
      "ru": "Я попрощался с друзьями."
    },
    "note": "Despedir-se de alguém; не despedir alguém — увольнять."
  },
  {
    "key": "divorciar-se",
    "wordId": "general-vocabulary:verb:divorciar-se",
    "lemma": "divorciar-se",
    "partOfSpeech": "verb",
    "ru": "Разводиться",
    "example": {
      "pt": "Eles divorciaram-se no ano passado.",
      "ru": "Они развелись в прошлом году."
    },
    "note": "Сохраняем возвратное divorciar-se; здесь расторжение брака."
  },
  {
    "key": "educar",
    "wordId": "general-vocabulary:verb:educar",
    "lemma": "educar",
    "partOfSpeech": "verb",
    "ru": "Воспитывать",
    "example": {
      "pt": "Os pais educam os filhos com respeito.",
      "ru": "Родители воспитывают детей с уважением."
    },
    "note": "Educar alguém — воспитывать и обучать нормам поведения. Criar os filhos подчёркивает заботу о детях по мере взросления."
  },
  {
    "key": "enganar",
    "wordId": "general-vocabulary:verb:enganar",
    "lemma": "enganar",
    "partOfSpeech": "verb",
    "ru": "Обманывать",
    "example": {
      "pt": "Ele enganou os colegas.",
      "ru": "Он обманул коллег."
    },
    "note": "Переходное enganar alguém; не enganar-se — ошибаться."
  },
  {
    "key": "escutar",
    "wordId": "general-vocabulary:verb:escutar",
    "lemma": "escutar",
    "partOfSpeech": "verb",
    "ru": "Слушать внимательно",
    "example": {
      "pt": "Escuto a minha colega com atenção.",
      "ru": "Я внимательно слушаю коллегу."
    },
    "note": "Escutar alguém без предлога; внимание к речи."
  },
  {
    "key": "garantir",
    "wordId": "general-vocabulary:verb:garantir",
    "lemma": "garantir",
    "partOfSpeech": "verb",
    "ru": "Гарантировать",
    "example": {
      "pt": "Garanto que vou cumprir a promessa.",
      "ru": "Я гарантирую, что выполню обещание."
    },
    "note": "Garantir que + предложение; здесь уверение, не отдельная финансовая гарантия."
  },
  {
    "key": "influenciar",
    "wordId": "general-vocabulary:verb:influenciar",
    "lemma": "influenciar",
    "partOfSpeech": "verb",
    "ru": "Влиять",
    "example": {
      "pt": "As palavras dela influenciaram a minha decisão.",
      "ru": "Её слова повлияли на моё решение."
    },
    "note": "Influenciar algo/alguém без предлога, в отличие от русского влиять на."
  },
  {
    "key": "invejar",
    "wordId": "general-vocabulary:verb:invejar",
    "lemma": "invejar",
    "partOfSpeech": "verb",
    "ru": "Завидовать",
    "example": {
      "pt": "Ele inveja a minha paciência.",
      "ru": "Он завидует моему терпению."
    },
    "note": "Invejar algo/alguém без предлога."
  },
  {
    "key": "jurar",
    "wordId": "general-vocabulary:verb:jurar",
    "lemma": "jurar",
    "partOfSpeech": "verb",
    "ru": "Клясться",
    "example": {
      "pt": "Juro que digo a verdade.",
      "ru": "Клянусь, что говорю правду."
    },
    "note": "Jurar que + предложение; здесь заверение в правдивости."
  },
  {
    "key": "mentir",
    "wordId": "general-vocabulary:verb:mentir",
    "lemma": "mentir",
    "partOfSpeech": "verb",
    "ru": "Лгать",
    "example": {
      "pt": "Ele mentiu sobre o que aconteceu.",
      "ru": "Он солгал о том, что произошло."
    },
    "note": "Mentir sobre algo; mentir a alguém — лгать кому-либо."
  },
  {
    "key": "namorar",
    "wordId": "general-vocabulary:verb:namorar",
    "lemma": "namorar",
    "partOfSpeech": "verb",
    "ru": "Встречаться романтически",
    "example": {
      "pt": "A Ana namora com o Rui.",
      "ru": "Ана встречается с Руем."
    },
    "note": "Pt-PT namorar com alguém — быть в романтических отношениях."
  },
  {
    "key": "negar",
    "wordId": "general-vocabulary:verb:negar",
    "lemma": "negar",
    "partOfSpeech": "verb",
    "ru": "Отрицать",
    "example": {
      "pt": "Ele negou ter dito isso.",
      "ru": "Он отрицал, что сказал это."
    },
    "note": "Negar + infinitivo; здесь отрицание факта."
  },
  {
    "key": "obedecer",
    "wordId": "general-vocabulary:verb:obedecer",
    "lemma": "obedecer",
    "partOfSpeech": "verb",
    "ru": "Подчиняться",
    "example": {
      "pt": "Obedeço às regras do jogo.",
      "ru": "Я следую правилам игры."
    },
    "note": "Obedecer a algo; às = a + as."
  },
  {
    "key": "odiar",
    "wordId": "general-vocabulary:verb:odiar",
    "lemma": "odiar",
    "partOfSpeech": "verb",
    "ru": "Ненавидеть",
    "example": {
      "pt": "Odeio a violência.",
      "ru": "Я ненавижу насилие."
    },
    "note": "Odiar algo; чувство сильного неприятия."
  },
  {
    "key": "perdoar",
    "wordId": "general-vocabulary:verb:perdoar",
    "lemma": "perdoar",
    "partOfSpeech": "verb",
    "ru": "Прощать",
    "example": {
      "pt": "Perdoei o erro ao meu amigo.",
      "ru": "Я простил другу ошибку."
    },
    "note": "Perdoar algo a alguém — простить кому-либо что-либо."
  },
  {
    "key": "persuadir",
    "wordId": "general-vocabulary:verb:persuadir",
    "lemma": "persuadir",
    "partOfSpeech": "verb",
    "ru": "Уговаривать / убеждать",
    "example": {
      "pt": "Persuadi a Ana a tentar outra vez.",
      "ru": "Я уговорил Ану попробовать ещё раз."
    },
    "note": "Persuadir alguém a + infinitivo. Близко к convencer, но отдельный инфинитив и источник."
  },
  {
    "key": "prometer",
    "wordId": "general-vocabulary:verb:prometer",
    "lemma": "prometer",
    "partOfSpeech": "verb",
    "ru": "Обещать",
    "example": {
      "pt": "Prometi chegar a horas.",
      "ru": "Я обещал прийти вовремя."
    },
    "note": "Prometer + infinitivo — обещать действие."
  },
  {
    "key": "recusar",
    "wordId": "general-vocabulary:verb:recusar",
    "lemma": "recusar",
    "partOfSpeech": "verb",
    "ru": "Отказываться / отклонять",
    "example": {
      "pt": "Recusei o convite.",
      "ru": "Я отказался от приглашения."
    },
    "note": "Recusar algo — отклонить что-либо. Здесь прямое дополнение, не возвратная конструкция recusar-se a."
  },
  {
    "key": "rejeitar",
    "wordId": "general-vocabulary:verb:rejeitar",
    "lemma": "rejeitar",
    "partOfSpeech": "verb",
    "ru": "Отвергать",
    "example": {
      "pt": "A equipa rejeitou a proposta.",
      "ru": "Команда отвергла предложение."
    },
    "note": "Rejeitar algo — отвергнуть; не автоматический alias recusar."
  },
  {
    "key": "respeitar",
    "wordId": "general-vocabulary:verb:respeitar",
    "lemma": "respeitar",
    "partOfSpeech": "verb",
    "ru": "Уважать",
    "example": {
      "pt": "Respeito a tua opinião.",
      "ru": "Я уважаю твоё мнение."
    },
    "note": "Respeitar algo/alguém без предлога."
  },
  {
    "key": "suspeitar",
    "wordId": "general-vocabulary:verb:suspeitar",
    "lemma": "suspeitar",
    "partOfSpeech": "verb",
    "ru": "Подозревать",
    "example": {
      "pt": "Suspeito que há um erro.",
      "ru": "Я подозреваю, что есть ошибка."
    },
    "note": "Suspeitar que + предложение; suspeitar de algo — подозревать что-либо."
  },
  {
    "key": "sussurrar",
    "wordId": "general-vocabulary:verb:sussurrar",
    "lemma": "sussurrar",
    "partOfSpeech": "verb",
    "ru": "Шептать",
    "example": {
      "pt": "Ela sussurrou uma palavra ao meu ouvido.",
      "ru": "Она прошептала мне на ухо слово."
    },
    "note": "Sussurrar algo; здесь тихая речь."
  },
  {
    "key": "trair",
    "wordId": "general-vocabulary:verb:trair",
    "lemma": "trair",
    "partOfSpeech": "verb",
    "ru": "Предавать",
    "example": {
      "pt": "Ele traiu a confiança dos amigos.",
      "ru": "Он предал доверие друзей."
    },
    "note": "Trair a confiança — предать доверие. Здесь речь о нарушении доверия друзей."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const relationsCardId=(key:string)=>`study:relations:${key}`;
export const relationsRu:Record<string,string>={};
export const relationsExamples:Example[]=relationsMeanings.map(row=>{
  const translationKey=`relations.${row.key}.example.ru`;relationsRu[translationKey]=row.example.ru;
  return {...base,id:`example:relations:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[relationsCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const relationsStudyItems:StudyItem[]=relationsMeanings.map((row):StudyItem=>{
  const translationKey=`relations.${row.key}.ru`;relationsRu[translationKey]=row.ru;
  const common={...base,id:relationsCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:relations:${row.key}`,cardEligible:true};
  const senseId=`sense:relations:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:relations:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});

export const relationsChunks:Chunk[]=relationsMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:relations:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`relations.${row.key}.ru`,register:"neutral",exampleIds:[`example:relations:${row.key}`]}));
const choiceIds=new Set(["general-vocabulary:adjective:chato", "general-vocabulary:verb:aceitar", "general-vocabulary:verb:admitir", "general-vocabulary:verb:criar"]);
const targets=new Map(relationsMeanings.filter(row=>!choiceIds.has(row.wordId)).map(row=>[row.wordId,relationsCardId(row.key)]));
export const relationsCardTarget=(wordId:string)=>targets.get(wordId);
export const relationsFront=(row:RelationsMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
