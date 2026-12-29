/**
 * Lecture d'un champ ThingSpeak pour la micro:bit avec le module Grove WiFi 8266.
 * Complète l'extension Cytron ESP8266. Pendant l'attente réseau, le programme
 * rend la main (pause) : les boutons restent actifs.
 */
//% color=#0E6E6B icon="\uf0c2" block="Commande ThingSpeak"
namespace commandeThingSpeak {
    let recu = ""
    let reussie = false

    function attendre(texte: string, delai: number): boolean {
        const debut = input.runningTime()
        while (input.runningTime() - debut < delai) {
            recu += serial.readString()
            if (recu.includes(texte)) return true
            basic.pause(10)
        }
        return false
    }

    /**
     * Lit la dernière valeur d'un champ. Renvoie -1 si la lecture échoue.
     * @param canal numéro du canal (Channel ID)
     * @param champ numéro du champ, eg: 1
     * @param cle Read API Key (laisser vide si le canal est public)
     */
    //% block="lire ThingSpeak canal %canal champ %champ clé de lecture %cle"
    //% champ.min=1 champ.max=8 champ.defl=1
    //% inlineInputMode=external
    export function lireChamp(canal: string, champ: number, cle: string): number {
        reussie = false
        recu = ""
        esp8266.sendCommand("AT+CIPSTART=\"TCP\",\"api.thingspeak.com\",80")
        if (!attendre("OK", 5000)) {
            esp8266.sendCommand("AT+CIPCLOSE")
            return -1
        }
        let requete = "GET /channels/" + canal + "/fields/" + champ + "/last.txt"
        if (cle.length > 0) requete += "?api_key=" + cle
        recu = ""
        esp8266.sendCommand("AT+CIPSEND=" + (requete.length + 2))
        if (!attendre(">", 2000)) {
            esp8266.sendCommand("AT+CIPCLOSE")
            return -1
        }
        recu = ""
        esp8266.sendCommand(requete)
        if (!attendre("CLOSED", 5000)) {
            esp8266.sendCommand("AT+CIPCLOSE")
            return -1
        }
        // Réponse attendue : +IPD,<longueur>:<valeur>CLOSED
        const ipd = recu.indexOf("+IPD")
        if (ipd < 0) return -1
        const debutCorps = recu.indexOf(":", ipd) + 1
        const valeur = parseInt(recu.slice(debutCorps, recu.indexOf("CLOSED", debutCorps)))
        // ThingSpeak renvoie -1 si le canal est privé et la clé absente ou fausse
        if (isNaN(valeur) || valeur < 0) return -1
        reussie = true
        return valeur
    }

    /** Vrai si la dernière lecture a réussi. */
    //% block="lecture ThingSpeak réussie"
    export function lectureReussie(): boolean {
        return reussie
    }
}
