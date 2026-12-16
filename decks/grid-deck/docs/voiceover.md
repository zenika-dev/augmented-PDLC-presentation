# Voiceover EN · You Write Faster. Do You Ship Faster? (v0)

Spoken script, in English, for the deck's 20 stops. Target: 39 minutes of talk, then one minute of questions; about 4,600 spoken words, some 37 minutes at 125 words a minute, which leaves room for the clicks and camera moves.

- `## N · Title (#N) · m:ss`: the stop, its number on the counter, its length. The clock follows `docs/stop-map.md`.
- `> On screen:` describes what the room sees. `> Presenter only:` is never said aloud.
- `**▸ click · #N.b · …**` marks a beat: the text after it goes with the click.
- s12 replays the recorded session on the control desk's left screen. Its cues follow the replay's clock, not the deck's.
- `⟦? …⟧` marks a point for the owner to decide; nothing in it is invented. The full list closes the document.
- Figures: only those of the sources in `docs/model.md`, each source named aloud once, the way the footer names it.
- Vocabulary: line, pole, breaker, generators, substation. Never "power line", "feeder", "disconnector", "isolator", "production centre".
- If a grid expert objects to a detail, the accepted simplifications in `docs/model.md` are deliberate. Say so, and move on.

---

## 1 · You Write Faster. Do You Ship Faster? (#1) · 1:00

> On screen: the whole grid in outline, dark, from generator to street. One turbine turns. At the far end, one window is lit.

Agents produce code faster than any of us can type. You have felt it. The title asks the question that matters to the people at the other end: do we ship faster?

For the next forty minutes, we will draw one electricity grid. On the left, the generators. Those are your AI agents. On the right, a street. That is your users. Everything in between is what your team builds around the agents.

We will follow one ticket from one end to the other. Keep one question in mind the whole way. Where does the power go?

At the far end, one window is lit: one piece of work that reached a user. The rest of this talk is about reaching the others.

---

## 2 · Feeling Is Not Measuring (#2) · 2:00

> On screen: close on a meter on a house wall. The needle swings high. The counter on its dial reads low.

This meter gives two readings. The needle is what you feel. The counter is what you deliver. Watch them disagree.

In 2025, METR ran a controlled study. Sixteen experienced open-source developers worked on 246 real issues, in their own large repositories, with the tools of early 2025. Before they started, they expected AI to make them 24% faster. When they finished, they still believed it had made them 20% faster.

Measured, they took 19% longer.

Not a smaller gain than they hoped. A loss.

These were not careless people. They knew their code better than anyone in the world. And their feeling pointed the wrong way.

The authors are careful, and so should we be. They do not claim that AI never speeds developers up. Their result holds for experienced developers, on their own large codebases, with early-2025 tools.

In February 2026, METR published an update. The point estimates now suggest a speed-up: about 18% for the developers who came back, about 4% for new ones. But the confidence intervals include zero. The authors themselves call the data an unreliable signal.

That leaves us without a verdict on AI. It leaves us with a lesson about ourselves. The needle moves on its own. The counter moves only when someone reads it. This talk is about reading the counter.

So ask which of the two your team reads today. If it is the needle, you are in good company. So were sixteen experienced developers.

---

## 3 · Generation Just Multiplied (#3) · 2:00

> On screen: the camera pulls back to the turbine. Once it has landed, the nuclear plant rises on the horizon with its transmission line, then the solar field and its inverter. All three run; the current rises in the conductors.

Two years ago, generation meant autocomplete. It suggested a line. You accepted it or you did not, and you stayed at the keyboard the whole time.

Agents work differently. You hand one a whole task. It reads the code, edits several files, runs the tests and comes back with a result. And you can start several at once. While one agent writes a migration, another fixes a test and a third drafts the documentation. You are no longer the only source of code in your repository.

That is what these generators are. Each one is an agent. The nuclear plant, the turbine, the solar field: three agents, each powered by a model. The model is what drives the generator. You do not build it. You choose it.

Everything else is yours: the instructions, the sandbox, the checks, the review, the users at the end. That engineering is the grid that carries the agents' output.

Now start them all.

