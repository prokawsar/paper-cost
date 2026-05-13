import { PAPER_FIXED } from './constants'

export type Paper = {
	id: string
	length: string
	width: string
	thickness: string
	rate: string
	[key: string]: string
}

export const calculateCost = (paper: Paper): number => {
	const paperSize = parseFloat(paper.length) * parseFloat(paper.width) * parseFloat(paper.thickness)
	const result = paperSize / PAPER_FIXED
	return result * parseFloat(paper.rate)
}

export const get40Percent = (cost: number) => {
	return (cost * 40) / 100
}
