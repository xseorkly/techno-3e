maqueen.motorStop(maqueen.Motors.All)
let actif = false
let gauche = 0
let droite = 0
let distance = 0
input.onButtonPressed(Button.A, function () {
    actif = true
})
input.onButtonPressed(Button.B, function () {
    actif = false
    maqueen.motorStop(maqueen.Motors.All)
})
basic.forever(function () {
    if (actif) {
        distance = maqueen.Ultrasonic()
        if (!(actif)) {
            maqueen.motorStop(maqueen.Motors.All)
        } else if (distance <= 0 || distance >= 500 || distance <= 20) {
            maqueen.motorStop(maqueen.Motors.All)
        } else {
            gauche = maqueen.readPatrol(maqueen.Patrol.PatrolLeft)
            droite = maqueen.readPatrol(maqueen.Patrol.PatrolRight)
            if (gauche == 0 && droite == 0) {
                maqueen.motorRun(maqueen.Motors.All, maqueen.Dir.CW, 60)
            } else if (gauche == 0 && droite == 1) {
                maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 0)
                maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 60)
            } else if (gauche == 1 && droite == 0) {
                maqueen.motorRun(maqueen.Motors.M1, maqueen.Dir.CW, 60)
                maqueen.motorRun(maqueen.Motors.M2, maqueen.Dir.CW, 0)
            } else {
                maqueen.motorStop(maqueen.Motors.All)
            }
        }
    }
    basic.pause(20)
})
