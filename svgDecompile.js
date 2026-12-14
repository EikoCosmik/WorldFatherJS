import { readFile } from 'node:fs/promises';

async function getSVG()
{
	const content = await readFile('./Utah.svg', 'utf8');
	const regexExp = /-?\d+(?:\.\d+e?-?\d?)?,-?\d+(?:\.\d+e?-?\d?)?/gms;
	const array = content.match(regexExp);
	
	for (let i = 0; i < array.length; i++)
	{
		const element = array[i];
		const digit1 = element.match(/(.*?),/)[1];
		const digit2 = element.match(/,(.*)/)[1];
		array[i] = { x: parseFloat(digit1), y: parseFloat(digit2) };
	}
	return array;
}

console.log(await getSVG());