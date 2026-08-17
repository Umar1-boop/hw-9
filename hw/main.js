let color = prompt("Введите цвет светофора:");

switch (color) {
    case "red":
        alert("Стоп!");
        break;

    case "yellow":
        alert("Приготовься!");
        break;

    case "green":
        alert("Можно ехать!");
        break;

    default:
        alert("Светофор сломался!");
}