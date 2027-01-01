const intro = [
    "Welcome to Shipping Spree!",
    "This is a game where you bought this computer on instalment and have to pay for the computer every month.",
    "You thought about how to cover the bills and found Hack Club YSWS projects.",
    "So you decided to use the grant money to pay for the computer's instalment.<br><br><small>Legal disclaimer: In real life grant money can't be used like this; this game assumes grant money is legal tender for simplicity's sake</small>",
    "Every week, you have a set amount of hours you can invest in YSWS activities.", /* Developer's note: difficulty setting will be implemented later */
    "When you end the week, your hours turn into YSWS credit.",
    "You are paid out in grant money every time you reach the minimum payout value.<br><br>Any credits remaining expire when the YSWS ends, so a lower minimum payout value means you receive small payouts more frequently.",
    "How well hours turn into credit is based on a multitude of factors: <ol><li>Minimum and maximum payout: These form the bound of credit per hour you can receive.</li><li>Median payout: This gives an idea whether the payout is likely on the lower end of the range or the higher end of the range.</li></ol>", /* Developer's note: I decided to remove Skewedness of Payout because that's feels too mathematical */
    "A month is composed of four weeks. At the end of week 4, you make the instalment payment ($100).",
    "You win the game when the instalment payment for December is paid and the computer becomes your's.<br><br>If you couldn't make a payment, you lose. You can't skip or postpone a monthly payment, and payments are deducted from your balance automatically, so there's no separate button to click on.",
    "Good luck, have fun!"
];

let week = 0;
let balance = 0;

const monthList = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec"
]

class program {
    constructor(name, weeks, median, min, max, credits, cashout, hrs) {
        this.name = name; //0
        this.weeks = weeks; //1
        this.median = median; //2
        this.min = min; //3
        this.max = max; //4
        this.credits = credits; //5
        this.cashout = cashout; //6
        this.hrs = hrs; //7
    }
}

let programGrid = [ /* 6 because the grid is 3 by 2, numbered 0 to 5 */
    new program("", 0, 0, 0, 0, 0, 0, 0),
    new program("", 0, 0, 0, 0, 0, 0, 0),
    new program("", 0, 0, 0, 0, 0, 0, 0),
    new program("", 0, 0, 0, 0, 0, 0, 0),
    new program("", 0, 0, 0, 0, 0, 0, 0),
    new program("", 0, 0, 0, 0, 0, 0, 0),
]


function dateFormat(week) {
    let month = week % 4;
    let remainingWeeks = week - month * 4 + 1; 
    let result = monthList[month] + ".<br>Week " + remainingWeeks;
    /* 0M0W will be recognised as Jan W1 */
    return result;
}

function nextWeek() {
    week++;
    for(let i = 0; i < 6; i++) { /* Assess each program for changes */
        if(program[i][7] != 0) {
            let amount = 0;
            /* Payout calculation mechanic */
            
        }

        let count = 0;
        while(program[i][5] >= program[i][6]) { /* Compares credits and cashout values */
            program[i][5] -= program[i][6];
            balance += program[i][6];
            count++;
        } 
        if(count != 0) {
            message("Received " + program[i][6] * count + " payout from " + program[i][0]);
        }

        program[i][1]--;

        if(program[i][1] == 0) {
            /* Program ended */
        }
    }

    if(week % 4 == 0) { /* This activates when week is a multiple of 4 (i.e. new month) */
        balance -= 100;
    } 
    updateBalance();
}
