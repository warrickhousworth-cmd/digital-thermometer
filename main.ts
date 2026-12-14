let TempC = 0
let TempF = 0
basic.forever(function () {
    if (input.temperature() == 75) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # # # .
            . # # # .
            . . . . .
            `)
    } else if (input.temperature() < 75) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
    } else if (input.temperature() > 75) {
        basic.showLeds(`
            . . . . .
            . # # # .
            . # # # .
            . # # # .
            . . . . .
            `)
    }
})
basic.forever(function () {
    TempC = 0
    TempF = 0
    TempF = input.temperature() * 1.8 + 32
})