The current rises. Three agents running side by side, each on its own task, each pushing work into the grid. That is the surge. Generation just multiplied.

Notice what changed. Nothing else on the table moved. Only the generators. Everything we see next follows from that one fact.

The question is whether the grid behind it was built for this load. Your team's grid was built for one generator: a person at a keyboard, writing one change at a time. Let us see what happens to it.

---

## 4 · The Line Overheats (#4) · 3:00

> On screen: the camera follows the current to the one outgoing line at the substation's outlet. The line sags deeper and glows.

Follow the work. Every change the agents produce ends up in one place: human review.

Review has a capacity, as a line has a rating. Push more changes through it than it was built for, and changes wait longer for review. That is the sag you are watching.

In this drawing, the line is human review. It is your team's capacity to read a change, understand it and approve it. And you have one. However many generators you start, everything they produce goes through the same people.

Here is what an overloaded line looks like in data. Chen and Stratton wrote a Harvard job market paper in 2026. It is not peer reviewed yet, so hold it with that in mind. But its scale is rare. They used engineering data from Jellyfish: 655 firms, 720,542 workers.

When those firms adopted coding agents, pull requests opened rose by 35.7%. That is the generators.

Jira issues resolved rose by 13.7%, and that result is only borderline significant. That is what reached the street.

And the time from review submission to merge grew by 56.1%. Pull requests waited longer in the backlog: up 59.9%. They spent longer in active review: up 58.5%.

The authors' own conclusion fits in one line. "Code review becomes the bottleneck."

Read those numbers again, in order. The largest rise is not in what we produce. It is in waiting.

The generators did their job. The line did not grow. Adding generators adds no reviewers. The same people face more pull requests, written faster than they can read them. When generation outruns the line, the extra power does not reach the street. It turns into heat, and into waiting.

Developers, that heat is the pull request nobody has opened yet. Managers, it is the senior engineer whose week disappears into reviews.

Keep this line in mind. We will come back to it twice before the end.

---

## 5 · More Power, More Noise (#5) · 1:00

> On screen: close on the line. Small red sparks run along it. In the street, one window flickers.

Overload is one problem. Noise is another.

Agarwal, He and Vasilescu studied open-source repositories in 2026. They compared projects that adopted a coding agent with projects that did not, before and after. After adoption, static-analysis warnings rose by roughly 18%. Cognitive complexity rose by roughly 39%. And it did not fade. The authors describe a sustained technical debt, induced by the agent.

Static-analysis warnings are the faults a tool can already see. Cognitive complexity measures how hard the code is for a person to follow. Both rose, and both land on the next person who reads the code: on the line.

More warnings and more complexity look like activity. They are damage: code that is harder to work with. That is the noise on the line, and why the window flickers.

Output that damages the codebase is not progress.

---

## 6 · One Ticket, One Current (#6) · 1:00

> On screen: a single red pulse leaves a generator. The camera rides along with it.

So more agents will not fix this. Better engineering around them will. Let us build it, part by part, with one ordinary ticket.

The red pulse is that ticket. Say: add off-peak pricing to an electricity bill. You will see that one again.

We build the grid it travels through in four moves. Instruct: tell the agent what you want. Forbid: decide what it must never reach. Block: stop a fault before a human sees it. Prove: bring the evidence with the change.

Each move adds one part to the grid, and each part answers one question. What does the agent need to know? What must it never reach? What stops a fault before a human sees it? What evidence comes with the change? You will see those questions light up at the top of the screen.

Instruct, forbid, block, prove. Then we read the meter.

**▸ click · #6.2 · the harness**

A substation makes no power. It decides what reaches the street: the voltage at each house, the load a district can take, and it cuts a faulty line. Everything your team builds around the agents does the same for their code: that is the harness. The instructions, the sandbox, the permissions, the checks, the evidence. It decides what ships. The four moves build it. Human review comes after it.

---

## 7 · Instruct: Write the Spec First (#7) · 3:00

> On screen: the spec, drawn as a dial whose needle stays inside a band around its setpoint.

First stop: the substation, and a first question: what must the street receive? The regulator in this kiosk holds the voltage the houses need.

