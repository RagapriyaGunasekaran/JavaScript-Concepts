console.log("This is the Console message on JS");
console.error("This is an error");
console.warn("Warning message");
console.info("Information Message");
console.debug("Debugging details");

const students = [
    {sname: "Sonu", Grade: "A"},
    {sname: "Harsha", Grade: "B"},
];
console.table(students);

console.group("Group Logs");
console.log("Message-1");
console.log("Message-2");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Message Inside collapsed group");
console.groupEnd();

let isAdult = false;
console.assert(isAdult,"This person is not an adult!....");