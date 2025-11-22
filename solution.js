
function formatValue(value) {
    if (typeof value === "string")
        return value.toUpperCase();
    else if (typeof value === "number")
        return value * 10;
    else
        return !value;
}

function getLength(value) {
    if (typeof value === "string" || Array.isArray(value))
        return value.length;
    return 0;
}

class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}
function filterByRating(items) {
    return items.filter(item => item.rating >= 4);
}
function filterActiveUsers(users) {
    return users.filter(user => user.isActive === true);
}
function printBookDetails(book) {
    const availability = book.isAvailable ? "Yes" : "No";
    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
}

function getUniqueValues(arr1, arr2) {
    const result = [];
    for (const v of arr1)
        if (result.indexOf(v) === -1)
            result.push(v);
    for (const v of arr2)
        if (result.indexOf(v) === -1)
            result.push(v);
    return result;
}
function calculateTotalPrice(products) {
    if (products.length === 0)
        return 0;
    return products
        .map(p => {
        const base = p.price * p.quantity;
        return p.discount ? base - (base * (p.discount / 100)) : base;
    })
        .reduce((total, current) => total + current, 0);
}
