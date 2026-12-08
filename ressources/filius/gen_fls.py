#!/usr/bin/env python3
"""
Génère les fichiers Filius (.fls) de l'activité « Les chemins de l'information — partie 3 ».

Un fichier .fls est une archive ZIP contenant projekt/konfiguration.xml, écrit par
java.beans.XMLEncoder. Ce format ne contient que ce qui diffère d'un objet construit
par défaut : on reproduit ici exactement la structure produite par Filius 2.x
(GUIKnotenItem / Kabel / GUIDocuItem), sans adresse MAC (Filius en attribue une
neuve à l'ouverture).

Usage : python3 gen_fls.py DOSSIER_SORTIE
"""
import ipaddress
import os
import sys
import zipfile
from xml.sax.saxutils import escape

M24, M16 = "255.255.255.0", "255.255.0.0"
VERSION = "Filius version: 2.4.1 (07.06.2023)"


# ---------------------------------------------------------------- modèle
class Net:
    def __init__(self, titre):
        self.titre = titre
        self.nodes = []      # dict(kind, name, x, y, ifaces=[{ip,mask,gw}])
        self.cables = []     # (nameA, nameB)
        self.docus = []      # dict(type, x, y, w, h, color, text, size)
        self.by = {}

    def _add(self, n):
        self.nodes.append(n)
        self.by[n["name"]] = n
        return n

    def host(self, name, x, y, ip=None, mask=None, gw=None, terminal=True):
        return self._add(dict(kind="Rechner", name=name, x=x, y=y, terminal=terminal,
                              ifaces=[dict(ip=ip, mask=mask, gw=gw)]))

    def switch(self, name, x, y):
        return self._add(dict(kind="Switch", name=name, x=x, y=y, ifaces=[]))

    def router(self, name, x, y, ifaces):
        return self._add(dict(kind="Vermittlungsrechner", name=name, x=x, y=y,
                              ifaces=[dict(ip=i[0] if i else None, mask=i[1] if i else None, gw=None)
                                      for i in ifaces]))

    def cable(self, a, b):
        assert a in self.by and b in self.by, (a, b)
        self.cables.append((a, b))

    def rect(self, x, y, w, h, color):
        self.docus.append(dict(type=1, x=x, y=y, w=w, h=h, color=color))

    def text(self, x, y, w, h, t, size=14):
        self.docus.append(dict(type=2, x=x, y=y, w=w, h=h, color=(20, 38, 43), text=t, size=size))


# ---------------------------------------------------------------- écriture XML
def _rect_xml(rid, x, y, w, h, ind):
    p = " " * ind
    out = [f'{p}<object class="java.awt.Rectangle" id="{rid}">']
    for f, v in (("x", x), ("y", y), ("width", w), ("height", h)):
        out += [f'{p} <void class="java.awt.Rectangle" method="getField">',
                f'{p}  <string>{f}</string>',
                f'{p}  <void method="set">',
                f'{p}   <object idref="{rid}"/>',
                f'{p}   <int>{v}</int>',
                f'{p}  </void>',
                f'{p} </void>']
    out.append(f'{p}</object>')
    return out


TYP = {"Rechner": "Ordinateur", "Switch": "Switch", "Vermittlungsrechner": "Routeur"}
SIZE = {"Rechner": (80, 92), "Switch": (90, 73), "Vermittlungsrechner": (98, 79)}


