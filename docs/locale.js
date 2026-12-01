const isChinesePage = document.documentElement.lang.startsWith('zh');
function tr(chinese, english) {
  return isChinesePage ? chinese : english;
}
