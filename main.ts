// Code pour Me LED Matrix 8x16 (13412) sur Robit - Port J3
// Adresse I2C : 70 (0x46 en hexadécimal)

// ===== INITIALISATION =====
function initMatrix() {
    pins.i2cWriteNumber(70, 0, NumberFormat.UInt8LE, false)
    basic.pause(100)
}

// ===== EFFACER L'ÉCRAN =====
function clearScreen() {
    let buffer = pins.createBuffer(17)
    buffer[0] = 0x01
    for (let i = 1; i < 17; i++) {
        buffer[i] = 0x00
    }
    pins.i2cWriteBuffer(70, buffer, false)
}

// ===== VISAGE SOURIANT =====
function showHappy() {
    let face = pins.createBuffer(17)
    face[0] = 0x01   // Commande
    face[1] = 0x00
    face[2] = 0x00
    face[3] = 0x3C   // Oeil gauche
    face[4] = 0x00
    face[5] = 0x3C   // Oeil droit
    face[6] = 0x00
    face[7] = 0x00
    face[8] = 0x00
    face[9] = 0x00
    face[10] = 0x00
    face[11] = 0x40  // Sourire partie gauche
    face[12] = 0x02
    face[13] = 0x80  // Sourire partie droite
    face[14] = 0x01
    face[15] = 0x00
    face[16] = 0x00
    pins.i2cWriteBuffer(70, face, false)
}

// ===== VISAGE TRISTE =====
function showSad() {
    let face = pins.createBuffer(17)
    face[0] = 0x01
    face[1] = 0x00
    face[2] = 0x00
    face[3] = 0x3C   // Oeil gauche
    face[4] = 0x00
    face[5] = 0x3C   // Oeil droit
    face[6] = 0x00
    face[7] = 0x00
    face[8] = 0x00
    face[9] = 0x00
    face[10] = 0x00
    face[11] = 0x80  // Bouche triste inversée
    face[12] = 0x01
    face[13] = 0x40
    face[14] = 0x02
    face[15] = 0x00
    face[16] = 0x00
    pins.i2cWriteBuffer(70, face, false)
}

// ===== COEUR =====
function showHeart() {
    let heart = pins.createBuffer(17)
    heart[0] = 0x01
    heart[1] = 0x00
    heart[2] = 0x00
    heart[3] = 0x30
    heart[4] = 0x06
    heart[5] = 0x78
    heart[6] = 0x0F
    heart[7] = 0xFC
    heart[8] = 0x1F
    heart[9] = 0xFC
    heart[10] = 0x1F
    heart[11] = 0x78
    heart[12] = 0x0F
    heart[13] = 0x30
    heart[14] = 0x06
    heart[15] = 0x00
    heart[16] = 0x00
    pins.i2cWriteBuffer(70, heart, false)
}

// ===== PROGRAMME PRINCIPAL =====

// Au démarrage : initialiser et afficher un visage
initMatrix()
basic.pause(200)
showHappy()

// Bouton A : visage souriant
input.onButtonPressed(Button.A, function () {
    showHappy()
})

// Bouton B : visage triste
input.onButtonPressed(Button.B, function () {
    showSad()
})

// Bouton A+B : coeur
input.onButtonPressed(Button.AB, function () {
    showHeart()
})