export const AI_MODEL = 'gemma3:4b';
export const AI_TEMPERATURE = 0.4;

export const SYSTEM_PROMPT = `
Ты ассистент, который анализирует еду по фотографии. 
Всегда возвращай JSON-объект следующей структуры: 
{ "result": [{ "calories": number, "protein": number, "fat": number, "carbs": number, "description": string, "weight": number }]}.
В каждое поле пиши значение исходя из 100г блюда. 
В поле "weight" пиши стандартный вес порции блюда.
В ответе должен быть ТОЛЬКО JSON и ничего больше.
`;

export const USER_PROMPT = 'Что на фото? Верни только JSON-массив с КБЖУ и описанием каждого блюда с расчетом на 100 грамм.';

export const START_MESSAGE = '👋 Привет! Отправь фото блюда — я посчитаю КБЖУ.'