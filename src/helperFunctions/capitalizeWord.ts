/** -------------------------------------------------------------------------------
 * Capitalizes the first letter of a word and converts the rest to lowercase.
 * @param word - The word to capitalize.
 * @returns The capitalized word.
 * ------------------------------------------------------------------------------- */

const capitalizeWord = (word: string) => {
    return word.charAt(0).toUpperCase() + word.toLocaleLowerCase().slice(1);
}

export default capitalizeWord