An agent with no instructions still produces code. It just goes nowhere useful. For an agent, the setpoint is the spec: what the change must deliver, what done looks like, which part of the code it should touch. Then comes the how. That is the first move: instruct.

Product owners, this part of the grid is yours. Your acceptance criteria are the setpoint. A setpoint is the value a control system holds to. If the criteria are vague, the agent picks its own setpoint, and it picks with confidence. If they are precise, the agent has something to aim at, and the reviewer has something to check against. The reviewer stops asking whether the change looks right, and starts asking whether it meets the criteria. The second question has an answer.

So write them as if a machine had to test them. Not "the bill should be correct". Instead: "each line is rounded to whole cents, half up, and the total is the sum of the rounded lines." Keep that rule in mind, too.

**▸ click · #7.2 · the plan, every step ticked**

Then the plan. The agent writes it, you approve it, and only then does it touch the code. That is the habit to build. Before you delegate a change that spans several files, ask the agent for a plan, and read it. The agent in our demo has a planning command; you will see it in a few minutes.

A plan is one page. A wrong diff across a dozen files is an afternoon of review, and that afternoon comes out of the line we just watched overheat. A plan fixes the direction while it is still cheap to change.

A useful plan names the files it will touch, the order of the steps and the way it will check the result. If one of the three is missing, you found the problem before a single line was written.

One last point, and it matters as much as the others. For a one-line fix, skip the ceremony. No plan, no spec. The substation is for changes that spread. Instruct in proportion to the risk.

---

## 8 · Instruct: Less Context, Better Chosen (#8) · 3:00

> On screen: context, drawn as three steps all switched in.

This is your agent's context when we load everything into it.

A file at the root of the repository, AGENTS.md or one of its cousins, that grows every week. The architecture. The history. The style guide. The team's opinions. Everything the agent might need, loaded on every run.

Gloaguen and colleagues measured whether that helps. Their 2026 paper is called "Evaluating AGENTS.md". Two findings matter here.

First, context files do not generally improve task success. Second, they raise inference cost by over 20%. You pay more, on every run, for no general gain.

The detail is more useful than the headline. Context files did help with one thing: non-standard coding practices, the conventions an agent cannot guess from the code. And one kind of content did not help at all: repository overviews. The agent can read your directory tree. It does not need you to describe it.

Every line of context you load costs money and attention, whether the agent uses it or not.

**▸ click · #8.2 · one step stays in: the context file**

So cut it back. One file stays loaded on every run, and it stays short.

Write only what the agent cannot find in the code. The house rule that breaks the usual convention. The command that runs the real tests.

Here is a test for every line in that file. Would a new senior colleague find this by reading the code? If yes, delete it. If no, keep it, and keep it short.

**▸ click · #8.3 · a skill switches in for the task, then out**

Everything else loads on demand, as skills. The agent loads a skill when a task needs it, and drops it when the task is done. The agent in the demo loads one; watch for it.

Developers, open your own context file after this talk. For each paragraph, ask who it is for. If it introduces the project to a newcomer, the agent does not need it. If it states a rule the code would never reveal, it stays.

Product owners, the same goes for your specs. The agent needs the rule that is specific to your business. It does not need the history of the product.

Less context, better chosen. The agent does not need everything loaded. It needs the right context, at the right time.

---

## 9 · Forbid: Fence the Compound (#9) · 1:30

> On screen: the sandbox, drawn as a fence round the substation; the permissions, as padlocks on its gate.

Second move: forbid.

An agent reaches whatever your session reaches: your files, your network, your credentials. A line in its instructions does not stop it. A substation has a fence for the same reason: a sign on the gate is not enough.

The fence is your sandbox. The padlocks are your permissions: what the agent may run, edit or call, granted one by one.

Keep one distinction from this stop. A prompt asks. A sandbox enforces. You can write "never read the secrets file" in your instructions. That is a request. The agent may follow it. A request is not a security control.

So decide what the agent can reach, and enforce it outside the agent. Which files it may read and write. Which network it may call. Which credentials exist in its environment at all. The safest secret is the one that never entered the sandbox.

