import type {Example,OtherWordClass,StudyItem} from "./types.ts";

type HintMeaning={key:string;id:string;lemma:string;partOfSpeech:"noun"|"verb"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;forms?:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"}};
/** Reviewed contextual senses. Existing reading IDs are enriched in place to preserve saves. */
export const lessonHintMeanings:readonly HintMeaning[]=[
  {
    key:"nome-label",id:"study:lesson-hint:nome-label",lemma:"nome",partOfSpeech:"noun",ru:"Название; имя",
    noun:{article:"o",plural:"nomes",pluralArticle:"os"},
    example:{pt:"Aprendi os nomes de seis frutos.",ru:"Я выучил названия шести фруктов."},
    note:"Обозначение предмета или имя человека; отдельно от грамматического термина nome — существительное. В объяснении еды встречаются оба значения: выберите нужное."
  },
  {
    "key": "terminar",
    "id": "study:lesson-hint:terminar",
    "lemma": "terminar",
    "partOfSpeech": "verb",
    "ru": "Заканчивать",
    "example": {
      "pt": "Vamos terminar a conversa.",
      "ru": "Давайте закончим разговор."
    },
    "note": ""
  },
  {
    "key": "conversa",
    "id": "study:lesson-hint:conversa",
    "lemma": "conversa",
    "partOfSpeech": "noun",
    "ru": "Разговор",
    "example": {
      "pt": "Tivemos uma conversa curta.",
      "ru": "У нас был короткий разговор."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "conversas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "familia",
    "id": "study:lesson-hint:familia",
    "lemma": "família",
    "partOfSpeech": "noun",
    "ru": "Семья",
    "example": {
      "pt": "A minha família vive aqui.",
      "ru": "Моя семья живёт здесь."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "famílias",
      "pluralArticle": "as"
    }
  },
  {
    "key": "familiar",
    "id": "study:lesson-hint:familiar",
    "lemma": "familiar",
    "partOfSpeech": "noun",
    "ru": "Родственник",
    "example": {
      "pt": "O meu tio é um familiar próximo.",
      "ru": "Мой дядя — близкий родственник."
    },
    "note": "Существительное: o familiar / a familiar — os familiares / as familiares. Не прилагательное «знакомый».",
    "noun": {
      "article": "o",
      "plural": "familiares",
      "pluralArticle": "os"
    }
  },
  {
    "key": "proximo-close",
    "id": "study:lesson-hint:proximo-close",
    "lemma": "próximo",
    "partOfSpeech": "adjective",
    "ru": "Близкий (о родстве и отношениях)",
    "example": {
      "pt": "Ela é uma amiga próxima da família.",
      "ru": "Она близкая подруга семьи."
    },
    "note": "",
    "forms": "próximo / próxima — próximos / próximas"
  },
  {
    "key": "imaginario",
    "id": "study:lesson-hint:imaginario",
    "lemma": "imaginário",
    "partOfSpeech": "adjective",
    "ru": "Вымышленный",
    "example": {
      "pt": "Esta é uma família imaginária.",
      "ru": "Это вымышленная семья."
    },
    "note": "",
    "forms": "imaginário / imaginária — imaginários / imaginárias"
  },
  {
    "key": "pessoal",
    "id": "study:reading:pessoal",
    "lemma": "pessoal",
    "partOfSpeech": "adjective",
    "ru": "Личный",
    "example": {
      "pt": "Não partilhes informações pessoais.",
      "ru": "Не делись личными сведениями."
    },
    "note": "",
    "forms": "pessoal — pessoais"
  },
  {
    "key": "indicar",
    "id": "study:reading:indicar",
    "lemma": "indicar",
    "partOfSpeech": "verb",
    "ru": "Указывать; показывать",
    "example": {
      "pt": "Estas palavras indicam a posse.",
      "ru": "Эти слова указывают на принадлежность."
    },
    "note": "Здесь indicar обозначает указание значения или информации."
  },
  {
    "key": "concordar",
    "id": "study:reading:concorda",
    "lemma": "concordar",
    "partOfSpeech": "verb",
    "ru": "Согласовываться (в грамматике)",
    "example": {
      "pt": "O adjetivo concorda com o nome.",
      "ru": "Прилагательное согласуется с существительным."
    },
    "note": "Concordar com: согласовываться в роде и числе. Не «соглашаться с мнением»."
  },
  {
    "key": "nome",
    "id": "study:lesson-hint:nome",
    "lemma": "nome",
    "partOfSpeech": "noun",
    "ru": "Существительное (грамматический термин)",
    "example": {
      "pt": "Este nome está no plural.",
      "ru": "Это существительное стоит во множественном числе."
    },
    "note": "Здесь nome — существительное, не имя человека. В словаре урока слово также пояснено как «название».",
    "noun": {
      "article": "o",
      "plural": "nomes",
      "pluralArticle": "os"
    }
  },
  {
    "key": "genero",
    "id": "study:lesson-hint:genero",
    "lemma": "género",
    "partOfSpeech": "noun",
    "ru": "Род (грамматика)",
    "example": {
      "pt": "Em português, o nome tem género.",
      "ru": "В португальском у существительного есть род."
    },
    "note": "Грамматический род: masculino ou feminino. Не жанр произведения.",
    "noun": {
      "article": "o",
      "plural": "géneros",
      "pluralArticle": "os"
    }
  },
  {
    "key": "forma",
    "id": "study:reading:forma",
    "lemma": "forma",
    "partOfSpeech": "noun",
    "ru": "Форма слова",
    "example": {
      "pt": "A forma muda no plural.",
      "ru": "Форма меняется во множественном числе."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "formas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "artigo",
    "id": "study:lesson-hint:artigo",
    "lemma": "artigo",
    "partOfSpeech": "noun",
    "ru": "Артикль",
    "example": {
      "pt": "O artigo acompanha o nome.",
      "ru": "Артикль сопровождает существительное."
    },
    "note": "Грамматический термин, не товар и не статья.",
    "noun": {
      "article": "o",
      "plural": "artigos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "possessivo",
    "id": "study:lesson-hint:possessivo",
    "lemma": "possessivo",
    "partOfSpeech": "noun",
    "ru": "Притяжательное слово",
    "example": {
      "pt": "Meu é um possessivo.",
      "ru": "Meu — притяжательное слово."
    },
    "note": "Термин для притяжательного определителя или местоимения; формы согласуются с обозначаемым предметом.",
    "noun": {
      "article": "o",
      "plural": "possessivos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "singular",
    "id": "study:reading:singular",
    "lemma": "singular",
    "partOfSpeech": "noun",
    "ru": "Единственное число",
    "example": {
      "pt": "A palavra casa está no singular.",
      "ru": "Слово casa стоит в единственном числе."
    },
    "note": "Грамматический термин. Plural singulares употребляется при сравнении форм единственного числа.",
    "noun": {
      "article": "o",
      "plural": "singulares",
      "pluralArticle": "os"
    }
  },
  {
    "key": "profissao",
    "id": "study:reading:profissao",
    "lemma": "profissão",
    "partOfSpeech": "noun",
    "ru": "Профессия",
    "example": {
      "pt": "Qual é a tua profissão?",
      "ru": "Какая у тебя профессия?"
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "profissões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "papel",
    "id": "study:lesson-hint:papel",
    "lemma": "papel",
    "partOfSpeech": "noun",
    "ru": "Роль",
    "example": {
      "pt": "Qual é o teu papel no grupo?",
      "ru": "Какова твоя роль в группе?"
    },
    "note": "Здесь papel — роль или функция; не бумага.",
    "noun": {
      "article": "o",
      "plural": "papéis",
      "pluralArticle": "os"
    }
  },
  {
    "key": "acento",
    "id": "study:reading:acento",
    "lemma": "acento",
    "partOfSpeech": "noun",
    "ru": "Знак ударения",
    "example": {
      "pt": "A palavra avó tem um acento agudo.",
      "ru": "В слове avó стоит знак острого ударения."
    },
    "note": "В avó / avô речь о графическом знаке, влияющем также на произношение. Не акцент говорящего.",
    "noun": {
      "article": "o",
      "plural": "acentos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "palavra",
    "id": "study:lesson-hint:palavra",
    "lemma": "palavra",
    "partOfSpeech": "noun",
    "ru": "Слово",
    "example": {
      "pt": "Escreve cada palavra com o artigo.",
      "ru": "Напиши каждое слово с артиклем."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "palavras",
      "pluralArticle": "as"
    }
  },
  {
    "key": "escrita",
    "id": "study:reading:escrita",
    "lemma": "escrita",
    "partOfSpeech": "noun",
    "ru": "Письмо; написание",
    "example": {
      "pt": "A escrita destas palavras precisa de prática.",
      "ru": "Написание этих слов требует практики."
    },
    "note": "Существительное escrita: письмо или способ написания; plural escritas — виды письма или написания. Не форма глагола escrever.",
    "noun": {
      "article": "a",
      "plural": "escritas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "separado",
    "id": "study:lesson-hint:separado",
    "lemma": "separado",
    "partOfSpeech": "adjective",
    "ru": "Отдельный",
    "example": {
      "pt": "Cada exercício tem um resultado separado.",
      "ru": "У каждого упражнения отдельный результат."
    },
    "note": "",
    "forms": "separado / separada — separados / separadas"
  },
  {
    "key": "guardar-save",
    "id": "study:lesson-hint:guardar-save",
    "lemma": "guardar",
    "partOfSpeech": "verb",
    "ru": "Сохранять (данные)",
    "example": {
      "pt": "Podes guardar esta palavra nos cartões.",
      "ru": "Можешь сохранить это слово в карточки."
    },
    "note": "Сохранение данных или карточки; не убирать предмет на хранение."
  },
  {
    "key": "cartao",
    "id": "study:lesson-hint:cartao",
    "lemma": "cartão",
    "partOfSpeech": "noun",
    "ru": "Карточка для учёбы",
    "example": {
      "pt": "Guardei a palavra num cartão de estudo.",
      "ru": "Я сохранил слово в учебную карточку."
    },
    "note": "Здесь учебная карточка, не банковская карта.",
    "noun": {
      "article": "o",
      "plural": "cartões",
      "pluralArticle": "os"
    }
  },
  {
    "key": "significar",
    "id": "study:lesson-hint:significar",
    "lemma": "significar",
    "partOfSpeech": "verb",
    "ru": "Означать",
    "example": {
      "pt": "O que significa esta palavra?",
      "ru": "Что означает это слово?"
    },
    "note": ""
  },
  {
    "key": "fruto",
    "id": "study:lesson-hint:fruto",
    "lemma": "fruto",
    "partOfSpeech": "noun",
    "ru": "Плод; фрукт",
    "example": {
      "pt": "A maçã é um fruto.",
      "ru": "Яблоко — это плод."
    },
    "note": "Счётное существительное masculino fruto / frutos. Не формы женского собирательного fruta.",
    "noun": {
      "article": "o",
      "plural": "frutos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "alimento",
    "id": "study:lesson-hint:alimento",
    "lemma": "alimento",
    "partOfSpeech": "noun",
    "ru": "Продукт питания",
    "example": {
      "pt": "O pão é um alimento.",
      "ru": "Хлеб — продукт питания."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "alimentos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "bebida",
    "id": "study:lesson-hint:bebida",
    "lemma": "bebida",
    "partOfSpeech": "noun",
    "ru": "Напиток",
    "example": {
      "pt": "A água é uma bebida.",
      "ru": "Вода — это напиток."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "bebidas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "dicionario",
    "id": "study:lesson-hint:dicionario",
    "lemma": "dicionário",
    "partOfSpeech": "noun",
    "ru": "Словарь",
    "example": {
      "pt": "Procura a palavra no dicionário.",
      "ru": "Поищи слово в словаре."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "dicionários",
      "pluralArticle": "os"
    }
  },
  {
    "key": "plural",
    "id": "study:reading:plural",
    "lemma": "plural",
    "partOfSpeech": "noun",
    "ru": "Множественное число",
    "example": {
      "pt": "O plural de casa é casas.",
      "ru": "Множественное число от casa — casas."
    },
    "note": "Грамматический термин; plurais — формы множественного числа разных слов.",
    "noun": {
      "article": "o",
      "plural": "plurais",
      "pluralArticle": "os"
    }
  },
  {
    "key": "repetir",
    "id": "study:lesson-hint:repetir",
    "lemma": "repetir",
    "partOfSpeech": "verb",
    "ru": "Повторять",
    "example": {
      "pt": "Vou repetir estas palavras amanhã.",
      "ru": "Я повторю эти слова завтра."
    },
    "note": ""
  },
  {
    "key": "conjunto",
    "id": "study:reading:conjunto",
    "lemma": "conjunto",
    "partOfSpeech": "noun",
    "ru": "Набор",
    "example": {
      "pt": "Este conjunto tem seis palavras.",
      "ru": "В этом наборе шесть слов."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "conjuntos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "preferencia",
    "id": "study:lesson-hint:preferencia",
    "lemma": "preferência",
    "partOfSpeech": "noun",
    "ru": "Предпочтение",
    "example": {
      "pt": "As nossas preferências são diferentes.",
      "ru": "Наши предпочтения различаются."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "preferências",
      "pluralArticle": "as"
    }
  },
  {
    "key": "tipo",
    "id": "study:lesson-hint:tipo",
    "lemma": "tipo",
    "partOfSpeech": "noun",
    "ru": "Вид; тип",
    "example": {
      "pt": "Há vários tipos de pão.",
      "ru": "Есть разные виды хлеба."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "tipos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "prato-food",
    "id": "study:lesson-hint:prato-food",
    "lemma": "prato",
    "partOfSpeech": "noun",
    "ru": "Блюдо (еда)",
    "example": {
      "pt": "A sopa é o meu prato preferido.",
      "ru": "Суп — моё любимое блюдо."
    },
    "note": "Готовое блюдо, а не тарелка как предмет посуды.",
    "noun": {
      "article": "o",
      "plural": "pratos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "unidade",
    "id": "study:lesson-hint:unidade",
    "lemma": "unidade",
    "partOfSpeech": "noun",
    "ru": "Отдельная единица",
    "example": {
      "pt": "Estas maçãs vendem-se à unidade.",
      "ru": "Эти яблоки продаются поштучно."
    },
    "note": "Здесь счётная единица товара; не раздел учебника.",
    "noun": {
      "article": "a",
      "plural": "unidades",
      "pluralArticle": "as"
    }
  },
  {
    "key": "contexto",
    "id": "study:reading:contexto",
    "lemma": "contexto",
    "partOfSpeech": "noun",
    "ru": "Контекст",
    "example": {
      "pt": "O contexto ajuda a perceber a palavra.",
      "ru": "Контекст помогает понять слово."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "contextos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "comida",
    "id": "study:lesson-hint:comida",
    "lemma": "comida",
    "partOfSpeech": "noun",
    "ru": "Еда",
    "example": {
      "pt": "Gosto de comida portuguesa.",
      "ru": "Мне нравится португальская еда."
    },
    "note": "Обычно собирательное или несчётное; comidas — разновидности еды, кушанья.",
    "noun": {
      "article": "a",
      "plural": "comidas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "concluir",
    "id": "study:lesson-hint:concluir",
    "lemma": "concluir",
    "partOfSpeech": "verb",
    "ru": "Завершать",
    "example": {
      "pt": "Guardar cartões não conclui o exercício.",
      "ru": "Сохранение карточек не завершает упражнение."
    },
    "note": "Завершить действие, не «сделать вывод»."
  },
  {
    "key": "exercicio-study",
    "id": "study:lesson-hint:exercicio-study",
    "lemma": "exercício",
    "partOfSpeech": "noun",
    "ru": "Учебное упражнение",
    "example": {
      "pt": "Vou fazer este exercício de português.",
      "ru": "Я выполню это упражнение по португальскому."
    },
    "note": "Учебное задание, не физическое упражнение.",
    "noun": {
      "article": "o",
      "plural": "exercícios",
      "pluralArticle": "os"
    }
  },
  {
    "key": "rosto",
    "id": "study:lesson-hint:rosto",
    "lemma": "rosto",
    "partOfSpeech": "noun",
    "ru": "Лицо",
    "example": {
      "pt": "Ela lavou o rosto.",
      "ru": "Она умыла лицо."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "rostos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "nomear",
    "id": "study:lesson-hint:nomear",
    "lemma": "nomear",
    "partOfSpeech": "verb",
    "ru": "Называть",
    "example": {
      "pt": "Consigo nomear as partes do corpo.",
      "ru": "Я могу назвать части тела."
    },
    "note": "Здесь называть предметы; не назначать на должность."
  },
  {
    "key": "orgao",
    "id": "study:lesson-hint:orgao",
    "lemma": "órgão",
    "partOfSpeech": "noun",
    "ru": "Орган тела",
    "example": {
      "pt": "O ouvido é um órgão da audição.",
      "ru": "Ухо — орган слуха."
    },
    "note": "Часть организма, не учреждение и не музыкальный инструмент.",
    "noun": {
      "article": "o",
      "plural": "órgãos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "audicao",
    "id": "study:lesson-hint:audicao",
    "lemma": "audição",
    "partOfSpeech": "noun",
    "ru": "Слух",
    "example": {
      "pt": "O ouvido é importante para a audição.",
      "ru": "Ухо важно для слуха."
    },
    "note": "В этом примере — слух как способность; обычно единственное число. Audições также обозначает отдельные прослушивания.",
    "noun": {
      "article": "a",
      "plural": "audições",
      "pluralArticle": "as"
    }
  },
  {
    "key": "exterior",
    "id": "study:lesson-hint:exterior",
    "lemma": "exterior",
    "partOfSpeech": "adjective",
    "ru": "Наружный",
    "example": {
      "pt": "A orelha é a parte exterior do ouvido.",
      "ru": "Ушная раковина — наружная часть уха."
    },
    "note": "",
    "forms": "exterior — exteriores"
  },
  {
    "key": "visivel",
    "id": "study:lesson-hint:visivel",
    "lemma": "visível",
    "partOfSpeech": "adjective",
    "ru": "Видимый",
    "example": {
      "pt": "A orelha é a parte visível do ouvido.",
      "ru": "Ушная раковина — видимая часть уха."
    },
    "note": "",
    "forms": "visível — visíveis"
  },
  {
    "key": "estado",
    "id": "study:reading:estado",
    "lemma": "estado",
    "partOfSpeech": "noun",
    "ru": "Состояние",
    "example": {
      "pt": "O seu estado de saúde é bom.",
      "ru": "Состояние его здоровья хорошее."
    },
    "note": "Состояние, в том числе самочувствие; не государство.",
    "noun": {
      "article": "o",
      "plural": "estados",
      "pluralArticle": "os"
    }
  },
  {
    "key": "caracteristica",
    "id": "study:reading:caracteristica",
    "lemma": "característica",
    "partOfSpeech": "noun",
    "ru": "Черта; характеристика",
    "example": {
      "pt": "Esta é uma característica da pessoa.",
      "ru": "Это черта человека."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "características",
      "pluralArticle": "as"
    }
  },
  {
    "key": "divisao",
    "id": "study:lesson-hint:divisao",
    "lemma": "divisão",
    "partOfSpeech": "noun",
    "ru": "Помещение; комната",
    "example": {
      "pt": "A cozinha é uma divisão da casa.",
      "ru": "Кухня — одно из помещений дома."
    },
    "note": "Помещение дома; не арифметическое деление.",
    "noun": {
      "article": "a",
      "plural": "divisões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "participante",
    "id": "study:lesson-hint:participante",
    "lemma": "participante",
    "partOfSpeech": "noun",
    "ru": "Участник",
    "example": {
      "pt": "Cada participante escolhe uma palavra.",
      "ru": "Каждый участник выбирает слово."
    },
    "note": "Один род по окончанию: o participante / a participante — os participantes / as participantes.",
    "noun": {
      "article": "o",
      "plural": "participantes",
      "pluralArticle": "os"
    }
  },
  {
    "key": "movel",
    "id": "study:lesson-hint:movel",
    "lemma": "móvel",
    "partOfSpeech": "noun",
    "ru": "Предмет мебели",
    "example": {
      "pt": "A mesa é um móvel.",
      "ru": "Стол — предмет мебели."
    },
    "note": "Существительное: o móvel — os móveis. Не прилагательное «подвижный» и не телефон.",
    "noun": {
      "article": "o",
      "plural": "móveis",
      "pluralArticle": "os"
    }
  },
  {
    "key": "numero",
    "id": "study:lesson-hint:numero",
    "lemma": "número",
    "partOfSpeech": "noun",
    "ru": "Число (грамматика)",
    "example": {
      "pt": "O nome varia em género e número.",
      "ru": "Существительное изменяется по роду и числу."
    },
    "note": "Грамматическое число: singular ou plural; не номер телефона.",
    "noun": {
      "article": "o",
      "plural": "números",
      "pluralArticle": "os"
    }
  },
  {
    "key": "posicao",
    "id": "study:reading:posicao",
    "lemma": "posição",
    "partOfSpeech": "noun",
    "ru": "Положение; позиция",
    "example": {
      "pt": "A posição do gato muda.",
      "ru": "Положение кота меняется."
    },
    "note": "Положение в пространстве или последовательности; не должность.",
    "noun": {
      "article": "a",
      "plural": "posições",
      "pluralArticle": "as"
    }
  },
  {
    "key": "superficie",
    "id": "study:lesson-hint:superficie",
    "lemma": "superfície",
    "partOfSpeech": "noun",
    "ru": "Поверхность",
    "example": {
      "pt": "O livro está sobre uma superfície plana.",
      "ru": "Книга лежит на плоской поверхности."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "superfícies",
      "pluralArticle": "as"
    }
  },
  {
    "key": "legenda",
    "id": "study:lesson-hint:legenda",
    "lemma": "legenda",
    "partOfSpeech": "noun",
    "ru": "Подпись к изображению",
    "example": {
      "pt": "A imagem tem vinte e quatro legendas.",
      "ru": "На изображении двадцать четыре подписи."
    },
    "note": "Здесь подпись на схеме, не легенда как рассказ.",
    "noun": {
      "article": "a",
      "plural": "legendas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "resultado",
    "id": "study:reading:resultado",
    "lemma": "resultado",
    "partOfSpeech": "noun",
    "ru": "Результат",
    "example": {
      "pt": "Cada atividade tem um resultado separado.",
      "ru": "У каждого задания отдельный результат."
    },
    "note": "",
    "noun": {
      "article": "o",
      "plural": "resultados",
      "pluralArticle": "os"
    }
  },
  {
    "key": "relacao",
    "id": "study:lesson-hint:relacao",
    "lemma": "relação",
    "partOfSpeech": "noun",
    "ru": "Отношение; связь",
    "example": {
      "pt": "A posição indica a relação entre os objetos.",
      "ru": "Положение указывает на отношение между предметами."
    },
    "note": "Здесь связь или пространственное отношение; не романтическая связь.",
    "noun": {
      "article": "a",
      "plural": "relações",
      "pluralArticle": "as"
    }
  },
  {
    "key": "capacidade",
    "id": "study:lesson-hint:capacidade",
    "lemma": "capacidade",
    "partOfSpeech": "noun",
    "ru": "Способность; навык",
    "example": {
      "pt": "Estas atividades desenvolvem capacidades de comunicação.",
      "ru": "Эти задания развивают навыки общения."
    },
    "note": "",
    "noun": {
      "article": "a",
      "plural": "capacidades",
      "pluralArticle": "as"
    }
  },
  {
    "key": "retomar",
    "id": "study:lesson-hint:retomar",
    "lemma": "retomar",
    "partOfSpeech": "verb",
    "ru": "Возвращаться к; повторно разбирать",
    "example": {
      "pt": "A prática retoma o artigo e o número.",
      "ru": "Практика вновь обращается к артиклю и числу."
    },
    "note": "Retomar algo — вновь обращаться к теме или возобновлять действие, не просто механически повторять звук."
  },
  {
    "key": "aparelho",
    "id": "study:lesson-hint:aparelho",
    "lemma": "aparelho",
    "partOfSpeech": "noun",
    "ru": "Прибор; устройство",
    "example": {
      "pt": "Este aparelho está na cozinha.",
      "ru": "Этот прибор находится на кухне."
    },
    "note": "Здесь бытовой прибор, не органы и системы организма.",
    "noun": {
      "article": "o",
      "plural": "aparelhos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "curto",
    "id": "study:lesson-hint:curto",
    "lemma": "curto",
    "partOfSpeech": "adjective",
    "ru": "Короткий",
    "example": {
      "pt": "A aula é curta.",
      "ru": "Урок короткий."
    },
    "note": "",
    "forms": "curto / curta — curtos / curtas"
  },
  {
    "key": "adicional",
    "id": "study:lesson-hint:adicional",
    "lemma": "adicional",
    "partOfSpeech": "adjective",
    "ru": "Дополнительный",
    "example": {
      "pt": "Esta é uma atividade adicional.",
      "ru": "Это дополнительное задание."
    },
    "note": "",
    "forms": "adicional — adicionais"
  },
  {
    "key": "completo",
    "id": "study:lesson-hint:completo",
    "lemma": "completo",
    "partOfSpeech": "adjective",
    "ru": "Полный",
    "example": {
      "pt": "A imagem completa tem todas as legendas.",
      "ru": "На полном изображении есть все подписи."
    },
    "note": "",
    "forms": "completo / completa — completos / completas"
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const lessonHintRu:Record<string,string>={};
export const lessonHintExamples:Example[]=lessonHintMeanings.map(row=>{
  const translationKey=`lesson-hint.${row.key}.example.ru`;lessonHintRu[translationKey]=row.example.ru;
  return {...base,id:`example:lesson-hint:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[row.id],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const lessonHintStudyItems:StudyItem[]=lessonHintMeanings.map((row):StudyItem=>{
  const translationKey=`lesson-hint.${row.key}.ru`;lessonHintRu[translationKey]=row.ru;
  const common={...base,contentRevision:row.id.startsWith("study:reading:")?2:1,id:row.id,kind:"study-item" as const,defaultExampleId:`example:lesson-hint:${row.key}`,cardEligible:true};
  const senseId=`sense:lesson-hint:${row.key}`;
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing hint noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});
export const newLessonHintStudyItems=lessonHintStudyItems.filter(row=>row.id.startsWith("study:lesson-hint:"));
export const lessonHintFront=(row:HintMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;

/** Exact lesson-owner/surface links; conjugations and plural forms share one identity. */
export const supplementaryLessonHintIds={
  "introduction": {
    "cumprimentar": "study:relations:cumprimentar",
    "estudante": "study:family:chunk:estudante-forms",
    "agora": "study:ga1:adverb:agora:entry",
    "terminar": "study:lesson-hint:terminar",
    "conversa": "study:lesson-hint:conversa",
    "obrigada": "study:politeness:obrigada",
    "obrigado": "study:politeness:obrigado"
  },
  "family": {
    "família": "study:lesson-hint:familia",
    "familiares": "study:lesson-hint:familiar",
    "próximos": "study:lesson-hint:proximo-close",
    "apresentar": "study:word-meaning:apresentar-introduce",
    "imaginária": "study:lesson-hint:imaginario",
    "informações": "study:ga1:noun:informacao:entry",
    "pessoais": "study:reading:pessoal",
    "alguém": "study:ga1:pronoun:alguem:entry",
    "indicam": "study:reading:indicar",
    "concorda": "study:reading:concorda",
    "nome": "study:lesson-hint:nome",
    "género": "study:lesson-hint:genero",
    "forma": "study:reading:forma",
    "artigo": "study:lesson-hint:artigo",
    "possessivo": "study:lesson-hint:possessivo",
    "singular": "study:reading:singular",
    "profissão": "study:reading:profissao",
    "papel": "study:lesson-hint:papel",
    "acento": "study:reading:acento",
    "palavras": "study:lesson-hint:palavra",
    "reconhecer": "study:study-decision:reconhecer-identify",
    "escrita": "study:reading:escrita",
    "separado": "study:lesson-hint:separado",
    "guardar": "study:lesson-hint:guardar-save",
    "cartões": "study:lesson-hint:cartao",
    "substituem": "study:ga1:verb:substituir:entry",
    "significa": "study:lesson-hint:significar",
    "meu": "study:ga1:determiner:meu:entry",
    "minha": "study:ga1:determiner:meu:entry",
    "teu": "study:ga1:determiner:teu:entry",
    "tua": "study:ga1:determiner:teu:entry",
    "escrever": "study:ga1:verb:escrever:entry"
  },
  "food": {
    "frutos": "study:lesson-hint:fruto",
    "nomes": ["study:lesson-hint:nome-label","study:lesson-hint:nome"],
    "alimentos": "study:lesson-hint:alimento",
    "bebidas": "study:lesson-hint:bebida",
    "dicionário": "study:lesson-hint:dicionario",
    "artigo": "study:lesson-hint:artigo",
    "plural": "study:reading:plural",
    "singular": "study:reading:singular",
    "reconhecer": "study:study-decision:reconhecer-identify",
    "guardar": "study:lesson-hint:guardar-save",
    "cartões": "study:lesson-hint:cartao",
    "repetir": "study:lesson-hint:repetir",
    "conjunto": "study:reading:conjunto",
    "preferências": "study:lesson-hint:preferencia",
    "tipos": "study:lesson-hint:tipo",
    "pratos": "study:lesson-hint:prato-food",
    "unidades": "study:lesson-hint:unidade",
    "contexto": "study:reading:contexto",
    "comida": "study:lesson-hint:comida",
    "conclui": "study:lesson-hint:concluir",
    "exercício": "study:lesson-hint:exercicio-study",
    "normalmente": "study:ga1:adverb:normalmente:entry",
    "escrever": "study:ga1:verb:escrever:entry"
  },
  "body": {
    "rosto": "study:lesson-hint:rosto",
    "nomear": "study:lesson-hint:nomear",
    "artigo": "study:lesson-hint:artigo",
    "plural": "study:reading:plural",
    "órgão": "study:lesson-hint:orgao",
    "audição": "study:lesson-hint:audicao",
    "exterior": "study:lesson-hint:exterior",
    "visível": "study:lesson-hint:visivel",
    "corpo": "study:health-body:corpo",
    "diferentes": "study:word-meaning:diferente-different",
    "escrevemos": "study:ga1:verb:escrever:entry",
    "género": "study:lesson-hint:genero",
    "estado": "study:reading:estado",
    "característica": "study:reading:caracteristica",
    "sinto": "study:ga1:verb:sentir:entry",
    "agora": "study:ga1:adverb:agora:entry",
    "bem": "study:small-talk:estou-bem"
  },
  "home": {
    "espaços": "study:movement-travel:espaco",
    "casa": "study:ga1:noun:casa:entry",
    "divisão": "study:lesson-hint:divisao",
    "dormimos": "study:ga1:verb:dormir:entry",
    "existe": "study:ga1:verb:existir:entry",
    "alguém": "study:ga1:pronoun:alguem:entry",
    "alguma": "study:ga1:determiner:algum:entry",
    "participante": "study:lesson-hint:participante",
    "móvel": "study:lesson-hint:movel",
    "móveis": "study:lesson-hint:movel",
    "artigo": "study:lesson-hint:artigo",
    "plural": "study:reading:plural",
    "número": "study:lesson-hint:numero",
    "posição": "study:reading:posicao",
    "superfície": "study:lesson-hint:superficie",
    "legendas": "study:lesson-hint:legenda",
    "resultado": "study:reading:resultado",
    "separado": "study:lesson-hint:separado",
    "relação": "study:lesson-hint:relacao",
    "capacidades": "study:lesson-hint:capacidade",
    "retoma": "study:lesson-hint:retomar",
    "conjunto": "study:reading:conjunto",
    "aparelhos": "study:lesson-hint:aparelho",
    "aberta": "study:ga1:adjective:aberto:entry",
    "aberto": "study:ga1:adjective:aberto:entry",
    "curto": "study:lesson-hint:curto",
    "perguntar": "study:ga1:verb:perguntar:entry",
    "reconhecer": "study:study-decision:reconhecer-identify",
    "nomear": "study:lesson-hint:nomear",
    "adicional": "study:lesson-hint:adicional",
    "completa": "study:lesson-hint:completo"
  }
} as const;
