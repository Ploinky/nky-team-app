import { Split } from "../global";
import { fall2025Split } from "./2025fall/split";
import { summer2024Split } from "./2024summer/split";
import { winter2025Split } from "./2025winter/split";
import { spring2026Split } from "./2025spring/split";
import { fall2026Split } from "./2026fall/split";

const splits: Split[] = [
    summer2024Split,
    fall2025Split,
    winter2025Split,
    spring2026Split,
    fall2026Split,
];

export {splits}