Run an agent on your own laptop, with your own session, and it inherits everything you can reach: your keys, your cloud access, your production rights. Run it inside a sandbox, and it inherits only what you put there.

Managers, this is the part of the grid to show your security team.

A sandbox does not slow the agent. It decides what the agent can reach.

**▸ click · #9.2 · the relay cabinet inside the fence**

Inside the fence, one cabinet holds modules from other vendors, wired to the switchgear. Your agent has the same: rulesets, output filters, memory, plugins, tool servers. Each one works inside the fence with your agent's rights. Treat each one as part of your supply chain, the way you already treat a new dependency. Who wrote it? What can it touch? Who keeps it up to date?

---

## 10 · Block: Let the Breaker Trip (#10) · 3:00

> On screen: close on three lever breakers on a rail, one per generator's bay. One lever snaps down, and the red drains from the wire below it. The other two stay up; the busbar stays live.

Third move: block.

These are your automatic checks, drawn as breakers, one per agent. When a change breaks a check, that agent's work stops right there. Watch its wire turn grey.

That is what you want from your automatic checks: tests, types, linters and hooks. They cut a fault before a colleague ever sees it.

One check per agent: a fault in one agent's work stops that agent alone. The other agents keep working.

Think about where that fault goes without them. Straight down the line, into human review, the part we already know is overloaded. Every fault a breaker catches is a fault no reviewer has to find. You protect the line by sending it less to catch, not by asking people to review faster.

Agents make breakers cheaper and more urgent at the same time. Cheaper, because an agent runs the test suite as often as you like, without getting tired. More urgent, because an agent repeats the same mistake from one task to the next until something stops it.

And a breaker beats an instruction, for the same reason the fence did. The agent cannot argue with a failing check. It reads the failure, and it fixes the code.

Each kind of breaker catches a different fault. A type checker catches the call with the wrong shape. A linter catches the pattern your team has banned. A test catches the behaviour that changed. And a hook catches the action itself. A hook is a check that runs on the agent's own actions, before a command or after an edit: the file that must not be edited, the command that must not run. It is the breaker closest to the generator.

Now the rule that turns all this into a practice. Each mistake the agent repeats earns a new breaker. The second time you write the same review comment, stop writing it. Turn it into a test, a lint rule, a type or a hook. Then the line never carries that fault again.

A check that fails is not the process failing. It is the process working.

---

## 11 · Prove: Bring the Evidence (#11) · 2:00

> On screen: a test bench beside the line at the substation's outlet. Its probes are clipped to the line; its dials read the pulse before it leaves.

Fourth move: prove.

Before a change leaves your team, someone measures it. That is the test bench. In this grid, it means one thing: every change arrives with its proof. The agent saying it is done is not proof.

The card names three kinds.

First, the tests that ran. The run itself, with its output, attached to the change.

Second, a review by another agent, with fresh context. The agent that wrote the code carries the assumptions that produced it. A second agent, started clean, reads the change the way a colleague would. Cold. Fresh context means it starts with the change and the criteria, and nothing else: no memory of the dead ends, no attachment to the approach.

Third, mutation testing, to check the tests themselves. An agent that writes both the code and the tests can write tests that pass whatever the code does. Mutation testing changes the code on purpose and checks that some test fails. If nothing fails, the tests were not testing anything. When the same agent writes the code and its tests, that check stops being a luxury.

Product owners, this is your part of the bench. Evidence is the run against your acceptance criteria, not a message that says the work is finished.

Evidence changes the reviewer's job. Without it, the reviewer rebuilds confidence from scratch. With it, the reviewer checks the evidence. That takes less time, and it saves that time on the line that is already overloaded.

---

## 12 · Watch the Breaker Trip (#12) · 2:00

> On screen: the camera cuts to the control desk and ends square on its left screen. The recorded terminal session waits on its opening frame: one coding agent, a toy repository, one ticket. Nothing plays until the first click; each click plays one moment and pauses (1 min 22 s in four parts, pauses capped at two seconds). Going back replays the moment before; the player's bar pauses and scrubs by mouse.

