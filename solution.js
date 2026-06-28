function toCamelCase(str){
  let result = [];
  let words = str.split(/[-_]/);
  for (let i = 0; i < words.length; i++){
    if (i > 0){
      result.push(words[i].charAt(0).toUpperCase() + words[i].slice(1));
    } else {
      result.push(words[i]);
    }
  }
  return result.join("");
}
