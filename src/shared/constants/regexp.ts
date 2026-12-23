export const REGEXP = {
  number: /[0-9]/,
  latins: /^[a-zA-Z]+$/,
  cyrillic: /^[а-яА-ЯёЁ]+$/,
  letters: /(?=.*[a-z])(?=.*[A-Z])/,
  specSymbols: /[!"#$%&'()*+,-./:;<=>?@[\]^_`{|}~ ]/,
  lineBreaks: /\n\r?/g,

  url: /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z0-9]{2,}(\/[^\s]*)?$/,

  latinsOrNumbers: /^[a-zA-Z0-9]+$/,
  latinsOrSpecSymbols: /^[a-zA-Z!@#$%^&*()_ +\-=:;?.,<>{}|[\]~`\\/']+$/,
  latinsOrCyrillicOrSpecSymbols: /^[a-zA-Zа-яА-Я!@#$%^&*()_ +\-=:;?.,<>{}|[\]~`\\/']+$/,
  latinsOrNumbersOrSpecSymbols: /^[a-zA-Z0-9!"@#$%^&*()_ +\-=:;?.,<>{}|[\]~`\\/']+$/,
  latinsOrNumbersOrHyphen: /^[a-zA-Z0-9!"\-`\\/']+$/,

  latinsOrNumbersOrColon: /^[a-zA-Z0-9:]+$/,
  latinsOrDotOrColonOrNumbers: /^[a-zA-Z0-9:.[\]~`\\/']+$/,
  amount: /^\d{0,5}([,]\d{0,2})?$/,
  donate: /^\d{0,1}([,]\d{0,2})?$/,

  numbersOrSpecSymbols: /^[0-9!"@#$%^&*()_ +\-=:;?.,<>{}|[\]~`\\/']+$/,
  countryCode: /^[A-Z]{2,3}$/,
};