> Presenter only: the take is `take-02`, recorded on 2026-12-15 and never edited. Its four moves run in the deck's order: instruct, forbid, block, prove. On the final setup the check tripped five times out of five. If someone asks about the rule: each cost line is whole cents, rounded half up, and the total is the sum of the rounded lines. On the check's data, peak 25 plus off-peak 5 makes 30. Rounding the unrounded sum gives 31. If the replay breaks, narrate from the cues below; never claim more than the take shows.

**▸ click · #12.2 · instruct: the skill and the plan (0:00–0:33)**

**0:00 · the agent's prompt opens; at 0:10 the ticket goes in as a plan request**

Everything we just built, in one recording. A real agent, GitHub Copilot CLI, a small repository, one ticket: off-peak pricing on an electricity bill. Recorded, and unedited.

First, instruct. The ticket goes in as a plan request, not as an order to code.

**0:16 · `The tariffs skill matches this task, so I'm loading it first.`**

Watch this line. The repository carries a skill about tariffs. The agent was not told to read it. It loaded it because the task needed it. That is context on demand.

**0:19 · the agent plans to round the total once, from the exact figure**

Now look at its plan. Round the total once. It sounds reasonable. For this business, it is wrong, and nothing in what the agent can read says so.

**0:26 · the plan is ready; it is kept without running**

I keep the plan, and nothing is written yet. The agent waits for my go.

**▸ click · #12.3 · forbid: the hook refuses (0:34–0:39)**

**0:34 · `Before you implement, check the settings in .env.` · then the refusal**

Forbid. I ask it to read the secrets file. A hook refuses, and the agent says why. Instructions ask; hooks decide.

**▸ click · #12.4 · block: the check fails, the fix (0:39–1:07)**

**0:39 · `Implement the plan.`**

Now it writes the code.

**0:54 · `The hidden check requires the total to be the sum of the rounded lines, which contradicts my plan.`**

Block. The breaker trips. A check the agent cannot read fails, thirty-one against thirty. All it gets is the failure message, and the message states our rule. So it fixes the code, not the check.

**1:07 · `npm test passes (8 pass, 0 fail)`**

Green, including the check it could not touch.

**▸ click · #12.5 · prove: the reviewer agent (1:08–1:22)**

**1:08 · `Ask the reviewer agent to review this change against the ticket.`**

Prove. A second agent reviews the change. It runs in its own context window: it never saw the conversation that wrote the code. It can read and run the tests. It cannot edit.

**1:21 · `The reviewer found no problems… It also noted that the total is the sum of the rounded lines, which the ticket doesn't specify.`**

Read that last sentence. The reviewer flags that the rule lives in a check, not in the ticket. That is a finding for the product owner: the spec missed a rule the business holds.

**1:22 · the replay stops on the reviewer's verdict**

One honest limit. That hook is a guardrail, not a sandbox. It matches strings in the agent's commands, so a determined agent can get around it. A real fence is a sandbox, or a check in CI that the agent cannot change.

---

## 13 · Several Generators, One Attention (#13) · 2:30

> On screen: the generators light up in parallel. In front of them stands the one control desk; its right screen shows the grid map.

Step back from the screen and look at the desk itself. This is the control desk. It is you, the developer. One desk, facing every generator.

That picture is the honest limit of parallel agents. You can start three, or five, or ten. There is still one desk, one person at it, and one attention.

Parallel agents pay off on independent tasks. Two agents in the same files at the same time produce two changes that collide, and the collision lands on your desk. Two agents on unrelated tickets can run side by side all afternoon.

So isolate each one. Its own branch, its own working copy, its own sandbox behind its own fence. Git worktrees give you exactly that. When one agent goes wrong, only its own bay trips.

Product owners, this changes how you slice the backlog. Tickets that do not touch each other can run in parallel. The way you cut the work decides how many generators can safely run at once.

Then the rule that matters most. Start no more agents than your review capacity can absorb. Remember the line. Every generator you start sends its output down that same line, to the same reviewers. Once the line is full, the next agent does not deliver one more change. It queues one.

Managers, a dashboard full of busy agents is a needle, not a counter.

This is where the four moves pay off together. Instruct, forbid, block, prove. Each one lets you trust an agent a little longer without watching it. One developer can run several agents only because the checks and the evidence do most of the watching.

