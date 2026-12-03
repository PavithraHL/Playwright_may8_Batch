//construx
class Testcase {

    testname: string;
    browser: string;
    url?: string;

    // Constructor overload signatures
    constructor(testname: string);
    constructor(testname: string, browser: string);
    constructor(testname: string, browser: string, url: string);

    // Implementation
    constructor(testname: string, browser?: string, url?: string) {
        this.testname = testname;
        this.browser = browser || "chrome";
        this.url = url;
    }

    displaytestinfo(): void {
        console.log(this.testname);
        console.log(this.browser);

        if (this.url) {
            console.log(this.url);
        } else {
            console.log("No URL");
        }
    }
}

const tc1 = new Testcase("login case");
const tc2 = new Testcase("Signup", "firefox");
const tc3 = new Testcase("checkout", "edge", "https://www.google.com");

tc1.displaytestinfo();
tc2.displaytestinfo();
tc3.displaytestinfo();