/** -------------------------------------------------------------------------------
 * Formats a file size in bytes into a human-readable string with appropriate units.
 * @param size - The file size in bytes.
 * @returns A formatted file size string.
 * ------------------------------------------------------------------------------- */

const formatFileSize = (size: number): string => {
    if (size < 1024) return `${size} B`;
    const i = Math.floor(Math.log(size) / Math.log(1024));
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    return `${(size / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

export default formatFileSize;