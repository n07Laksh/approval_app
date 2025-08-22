function sum(a: number, b: number): number {
    return Number(a) + Number(b);
}

function isValidNumber(value: any): boolean {
    if (typeof value === "number") {
        return !Number.isNaN(value);
    }

    if (typeof value === "string") {
        const trimmed = value.trim();
        // Check if trimmed string is numeric only
        if (trimmed === "") {
            return false;
        }

        if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
            return false;
        }

        return true;
    }
    return false;
}


export { sum, isValidNumber };