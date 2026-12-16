# You Write Faster. Do You Ship Faster?: Agentic Development on One Grid

> After 40 minutes, a developer, a product owner or a manager can sketch the grid from generator to lit street and point to where their team loses power.

Audience: developers, product owners, managers. Length: 40 minutes. Languages: en.
Sources: METR 2025, METR 2026, Chen & Stratton 2026, Agarwal et al. 2026, Gloaguen et al. 2026, (Im)Paired Programming 2026.
Questions:
- speed: Faster or not | Are we faster, or do we only feel it?
- instruct: Instruct | What does the agent need to know?
- forbid: Forbid | What must the agent never reach?
- block: Block | What stops a fault before a human sees it?
- prove: Prove | What evidence comes with the change?
- measure: Measure | What actually reaches users?

## Act 1: The surge

**s01: You Write Faster. Do You Ship Faster?**
*Wide shot of the whole grid, dark: one generator turning, one lit window at the far end.*
This talk follows one ticket from the generator to the street. Keep one question in mind: where does the power go?

**s02: Feeling Is Not Measuring**
*Close on a meter: the needle swings high, the counter on its dial reads low.*
In 2025, experienced developers felt faster with AI and measured 19% slower. The 2026 follow-up points the other way, but its authors call the signal unreliable. · answers: speed · source: METR 2025, METR 2026

**s03: Generation Just Multiplied**
*Pull back to the turbine; once the camera has landed, the nuclear plant rises, then the solar field, each running as it arrives; the current rises.*
Autocomplete suggested a line. Agents take a task, and several run at once. The model is the turbine; your work is the grid around it.

**s04: The Line Overheats**
*Follow the current to the single outgoing line, which sags deeply and glows.*
Across 655 firms, agents raised pull requests by 35.7%. Resolved issues rose 13.7%, a borderline result, and time from submission to merge grew 56.1%. The line is human review. · answers: speed, measure · source: Chen & Stratton 2026

**s05: More Power, More Noise**
*Close on the line: small sparks in the energy colour, a flickering window.*
In open-source projects, agent adoption raised static-analysis warnings by 18% and cognitive complexity by 39%. Power that damages the network is not progress. · answers: measure · source: Agarwal et al. 2026

## Act 2: Build the grid

**s06: One Ticket, One Current**
*A single pulse leaves a generator; the camera rides with it.*
We take one ordinary ticket and build the grid it travels through, in four moves: instruct, forbid, block, prove.
*Beat 2: the substation's floor stands out and everything else fades: the harness.*

**s07: Instruct: Write the Spec First**
*The pulse reaches the substation; in its control kiosk, the voltage regulator shows its setpoint and tolerance band.*
Plan before delegating any change that spans several files. Product owners, your acceptance criteria are the setpoint. For a one-line fix, skip the ceremony. · answers: instruct
*Beat 2: the approved switching programme lights beside the regulator, every step ticked.*

**s08: Instruct: Less Context, Better Chosen**
*Inside the substation, every step of the capacitor bank is switched in, and its busbar runs hot.*
Context files do not generally raise task success, and they add more than 20% to inference cost. Write only what the agent cannot find in the code, and load the rest on demand. · answers: instruct · source: Gloaguen et al. 2026
*Beat 2: only the base step stays in.*
*Beat 3: one more step switches in for the pulse, then out.*

**s09: Forbid: Fence the Compound**
*A fence and a gate rise around the substation; a lockout hasp with several padlocks holds the gate.*
A prompt asks; a sandbox enforces. Limit files, network and credentials. · answers: forbid

**s10: Block: Let the Breaker Trip**
*A breaker in each bay opens on a faulty pulse; the others stay closed.*
Tests, types, linters and hooks cut a fault before a colleague sees it. Each repeated mistake earns a new breaker. · answers: block

**s11: Prove: Bring the Evidence**
*A test bench beside the line reads the pulse before it leaves.*
The change arrives with its proof: tests run, a review by an agent with fresh context, mutation testing to check the tests themselves. · answers: prove

**s12: Watch the Breaker Trip**
*A screen on the control desk replays a terminal session.*
Plan, code, failing test, fix, fresh review. Two minutes, recorded, no live risk. · answers: instruct, block, prove

**s13: Several Generators, One Attention**
*The generators light in parallel; the one control desk facing them shows the grid map.*
Parallel agents pay off on independent tasks. Isolate each one, and start no more than you can review. · answers: prove

**s14: You Hold the Selector**
*Close on the desk: a rotary selector with five positions.*
*Beat 2: beside the selector, a rack of plug-in modules set in the desk: the extensions. Two are wired live.*
Human, assisted, executed, autonomous, never delegated. Turn it up when evidence earns it, and back when it does not. Every plugin, tool server or extension you add runs with the agent's rights: treat it as part of your supply chain. · answers: forbid, prove

## Act 3: Keep the lights on

**s15: Long Lines Lose Heat**
*The line glows along its length.*
Tokens are your line losses. Long sessions, bloated context and the largest model for every task all burn budget.

**s16: Your Speed, Their Queue**
*The line thickens with waiting pulses in front of the transformer.*
Keep pull requests small enough to review in one sitting. Managers, review time is capacity: plan it and protect it. · answers: block, measure

**s17: When Nobody Knows the Wiring**
*Wide on the whole grid in blackout: the street goes dark and the desk's map screen is empty.*
In a study of 54 students, agents made the first task faster and weakened understanding of the code. Read what you submit: the understanding you skip is debt. Beat 2: plan a backup supply, a second model provider or a model you host, as a hospital keeps a standby generator. · source: (Im)Paired Programming 2026

## Act 4: Read the meter

**s18: Count What Reaches the Street**
*The meter at the end of the line; windows light one by one.*
Lines of code measure generation. Track delivered tickets, time to merge and rework, against a baseline you record now. · answers: measure

**s19: Monday Morning**
*Wide on the grid; the substation lights (product owners).*
Developers: give every task a check the agent can run. Product owners: write acceptance criteria an agent can test. Managers: measure review time.
*Beat 2: the breakers and the test bench light (developers).*
*Beat 3: the meter lights (managers).*

**s20: Where Do You Lose Power?**
*Pull back to the whole grid, lit, every part named; the substation's floor is named the harness.*
Instruct, forbid, block, prove, then read the meter. Point to the part your team is missing. · answers: speed, instruct, forbid, block, prove, measure