def to_xml(net):
    L = ['<?xml version="1.0" encoding="UTF-8"?>',
         '<java version="17" class="java.beans.XMLDecoder">',
         f' <string>{VERSION}</string>',
         ' <object class="java.util.LinkedList">']
    cnt = {}

    def nid(prefix):
        cnt[prefix] = cnt.get(prefix, -1) + 1
        return f"{prefix}{cnt[prefix]}"

    # ports utilisés par les câbles : pour chaque nœud, liste ordonnée
    port_use = {n["name"]: 0 for n in net.nodes}
    cable_ports = []
    for a, b in net.cables:
        pa = (a, port_use[a]); port_use[a] += 1
        pb = (b, port_use[b]); port_use[b] += 1
        cable_ports.append((pa, pb))
    for n in net.nodes:
        if n["kind"] == "Rechner" and port_use[n["name"]] > 1:
            raise ValueError("poste relié deux fois : " + n["name"])
        if n["kind"] == "Vermittlungsrechner" and port_use[n["name"]] > len(n["ifaces"]):
            raise ValueError("pas assez d'interfaces : " + n["name"])
    port_id = {}  # (name, k) -> id
    item_id = {}

    for n in net.nodes:
        gid = nid("GUIKnotenItem"); item_id[n["name"]] = gid
        w, h = SIZE[n["kind"]]
        L += ['  <void method="add">',
              f'   <object class="filius.gui.netzwerksicht.GUIKnotenItem" id="{gid}">',
              '    <void property="imageLabel">',
              '     <object class="filius.gui.netzwerksicht.JSidebarButton">',
              '      <void property="bounds">']
        L += _rect_xml(nid("Rectangle"), n["x"], n["y"], w, h, 7)
        L += ['      </void>',
              '      <void property="horizontalAlignment">',
              '       <object class="javax.swing.SwingConstants" field="CENTER"/>',
              '      </void>',
              '      <void property="text">',
              f'       <string>{escape(n["name"])}</string>',
              '      </void>',
              '      <void property="typ">',
              f'       <string>{TYP[n["kind"]]}</string>',
              '      </void>',
              '     </object>',
              '    </void>',
              '    <void property="knoten">']
        kid = nid(n["kind"])
        L.append(f'     <object class="filius.hardware.knoten.{n["kind"]}" id="{kid}">')
        if n["kind"] == "Switch":
            used = port_use[n["name"]]
            if used:
                L.append(f'      <void id="{nid("LinkedList")}" property="anschluesse">')
                for k in range(used):
                    pid = nid("Port"); port_id[(n["name"], k)] = pid
                    L.append(f'       <void id="{pid}" index="{k}"/>')
                L.append('      </void>')
            L += ['      <void property="name">', f'       <string>{escape(n["name"])}</string>', '      </void>']
        else:
            L += ['      <void property="name">', f'       <string>{escape(n["name"])}</string>', '      </void>']
            L.append(f'      <void id="{nid("LinkedList")}" property="netzwerkInterfaces">')
            for k, itf in enumerate(n["ifaces"]):
                body = []
                if itf.get("gw"):
                    body += ['<void property="gateway">', f' <string>{itf["gw"]}</string>', '</void>']
                if itf.get("ip"):
                    body += ['<void property="ip">', f' <string>{itf["ip"]}</string>', '</void>']
                if itf.get("mask") and itf["mask"] != M24:
                    body += ['<void property="subnetzMaske">', f' <string>{itf["mask"]}</string>', '</void>']
                pid = nid("Port"); port_id[(n["name"], k)] = pid
                body.append(f'<void id="{pid}" property="port"/>')
                niid = nid("NetzwerkInterface")
                if k == 0:
                    L.append(f'       <void id="{niid}" index="0">')
                    L += ['        ' + b for b in body]
                    L.append('       </void>')
                else:
                    L += ['       <void method="add">',
                          f'        <object class="filius.hardware.NetzwerkInterface" id="{niid}">']
                    L += ['         ' + b for b in body]
                    L += ['        </object>', '       </void>']
            L.append('      </void>')
            if n["kind"] == "Rechner" and n.get("terminal"):
                bs, ds, tn = nid("Betriebssystem"), nid("Dateisystem"), nid("DefaultMutableTreeNode")
                L += [f'      <void id="{bs}" property="systemSoftware">',
                      f'       <void id="{ds}" property="dateisystem">',
                      f'        <void id="{tn}" property="arbeitsVerzeichnis"/>',
                      '       </void>',
                      '       <void property="installierteAnwendungen">',
                      '        <void method="put">',
                      '         <string>filius.software.lokal.Terminal</string>',
                      '         <object class="filius.software.lokal.Terminal">',
                      '          <void property="aktuellerOrdner">',
                      f'           <object idref="{tn}"/>',
                      '          </void>',
                      '          <void property="systemSoftware">',
                      f'           <object idref="{bs}"/>',
                      '          </void>',
                      '         </object>',
                      '        </void>',
                      '       </void>',
                      '      </void>']
        L += ['     </object>', '    </void>', '   </object>', '  </void>']
    L.append(' </object>')

    # câbles
    L.append(' <object class="java.util.LinkedList">')
    for (pa, pb), (a, b) in zip(cable_ports, net.cables):
        na, nb = net.by[a], net.by[b]
        ca = (na["x"] + SIZE[na["kind"]][0] // 2, na["y"] + SIZE[na["kind"]][1] // 2)
        cb = (nb["x"] + SIZE[nb["kind"]][0] // 2, nb["y"] + SIZE[nb["kind"]][1] // 2)
        x, y = min(ca[0], cb[0]), min(ca[1], cb[1])
        w, h = max(abs(ca[0] - cb[0]), 1), max(abs(ca[1] - cb[1]), 1)
        L += ['  <void method="add">',
              f'   <object class="filius.gui.netzwerksicht.GUIKabelItem" id="{nid("GUIKabelItem")}">',
              '    <void property="dasKabel">',
              '     <object class="filius.hardware.Kabel">',
              '      <void property="anschluesse">',
              '       <array class="filius.hardware.Port" length="2">',
              '        <void index="0">', f'         <object idref="{port_id[pa]}"/>', '        </void>',
              '        <void index="1">', f'         <object idref="{port_id[pb]}"/>', '        </void>',
              '       </array>',
              '      </void>',
              '     </object>',
              '    </void>',
              '    <void property="kabelpanel">',
              '     <void property="bounds">']
        L += _rect_xml(nid("Rectangle"), x, y, w, h, 6)
        L += ['     </void>',
              '     <void property="ziel1">', f'      <object idref="{item_id[a]}"/>', '     </void>',
              '     <void property="ziel2">', f'      <object idref="{item_id[b]}"/>', '     </void>',
              '    </void>',
              '   </object>',
              '  </void>']
    L.append(' </object>')

    # documentation (zones et titres)
    L.append(' <object class="java.util.ArrayList">')
    for d in net.docus:
        r, g, b = d["color"]
        L += ['  <void method="add">',
              '   <object class="filius.gui.netzwerksicht.GUIDocuItem">',
              '    <void property="color">',
              '     <object class="java.awt.Color">',
              f'      <int>{r}</int>', f'      <int>{g}</int>', f'      <int>{b}</int>', '      <int>255</int>',
              '     </object>',
              '    </void>']
        if d["type"] == 2:
            L += ['    <void property="font">',
                  '     <object class="java.awt.Font">',
                  '      <string>Dialog</string>',
                  '      <int>1</int>',
                  f'      <int>{d["size"]}</int>',
                  '     </object>',
                  '    </void>']
        L += ['    <void property="height">', f'     <int>{d["h"]}</int>', '    </void>']
        if d["type"] == 2:
            L += ['    <void property="text">', f'     <string>{escape(d["text"])}</string>', '    </void>']
        L += ['    <void property="type">', f'     <int>{d["type"]}</int>', '    </void>',
              '    <void property="width">', f'     <int>{d["w"]}</int>', '    </void>',
              '    <void property="x">', f'     <int>{d["x"]}</int>', '    </void>',
              '    <void property="y">', f'     <int>{d["y"]}</int>', '    </void>',
              '   </object>',
              '  </void>']
    L.append(' </object>')
    L.append('</java>')
    return "\n".join(L) + "\n"


def save(net, path):
    xml = to_xml(net)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("projekt/anwendungen/EigeneAnwendungen.txt", "")
        z.writestr("projekt/konfiguration.xml", xml)
    return xml


# ---------------------------------------------------------------- vérification logique
DEFAULT_IP = "192.168.0.10"


def segments(net):
    """Domaines de diffusion : un switch et tout ce qui y est relié (les routeurs coupent)."""
    seg = {}
    for n in net.nodes:
        if n["kind"] == "Switch":
            seg[n["name"]] = n["name"]
    links = {}
    for a, b in net.cables:
        links.setdefault(a, []).append(b)
        links.setdefault(b, []).append(a)
    # (nœud, index d'interface) -> segment
    port_k = {n["name"]: 0 for n in net.nodes}
    where = {}
    for a, b in net.cables:
        for x, y in ((a, b), (b, a)):
            k = port_k[x]; port_k[x] += 1
            nx, ny = net.by[x], net.by[y]
            if nx["kind"] != "Switch":
                s = y if ny["kind"] == "Switch" else f"lien-{a}-{b}"
                where[(x, k)] = s
    return where


def addr(itf):
    ip = itf.get("ip") or DEFAULT_IP
    mask = itf.get("mask") or M24
    return ipaddress.ip_interface(f"{ip}/{mask}")


def ping(net, src, dst_ip):
    """Renvoie True si un ping de src vers dst_ip aboutit (aller et retour)."""
    where = segments(net)
    ifs = []  # (nœud, interface, segment, ipiface)
    for n in net.nodes:
        for k, itf in enumerate(n["ifaces"]):
            if (n["name"], k) in where:
                ifs.append((n, itf, where[(n["name"], k)], addr(itf)))

    def deliver(frm_node, frm_if, frm_seg, frm_addr, target, ttl=8):
        """frm envoie un paquet vers target ; renvoie l'interface d'arrivée finale (ou None)."""
        if ttl == 0:
            return None
        target = ipaddress.ip_address(target)
        if target in frm_addr.network:
            nexthop = target
        else:
            gw = frm_if.get("gw") if frm_node["kind"] == "Rechner" else None
            if frm_node["kind"] == "Vermittlungsrechner":
                # le routeur choisit l'interface dont le réseau contient la cible
                for (n, itf, s, a) in ifs:
                    if n is frm_node and target in a.network:
                        return deliver(n, itf, s, a, target, ttl - 1)
                return None
            if not gw:
                return None
            nexthop = ipaddress.ip_address(gw)
            if nexthop not in frm_addr.network:
                return None
        owners = [(n, itf, s, a) for (n, itf, s, a) in ifs if s == frm_seg and a.ip == nexthop and n is not frm_node]
        if len(owners) != 1:
            return None  # personne (ou plusieurs machines) ne répond à l'ARP
        n, itf, s, a = owners[0]
        if a.ip == target:
            return owners[0]
        if n["kind"] != "Vermittlungsrechner":
            return None
        for (n2, itf2, s2, a2) in ifs:  # adresse d'une autre interface du même routeur
            if n2 is n and a2.ip == target:
                return (n2, itf2, s2, a2)
        for (n2, itf2, s2, a2) in ifs:
            if n2 is n and target in a2.network:
                return deliver(n2, itf2, s2, a2, target, ttl - 1)
        return None

    s_node = net.by[src]
    mine = [(n, itf, s, a) for (n, itf, s, a) in ifs if n is s_node]
    if not mine:
        return False
    _, s_if, s_seg, s_addr = mine[0]
    dups = [1 for (n, itf, s, a) in ifs if a.ip == ipaddress.ip_address(dst_ip)]
    if len(dups) > 1:
        return False
    arr = deliver(s_node, s_if, s_seg, s_addr, dst_ip)
    if not arr:
        return False
    d_node, d_if, d_seg, d_addr = arr
    back = deliver(d_node, d_if, d_seg, d_addr, str(s_addr.ip))
    return bool(back) and back[0] is s_node


# ---------------------------------------------------------------- réseaux
C_TECHNO, C_CDI, C_PROF, C_SERV = (226, 239, 238), (253, 240, 222), (232, 236, 250), (253, 236, 242)


def college(titre, net3, gw_last, conf, labels, n_if=4):
    n = Net(titre)
    n.rect(20, 60, 430, 250, C_TECHNO); n.rect(650, 60, 430, 250, C_CDI)
    n.rect(20, 420, 430, 250, C_PROF); n.rect(650, 420, 430, 250, C_SERV)
    n.text(20, 12, 1060, 34, titre, 18)
    n.text(30, 66, 410, 26, labels[0]); n.text(660, 66, 410, 26, labels[1])
    n.text(30, 640, 410, 26, labels[2]); n.text(660, 640, 410, 26, labels[3])
    pcs = ("TECHNO", "CDI", "PROF")
    zones = ((20, 60), (650, 60), (20, 420))
    h1, h2 = (1, 2) if gw_last != 1 else (10, 11)
    for z, (p, (zx, zy)) in enumerate(zip(pcs, zones)):
        haut = z < 2
        yp = zy + 100 if haut else zy + 150
        ys = zy + 200 if haut else zy + 40
        gw = f"{net3[z]}.{gw_last}" if conf else None
        mk = M24 if conf else None
        n.host(f"{p}-01", zx + 40, yp, f"{net3[z]}.{h1}" if conf else None, mk, gw)
        n.host(f"{p}-02", zx + 175, yp, f"{net3[z]}.{h2}" if conf else None, mk, gw)
        n.host(f"IMP-{p}", zx + 310, yp, f"{net3[z]}.50" if conf else None, mk, gw)
        n.switch(f"SWITCH-{p}", zx + 185, ys)
    n.host("SERVEUR", 830, 570, f"{net3[3]}.10" if conf else None, M24 if conf else None,
           f"{net3[3]}.{gw_last}" if conf else None)
    n.switch("SWITCH-SERVEURS", 835, 460)
    ifs = [([f"{net3[i]}.{gw_last}", M24] if conf else None) for i in range(4)] + [None] * (n_if - 4)
    n.router("ROUTEUR", 530, 335, ifs)
    for s in ("SWITCH-TECHNO", "SWITCH-CDI", "SWITCH-PROF", "SWITCH-SERVEURS"):
        n.cable("ROUTEUR", s)
    for p in pcs:
        for h in (f"{p}-01", f"{p}-02", f"IMP-{p}"):
            n.cable(h, f"SWITCH-{p}")
    n.cable("SERVEUR", "SWITCH-SERVEURS")
    return n


def itf(net, name, k=0):
    return net.by[name]["ifaces"][k]


def build(out):
    net_main = ("192.168.10", "192.168.20", "192.168.30", "192.168.40")
    lab_main = ("Salle de technologie — réseau 192.168.10.0 / 255.255.255.0",
                "CDI — réseau 192.168.20.0 / 255.255.255.0",
                "Salle des professeurs — réseau 192.168.30.0 / 255.255.255.0",
                "Salle des serveurs — réseau 192.168.40.0 / 255.255.255.0")
    net_t = ("192.168.1", "192.168.2", "192.168.3", "192.168.4")
    lab_t = ("Salle de technologie — réseau 192.168.1.0", "CDI — réseau 192.168.2.0",
             "Salle des professeurs — réseau 192.168.3.0", "Salle des serveurs — réseau 192.168.4.0")
    files = {}

    files["p3-depart-reseau-college.fls"] = college(
        "Collège — fichier de départ : tout est câblé, rien n'est configuré", net_main, 254, False, lab_main)

    files["p3-corrige-reseau-college.fls"] = college(
        "Collège — réseau configuré (corrigé professeur)", net_main, 254, True, lab_main)

    d = college("Collège agrandi — corrigé du défi (espace administratif)", net_main, 254, True, lab_main, n_if=5)
    itf(d, "ROUTEUR", 4).update(ip="192.168.50.254", mask=M24)
    d.rect(1150, 240, 520, 250, (236, 246, 228))
    d.text(1160, 246, 500, 26, "Administration — réseau 192.168.50.0 / 255.255.255.0")
    for i in range(1, 5):
        d.host(f"ADMIN-0{i}", 1165 + (i - 1) * 120, 290, f"192.168.50.{i}", M24, "192.168.50.254")
    d.switch("SWITCH-ADMIN", 1290, 400)
    d.host("IMP-ADMIN", 1520, 400, "192.168.50.50", M24, "192.168.50.254")
    d.cable("ROUTEUR", "SWITCH-ADMIN")
    for i in range(1, 5):
        d.cable(f"ADMIN-0{i}", "SWITCH-ADMIN")
    d.cable("IMP-ADMIN", "SWITCH-ADMIN")
    files["p3-corrige-defi-administration.fls"] = d

    e = Net("Expérience : le masque de sous-réseau")
    e.rect(40, 70, 640, 300, C_TECHNO)
    e.text(40, 14, 900, 30, "Expérience : le masque de sous-réseau", 18)
    e.text(50, 76, 620, 26, "Deux postes reliés au même switch — aucun routeur")
    e.host("POSTE-A", 90, 150, "192.168.10.1", M24)
    e.host("POSTE-B", 540, 150, "192.168.20.1", M24)
    e.switch("SWITCH", 320, 270)
    e.cable("POSTE-A", "SWITCH"); e.cable("POSTE-B", "SWITCH")
    files["p3-experience-masques.fls"] = e

    t1 = college("Collège Lumière — ticket n° 1 : l'imprimante du CDI ne répond plus", net_t, 1, True, lab_t)
    itf(t1, "IMP-CDI")["ip"] = "192.168.12.50"
    files["p3-ticket1-imprimante-cdi.fls"] = t1

    t2 = college("Collège Lumière — ticket n° 2 : deux postes ont la même adresse", net_t, 1, True, lab_t)
    itf(t2, "TECHNO-02")["ip"] = "192.168.1.10"
    files["p3-ticket2-adresse-en-double.fls"] = t2

    t3 = college("Collège Lumière — ticket n° 3 : la salle des professeurs est isolée", net_t, 1, True, lab_t)
    for h in ("PROF-01", "PROF-02", "IMP-PROF"):
        itf(t3, h)["gw"] = "192.168.1.1"
    files["p3-ticket3-salle-des-profs.fls"] = t3

    t4 = college("Collège Lumière — ticket n° 4 : un poste ne joint plus le CDI", net_t, 1, True, lab_t)
    itf(t4, "TECHNO-01")["mask"] = M16
    files["p3-ticket4-masque.fls"] = t4

    t5 = college("Collège Lumière — ticket n° 5 : la salle de technologie n'imprime plus", net_t, 1, True, lab_t)
    t5.cables.remove(("IMP-TECHNO", "SWITCH-TECHNO"))
    files["p3-ticket5-imprimante-techno.fls"] = t5

    for name, net in files.items():
        save(net, os.path.join(out, name))
        print(f"écrit  {name:40s} {len(net.nodes):2d} équipements, {len(net.cables):2d} câbles")
    return files


# ---------------------------------------------------------------- contrôles attendus
def check(files):
    ok = True

    def expect(fname, src, dst, want):
        nonlocal ok
        got = ping(files[fname], src, dst)
        flag = "ok " if got == want else "ÉCHEC"
        if got != want:
            ok = False
        print(f"  {flag} {fname:38s} {src:10s} -> {dst:15s} attendu {'réussi' if want else 'échoue'}")

    pv = [("TECHNO-01", "192.168.10.2"), ("TECHNO-01", "192.168.10.50"), ("CDI-01", "192.168.20.50"),
          ("PROF-01", "192.168.30.50"), ("TECHNO-01", "192.168.20.1"), ("CDI-01", "192.168.30.1"),
          ("PROF-01", "192.168.40.10"), ("TECHNO-01", "192.168.40.10"),
          ("TECHNO-01", "192.168.10.254"), ("SERVEUR", "192.168.10.50")]
    for s, d in pv:
        expect("p3-corrige-reseau-college.fls", s, d, True)
    for s, d in pv:
        expect("p3-corrige-defi-administration.fls", s, d, True)
    for s, d in [("ADMIN-01", "192.168.40.10"), ("ADMIN-04", "192.168.50.50"), ("TECHNO-02", "192.168.50.3")]:
        expect("p3-corrige-defi-administration.fls", s, d, True)
    # départ : tous à 192.168.0.10 → rien ne fonctionne
    expect("p3-depart-reseau-college.fls", "TECHNO-01", "192.168.10.2", False)

    # expérience des masques
    e = files["p3-experience-masques.fls"]
    expect("p3-experience-masques.fls", "POSTE-A", "192.168.20.1", False)
    for h in ("POSTE-A", "POSTE-B"):
        itf(e, h)["mask"] = M16
    expect("p3-experience-masques.fls", "POSTE-A", "192.168.20.1", True)
    for h in ("POSTE-A", "POSTE-B"):
        itf(e, h)["mask"] = M24
    itf(e, "POSTE-A")["mask"] = M16  # un seul poste modifié : l'aller passe, pas le retour
    expect("p3-experience-masques.fls", "POSTE-A", "192.168.20.1", False)
    itf(e, "POSTE-A")["mask"] = M24

    # tickets : symptôme présent, le reste fonctionne
    expect("p3-ticket1-imprimante-cdi.fls", "CDI-01", "192.168.2.50", False)
    expect("p3-ticket1-imprimante-cdi.fls", "CDI-01", "192.168.12.50", False)
    expect("p3-ticket1-imprimante-cdi.fls", "CDI-01", "192.168.2.11", True)
    expect("p3-ticket1-imprimante-cdi.fls", "CDI-01", "192.168.4.10", True)

    expect("p3-ticket2-adresse-en-double.fls", "CDI-01", "192.168.1.11", False)
    expect("p3-ticket2-adresse-en-double.fls", "CDI-01", "192.168.1.10", False)
    expect("p3-ticket2-adresse-en-double.fls", "CDI-01", "192.168.1.50", True)

    expect("p3-ticket3-salle-des-profs.fls", "PROF-01", "192.168.3.50", True)
    expect("p3-ticket3-salle-des-profs.fls", "PROF-01", "192.168.4.10", False)
    expect("p3-ticket3-salle-des-profs.fls", "PROF-01", "192.168.3.1", True)

    expect("p3-ticket4-masque.fls", "TECHNO-01", "192.168.1.11", True)
    expect("p3-ticket4-masque.fls", "TECHNO-01", "192.168.2.10", False)
    expect("p3-ticket4-masque.fls", "TECHNO-02", "192.168.2.10", True)

    expect("p3-ticket5-imprimante-techno.fls", "TECHNO-01", "192.168.1.50", False)
    expect("p3-ticket5-imprimante-techno.fls", "TECHNO-01", "192.168.1.11", True)

    # chaque ticket réparé redonne un réseau complet
    fixes = {
        "p3-ticket1-imprimante-cdi.fls": lambda n: itf(n, "IMP-CDI").update(ip="192.168.2.50"),
        "p3-ticket2-adresse-en-double.fls": lambda n: itf(n, "TECHNO-02").update(ip="192.168.1.11"),
        "p3-ticket3-salle-des-profs.fls": lambda n: [itf(n, h).update(gw="192.168.3.1")
                                                    for h in ("PROF-01", "PROF-02", "IMP-PROF")],
        "p3-ticket4-masque.fls": lambda n: itf(n, "TECHNO-01").update(mask=M24),
        "p3-ticket5-imprimante-techno.fls": lambda n: n.cable("IMP-TECHNO", "SWITCH-TECHNO"),
    }
    for f, fix in fixes.items():
        fix(files[f])
        for s, d in [("TECHNO-01", "192.168.1.11"), ("TECHNO-02", "192.168.2.50"), ("CDI-01", "192.168.3.1"),
                     ("PROF-01", "192.168.4.10"), ("TECHNO-01", "192.168.2.10"), ("SERVEUR", "192.168.1.10"),
                     ("IMP-PROF", "192.168.2.50"), ("CDI-02", "192.168.1.11")]:
            got = ping(files[f], s, d)
            if not got:
                ok = False
                print(f"  ÉCHEC {f} réparé : {s} -> {d}")
    print("Réparations des tickets : " + ("toutes valides" if ok else "problème"))
    return ok


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "out"
    fs = build(out)
    print("\nVérification logique des pings :")
    sys.exit(0 if check(fs) else 1)
