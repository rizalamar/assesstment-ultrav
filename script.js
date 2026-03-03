const arr = ["cook", "save", "taste", "aves", "vase", "state", "map"];

function wordSorted(str) {
	let charArray = [];
	for (let i = 0; i < str.length; i++) {
		charArray[i] = str[i];
	}

	// bubble sort
	for (let i = 0; i < charArray.length; i++) {
		for (let j = 0; j < charArray.length - i - 1; j++) {
			if (charArray[j] > charArray[j + 1]) {
				let temp = charArray[j];
				charArray[j] = charArray[j + 1];
				charArray[j + 1] = temp;
			}
		}
	}

	let result = "";
	for (let i = 0; i < charArray.length; i++) {
		result += charArray[i];
	}

	return result;
}

function grouping(list) {
	let groups = {};
	for (let i = 0; i < list.length; i++) {
		let nativeWord = list[i];
		let sortedWord = wordSorted(nativeWord);

		if (!groups[sortedWord]) {
			groups[sortedWord] = [nativeWord];
		} else {
			groups[sortedWord][groups[sortedWord].length] = nativeWord;
		}
	}

	console.log(groups);

	let result = [];
	let counter = 0;
	for (let key in groups) {
		result[counter] = groups[key];
		counter++;
	}

	return result;
}

console.log(grouping(arr));
