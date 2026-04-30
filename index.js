// TASK 1
const user = { name: "Mark", surname: "Smit" };

user.name = "Taras";

delete user.name;

// TASK 2

const isEmpty = (obj) => {
    return Object.keys(obj).length === 0;
}

let schedule = {};

alert(isEmpty(schedule));

schedule["8:30"] = "Up";

alert(isEmpty(schedule));