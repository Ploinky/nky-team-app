import match11 from './match11.json'
import match11Timeline from './match11_timeline.json'
import match12 from './match12.json'
import match12Timeline from './match12_timeline.json'
import match13 from './match13.json'
import match13Timeline from './match13_timeline.json'
import match14 from './match14.json'
import match14Timeline from './match14_timeline.json'
import match15 from './match15.json'
import match15Timeline from './match15_timeline.json'
import match16 from './match16.json'
import match16Timeline from './match16_timeline.json'
import match17 from './match17.json'
import match17Timeline from './match17_timeline.json'

const dips = {name: "Crazy Dips", tag: "DIPS", logo: "/static/dips.jpg"}
const agg = {name: "Always Good Games", tag: "AGG", logo: "/static/agg.jpg"}
const les = {name: "LES catgirls n reds", tag: "LES", logo: "/static/les.jpg"}

const spring2026Split = {
    teams: {
        dips
    },
    matches: [
        {matchData: match11, timeline: match11Timeline, vs: dips},
        {matchData: match12, timeline: match12Timeline, vs: dips},
        {matchData: match13, timeline: match13Timeline, vs: dips},
        {matchData: match14, timeline: match14Timeline, vs: agg},
        {matchData: match15, timeline: match15Timeline, vs: agg},
        {matchData: match16, timeline: match16Timeline, vs: les},
        {matchData: match17, timeline: match17Timeline, vs: les},
    ],
    name: "spring2025"
}

export {spring2026Split}