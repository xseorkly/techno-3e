maqueen.motorStop(maqueen.Motors.All)
let actif = false
let marche = false
let distance = 0
input.onButtonPressed(Button.A, function () {
    actif = true
    marche = false
})
input.onButtonPressed(Button.B, function () {
    actif = false
    maqueen.motorStop(maqueen.Motors.All)
})
basic.forever(function () {
    if (actif) {
        distance = maqueen.Ultrasonic()
        if (!(actif)) {
            marche = false
        } else if (distance <= 0 || distance >= 500) {
            marche = false
        } else if (distance <= 15) {
            marche = false
        } else if (distance >= 25) {
            marche = true
        }
        if (marche) {
            maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 50)
        } else {
            maqueen.motorStop(maqueen.Motors.All)
        }
    }
    basic.pause(50)
})