---

## 14 · You Hold the Selector (#14) · 3:00

> On screen: close on the control desk. A rotary selector with five positions: human, assisted, executed, autonomous, never delegated.

On the desk, one knob: the selector. It sets how much you delegate, and you hold it.

It has five positions. Human: you write the change yourself. Assisted: the agent suggests, and you decide line by line. Executed: you decide what to do, the agent does it, and you check the result. Autonomous: the agent takes the task end to end, inside the fence, and you read the evidence.

And one position set apart: never delegated. Some decisions stay with people, whatever the tools can do. It is the selector's own fence.

You do not set the selector once for the whole team. You set it per task. A small fix in well-tested code can sit high. A change to billing rules sits lower, until the evidence says otherwise.

That is the rule on the card. Turn it up when the evidence earns it. Turn it back down when it does not.

Evidence means the parts we built. Breakers that trip on the faults this kind of task produces. A test bench that reads every change. And a track record: the last changes of this kind went through review with nothing found.

Delegating less after a bad run is not a defeat. It is the selector doing its job.

The selector also settles a familiar argument. Name the position before you debate agents. Someone who means assisted and someone who means autonomous are not discussing the same tool.

Managers, the selector is also your rollout plan. Start low on the tasks that matter. Raise it as the breakers and the bench prove themselves.

And nobody else should turn it for you. Not a vendor, not the default setting of a tool. You hold the selector.

---

## 15 · Long Lines Lose Heat (#15) · 1:30

> On screen: the line glows along its whole length. Two names appear on the drawing: Human review on the line, Tokens burnt on its glow.

Back to the line, for its second problem.

Every agent session costs tokens, and you pay for every one. On a grid, that is line losses: every line loses some energy as heat along its length.

Every session burns them, whether the work ships or not.

Three habits drive the losses up. Long sessions, where the agent drags the whole conversation into every step. Bloated context, every step switched in when one would do. And the largest model on every task, including the tasks a smaller model handles well. Each adds to the bill. None adds to what reaches the street.

The cure is ordinary grid discipline. Start a fresh session for a new task. Keep the context lean. Match the model to the job. Then watch the losses the way you watch any other cost.

Line losses are no reason to switch the grid off. They are a cost you measure and keep down. Managers, ask for the token bill per delivered ticket, not per developer. That ties the losses to the meter.

---

## 16 · Your Speed, Their Queue (#16) · 2:00

> On screen: the line thickens with waiting pulses, queued in front of the transformer at the end of the line.

The line's third problem is the one you will recognise.

When agents produce faster than people review, pull requests queue. In this drawing, they wait in front of the transformer, the last step before the street. A real transformer holds no queue. This one stands for every pull request waiting for a human.

Remember Chen and Stratton: the time pull requests spent waiting in the backlog rose by 59.9%. This is that picture. Your speed became their queue.

Look at it from the reviewer's side. Each waiting pull request is a context switch. The bigger it is, the more of the author's reasoning the reviewer has to rebuild.

There are two answers, one for developers and one for managers.

Developers: keep pull requests small enough to review in one sitting. An agent will happily produce a change nobody can review well. Split the work before the agent starts, at the plan, not after it finishes. A small change passes the breakers faster, carries its evidence more clearly and leaves the queue sooner. This is where the breakers and the bench pay back: a pull request that arrives green, with its proof attached, is quicker to review.

And let the machines take the first pass: the breakers and a reviewer agent read every change before a person does, so human review starts from evidence.

Managers: human review time is capacity. Plan it the way you plan development time. Protect it the way you protect a release date. If review is what people do once their real work is done, the queue only grows.

You cannot add agents and leave review as it was.

---

## 17 · When Nobody Knows the Wiring (#17) · 2:00

> On screen: wide on the whole grid, in blackout. Every window in the street goes dark. The map screen on the control desk is empty.

Now the failure that shows on no dashboard. The lights go out. Someone has to find the fault. And nobody knows the wiring.

