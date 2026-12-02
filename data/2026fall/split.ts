import match1 from "./match1.json"
import match1Timeline from "./match1_timeline.json"
import match2 from "./match2.json"
import match2Timeline from "./match2_timeline.json"
import match3 from "./match3.json"
import match3Timeline from "./match3_timeline.json"
import match4 from "./match4.json"
import match4Timeline from "./match4_timeline.json"
import match5 from "./match5.json"
import match5Timeline from "./match5_timeline.json"
import match6 from "./match6.json"
import match6Timeline from "./match6_timeline.json"
import match7 from "./match7.json"
import match7Timeline from "./match7_timeline.json"
import match8 from "./match8.json"
import match8Timeline from "./match8_timeline.json"
import match9 from "./match9.json"
import match9Timeline from "./match9_timeline.json"
import match10 from "./match10.json"
import match10Timeline from "./match10_timeline.json"
import match11 from "./match11.json"
import match11Timeline from "./match11_timeline.json"
import match12 from "./match12.json"
import match12Timeline from "./match12_timeline.json"

const t4 = {name: "Tris4", tag: "T4", logo: "/static/t4.jpg"}
const tld_hexg = {name: "TLD Hexgate Guardians", tag: "TLD HexG", logo: "/static/tld_hexg.jpg"}
const bbl = {name: "BingBongLows", tag: "BBL", logo: "/static/bbl.jpg"}
const msg = {name: "Maniacal Simulacra Gaming", tag: "MSG", logo: "/static/msg.jpg"}
const smv = {name: "SMV", tag: "SMV", logo: "/static/smv.jpg"}

const fall2026Split = {
    teams: {
        t4
    },
    matches: [
        {matchData: match1, timeline: match1Timeline, vs: t4},
        {matchData: match2, timeline: match2Timeline, vs: t4},
        {matchData: match3, timeline: match3Timeline, vs: t4},
        {matchData: match4, timeline: match4Timeline, vs: tld_hexg},
        {matchData: match5, timeline: match5Timeline, vs: tld_hexg},
        {matchData: match6, timeline: match6Timeline, vs: bbl},
        {matchData: match7, timeline: match7Timeline, vs: bbl},
        {matchData: match8, timeline: match8Timeline, vs: bbl},
        {matchData: match9, timeline: match9Timeline, vs: msg},
        {matchData: match10, timeline: match10Timeline, vs: msg},
        {matchData: match11, timeline: match11Timeline, vs: smv},
        {matchData: match12, timeline: match12Timeline, vs: smv},
    ],
    name: "fall2026"
}

export {fall2026Split}