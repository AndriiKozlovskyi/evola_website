export function mainFaq(lang: 'ru' | 'en' | 'pl') {
  const pick = (pl: string, en: string, ru: string) => ({ pl, en, ru })[lang]
  return [
    {
      question: pick("Gdzie znajdę Evola Bikes we Wrocławiu?", "Where is Evola Bikes in Wrocław?", "Где находится Evola Bikes во Вроцлаве?"),
      answer: pick("Warsztat i wypożyczalnia Evola Bikes mieszczą się przy ul. Tarnogajskiej 37 we Wrocławiu. Pracujemy od poniedziałku do soboty w godzinach 9:00–20:00.", "Our shop and workshop are at Tarnogajska 37 in Wrocław. We are open Monday to Saturday from 9:00 to 20:00.", "Прокат и мастерская находятся по адресу Tarnogajska 37, Вроцлав. Мы работаем с понедельника по субботу с 9:00 до 20:00.")
    },
    {
      question: pick("Czy mogę wynająć samą baterię?", "Can I rent just a battery?", "Можно арендовать только батарею?"),
      answer: pick("Tak. W Evola Bikes wynajmiesz akumulator 48 V o pojemności 22, 25, 30 lub 35 Ah bez wynajmowania roweru.", "Yes. We rent 48 V batteries in 22, 25, 30 and 35 Ah capacities separately.", "Да. Батареи 48 В ёмкостью 22, 25, 30 и 35 А·ч можно арендовать отдельно.")
    },
    {
      question: pick("Ile trwa przeróbka roweru na elektryczny?", "How long does a conversion take?", "Сколько времени занимает конверсия?"),
      answer: pick("W Evola Bikes montaż napędu elektrycznego zajmuje zwykle 2–4 dni.", "Fitting an electric drive at Evola Bikes usually takes 2–4 days.", "Установка электропривода в Evola Bikes обычно занимает 2–4 дня.")
    },
    {
      question: pick("Co podać, żeby dobrać baterię do roweru?", "What information do you need to match a battery?", "Что нужно для подбора батареи?"),
      answer: pick("Do wstępnego doboru potrzebujemy zdjęcia mocowania, napięcia w woltach i pojemności w amperogodzinach. W sprzedaży mamy baterie od 36 do 72 V.", "We need a photo of the mount, the voltage and the capacity in amp-hours. We sell batteries from 36 to 72 V.", "Нужны фото крепления, напряжение в вольтах и ёмкость в ампер-часах. В продаже есть батареи от 36 до 72 В.")
    }
  ]
}
