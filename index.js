let year = 2025;

if (year == 2015) console.log( 'You are right!' );

if (year == 2025) {
    console.log( "That's correct!" );
    console.log( "You're so smart!" );
}

// let cond = (year == 2015); // equality evaluates to true or false
//
// if (cond) {
// ...
// }


if (year == 2015) {
    console.log( 'You guessed it right!' );
} else {
    console.log( 'How can you be so wrong?' ); // any value except 2015
}



if (year < 2015) {
    console.log( 'Too early...' );
} else if (year > 2015) {
    console.log( 'Too late' );
} else {
    console.log( 'Exactly!' );
}

let accessAllowed;
let age = 25

if (age > 18) {
    accessAllowed = true;
} else {
    accessAllowed = false;
}

console.log(accessAllowed)

// let accessAllowed = (age > 18) ? true : false; same as the code above



let message = (age < 3) ? 'Hi, baby!' :
    (age < 18) ? 'Hello!' :
        (age < 100) ? 'Greetings!' :
            'What an unusual age!';

console.log( message );



if (age < 3) {
    message = 'Hi, baby!';
} else if (age < 18) {
    message = 'Hello!';
} else if (age < 100) {
    message = 'Greetings!';
} else {
    message = 'What an unusual age!';
}

console.log( true || true );   // true
console.log( false || true );  // true
console.log( true || false );  // true
console.log( false || false ); // false

if (1 || 0) { // works just like if( true || false )
    console.log( 'truthy!' );
}


let hour = 9;

if (hour < 10 || hour > 18) {
    console.log( 'The office is closed.' );
}


let hour = 12;
let isWeekend = true;

if (hour < 10 || hour > 18 || isWeekend) {
    console.log( 'The office is closed.' ); // it is the weekend
}

console.log( 1 || 0 ); // 1 (1 is truthy)

console.log( null || 1 ); // 1 (1 is the first truthy value)
console.log( null || 0 || 1 ); // 1 (the first truthy value)

console.log( undefined || null || 0 ); // 0 (all falsy, returns the last value)



console.log( true && true );   // true
console.log( false && true );  // false
console.log( true && false );  // false
console.log( false && false ); // false

let hour = 12;
let minute = 30;

if (hour == 12 && minute == 30) {
    console.log( 'The time is 12:30' );
}


if (1 && 0) { // evaluated as true && false
    console.log( "won't work, because the result is falsy" );
}


// if the first operand is truthy,
// AND returns the second operand:
console.log( 1 && 0 ); // 0
console.log( 1 && 5 ); // 5

// if the first operand is falsy,
// AND returns it. The second operand is ignored
console.log( null && 5 ); // null
console.log( 0 && "no matter what" ); // 0