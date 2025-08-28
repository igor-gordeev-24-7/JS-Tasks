// Задача 1: Поиск уникального элемента в массиве

// Напишите функцию, которая находит уникальный элемент в массиве чисел, где все числа повторяются дважды, за исключением одного.

// Пример использования функции
const arrayExample = [1, 2, 3, 4, 1, 2, 3];
// console.log(findUniqueElement(arrayExample)); ``// Выведет 4
const arrayExample2 = [1, 2, 3, 4, 1, 2, 3, 4];
// console.log(findUniqueElement(arrayExample2)); ``// Выведет null

function findUniqueElement(arr) {
	let elementCount = {};

	for(let num of arr) {
		if(elementCount[num]) {
			elementCount[num]++;
		} else {
			elementCount[num] = 1;
		}

	}
	for (let key in elementCount) {
		if (elementCount[key] === 1) {
			return Number(key); 
		}
		}
	return null;
}

console.log(findUniqueElement(arrayExample));