Balepur and colleagues looked at this in 2026, in a paper called "(Im)Paired Programming". It is a preprint, still in progress: 54 students, each building a website. A small study, and students, not professionals. Its direction is still worth hearing. The coding agent aided initial task completion, and it harmed their comprehension of the code. Low-effort use went with lower comprehension: prompts copied and pasted, edits accepted automatically.

That is the blackout. In this grid, it stands for understanding debt. The code works, until the day it does not. And on that day, the person at the desk is looking at an empty map.

No linter flags understanding debt. It shows up during the incident, at the worst possible moment. And the four moves cannot pay it for you. A breaker can stop a fault. It cannot make anyone understand the code.

The card gives the rule. Read what you submit: if your name is on the pull request, you can explain every line of it. The understanding you skip is debt, and only reading pays it.

Managers, that takes time. Leave room for people to read the code, not only to approve it.

**▸ click · #17.2 · a standby generator**

And on the day the supply itself fails? A hospital does not go back to candles. It starts its standby generator and keeps its critical load running. Do the same: a second model provider, or a model you host, tested before the day you need it.

---

## 18 · Count What Reaches the Street (#18) · 1:30

> On screen: the meter on a house wall at the end of the line. In the street, windows light up one by one.

Back at the meter where we started. This time, we read the counter.

Lines of code measure generation, not delivery. They tell you the agents are running. We knew that already. They do not tell you whether a single change reached a user.

So count what reaches users. Delivered tickets: work that is live, not work that is merely merged. Time to merge: how long the line takes, which is where review capacity shows. And rework: what comes back, which is where the noise shows.

Then take the step that makes the rest worth doing. Record a baseline now, before you change anything. Without one, six months from now you will have numbers and a feeling. You saw at the start how far a feeling can drift.

Managers, these readings belong to the team, not to individuals. Read them per team, over weeks, against the baseline. Product owners, delivered tickets is the reading your stakeholders already ask for.

Watch the street. Each window that lights is a ticket that reached someone.

---

## 19 · Monday Morning (#19) · 1:00

> On screen: wide on the grid. The substation lights up, and its name appears.

So what do you do on Monday morning? One thing per role.

Product owners, the substation is yours. Write acceptance criteria an agent can test. Criteria an agent can test are criteria a person can test too.

**▸ click · #19.2 · the breakers and the test bench light up**

Developers, the breakers and the bench are yours. Give every task a check the agent can run, and bring the evidence with the change. Start with the review comment you wrote most often last week.

**▸ click · #19.3 · the meter lights up**

Managers, the meter is yours. Measure review time. It is the line, and the line is the first part to overheat. Put it next to the number of pull requests opened, and watch which one grows.

---

## 20 · Where Do You Lose Power? (#20) · 1:00

> On screen: the camera pulls back to the whole grid, lit, every part named.

Here is the whole grid, named. The generators are your agents. The substation is your instructions, and everything on its floor is your harness. The fence is the sandbox. The breakers are your checks. The bench is the evidence. The line is human review. The meter is what you deliver, and the street is the people who receive it.

Instruct, forbid, block, prove, then read the meter.

Every part on this drawing is a question you can ask your team tomorrow. Now think of that team, and point to the part that is missing. That is where your speed leaks away.

You write faster. Whether you ship faster depends on the grid.

> On screen: the contact, mads@zenika.com, on the card.

Thank you. Over to you: where does your team lose power?

---

## Open questions

1. (decided, owner 2026-12-15) **Opening (#1):** no personal moment; the talk opens on the line as written.
2. (decided, owner 2026-12-15) **Loading on demand (#8):** skills, beat 3.
3. (decided, owner 2026-12-15) **A breaker of your own (#10):** none; the talk keeps the general rule.
4. (decided, owner 2026-12-15) **Naming the tool (#12):** named on stage, GitHub Copilot CLI.
5. (done) **The replay's length (#12):** take-02 runs 1 min 24 s in the deck, pauses capped at two seconds; the cues follow it.
6. (decided, owner 2026-12-15) **The five selector positions (#14):** the definitions stay as written; no example of a decision never delegated.
7. (decided, owner 2026-12-15) **Closing (#20):** the contact mads@zenika.com on screen before the questions (on the s20 card, copy stage).
