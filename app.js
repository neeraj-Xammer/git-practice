const appName = "Xops Platform for Developers";

function welcome() {
    console.log(`Welcome to ${appName}`);
}

welcome();

function getAppVersion() {
    return "1.0.0";
}
function login(username, password) {
    console.log(`User ${username} logged in`);
}

function testbranch() {
    console.log("This is a test branch function");
    console.log("cherry picked commit 1");
    console.log("cherry picked commit 2");
}