/**
 * Скрипт для Google Таблицы: принимает ответы гостей из анкеты приглашения.
 * Как подключить — см. README.md, раздел «Ответы гостей в Google Таблицу».
 * В таблице на первом листе сделайте заголовки: Имя | Ответ | Время
 */
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var p = e.parameter;
  sheet.appendRow([p.name || '', p.answer || '', p.time || new Date()]);
  return ContentService.createTextOutput('ok');
}
