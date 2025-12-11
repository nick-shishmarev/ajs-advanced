export function sortProperties(obj, order) {
    const temp = [];
    const result = [];

    for (const key in obj) {
        if (order.includes(key)) {
            continue;
        }
        temp.push(key);
    }

    temp.sort();

    for (const key of [...order, ...temp]) {
        result.push({ key: key, value: obj[key] });
    }

    return result;
}
