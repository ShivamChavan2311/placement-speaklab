import { stages } from './grammar.ts';
export const vocabGroups = ['Idioms','Phrasal verbs','Professional phrases','Collocations'];
const text = [
`break the ice|make a first conversation feel easier|Before the GD, I asked a light question to ___.|Good for introductions and networking.
hit the nail on the head|identify the exact issue|You ___ when you said we were testing the wrong file.|Strong praise in a casual discussion.
under the weather|feeling a little ill|I’m ___, so I may join the review remotely.|A gentle explanation among colleagues.
bite the bullet|face something difficult you have put off|I decided to ___ and ask for detailed feedback.|Casual and usually about an unpleasant step.
let the cat out of the bag|reveal a secret|Try not to ___ about the surprise farewell.|Casual; use only for low-stakes secrets.
a piece of cake|very easy|Once the driver was installed, setup was ___.|Casual; can sound dismissive about someone else’s work.
burn the midnight oil|work late into the night|We had to ___ to finish the poster.|Often describes studying or finishing a deadline.
kill two birds with one stone|achieve two things with one action|We can ___ by testing the demo during the practice talk.|In formal writing, “solve two problems at once” is plainer.
speak of the devil|said when someone just mentioned arrives|“___! We were just discussing your design.”|Playful; use with people who will understand the joke.
the ball is in your court|it is your turn to decide or act|I’ve shared the options, so ___.|Can sound abrupt; name the action in formal handoffs.
jump on the bandwagon|follow a popular trend|We shouldn’t ___ until we’ve tested whether the tool fits.|Often implies following without enough thought.
a blessing in disguise|an apparent setback with an unexpected benefit|The cancellation was ___: it gave us time to retest.|Use after the benefit becomes clear.
cut corners|lower quality or skip safeguards to save effort|We cannot ___ on the safety check.|Usually expresses criticism.
costs an arm and a leg|is very expensive|The licensed tool ___, so we tested an open-source option.|Informal; give a price in budget discussions.
once in a blue moon|very rarely|Our lab closes early ___ when maintenance is due.|Informal frequency; state dates when relevant.
burn bridges|damage a relationship you may need later|Explain why you’re leaving so you don’t ___.|Often used in career advice.
hit the books|study hard|After class I’ll ___ for the aptitude test.|Casual student talk.
bite off more than you can chew|take on more than you can manage|Starting three prototypes at once might mean you ___.|Informal; often used as a warning.
spill the beans|reveal what was meant to stay secret|Don’t ___ about the award before Friday.|Informal; similar to letting the cat out of the bag.
go the extra mile|make more effort than expected|Our mentor chose to ___ and review one more rehearsal.|Use with an example of what the extra effort was.
under the gun|under intense pressure|We were ___ when the submission deadline moved earlier.|Informal; “under pressure” works in most settings.
through thick and thin|during good and difficult times|The club volunteers stayed together ___.|Stronger than “through a busy week.”
up in the air|still undecided|Our internship dates are still ___.|Name when the decision is due in formal updates.
throw in the towel|give up after trying|Before we ___, let’s try the offline setup.|Casual; can sound dramatic for a small problem.
a penny for your thoughts|a playful way to ask what someone is thinking|You’ve been quiet for a while. ___?|Best with peers in private conversation.
add fuel to the fire|make a difficult situation worse|Public blame will only ___.|Often used about arguments or tension.
put all your eggs in one basket|rely on a single option and risk losing everything|Keep a fallback so you don’t ___.|Useful in informal planning; name the main risk too.
blow off steam|release stress or frustration|After the hackathon we went for a walk to ___.|Casual; use for healthy ways to unwind.
let sleeping dogs lie|avoid raising an old issue that currently causes no trouble|The minor argument is settled, so let’s ___.|Use with minor issues; report unresolved serious risks.
in the same boat|facing the same difficulty|Both teams lost internet access, so we’re ___.|Useful for acknowledging a shared problem.`,
`follow up|contact someone again about an earlier matter|I’ll ___ with the coordinator after lunch.|Use follow up with a person or on a task.
look into|investigate|Could you ___ the missing registration?|Name the issue so the request is specific.
carry out|perform a planned task|We’ll ___ a test on two devices.|Common with tests, plans and surveys.
set up|arrange or configure|I’ll ___ the projector before the talk.|Use set it up with a pronoun.
put off|postpone|We had to ___ the demo until Friday.|Use postpone in formal notices.
bring up|introduce a topic|I’ll ___ the equipment shortage during the meeting.|Use for a topic you want to discuss.
hand over|transfer responsibility or possession|I’ll ___ the test checklist before I leave.|Name the recipient in handoff messages.
write down|make a written note|Please ___ the room number.|Write it down uses the separable pattern.
fill in|complete missing information in a form|Please ___ the contact details before submitting.|Fill out the form is another natural expression.
find out|discover information|I’ll ___ who manages the lab booking.|Follow with a fact or an indirect question.
figure out|understand or solve|Can we ___ why the upload failed?|Everyday spoken English; identify is more formal.
work out|solve or reach a practical arrangement|We need to ___ a rehearsal schedule.|Also means exercise in a different context.
point out|draw attention to something|I’ll ___ the error before we resubmit.|Keep the tone factual when correcting a colleague.
go over|review together or carefully|Could we ___ the slides before the demo?|Useful when asking for a review.
look over|examine briefly|Can you ___ this email before I send it?|Usually lighter than a full review.
try out|test something by using it|We’ll ___ the new layout with volunteers.|Often used before adopting a tool.
rule out|exclude a possibility|We checked the cable to ___ a loose connection.|State what evidence let you exclude it.
back up|make a safety copy|Remember to ___ the files before the update.|Can also mean support a claim with evidence.
break down|divide a task or idea into parts|Let’s ___ the task into three steps.|Specify parts if explaining a process.
come up with|think of or produce an idea|Can you ___ an offline fallback?|Often followed by idea, plan or alternative.
take on|accept a task or responsibility|I can ___ the final review.|Clarify your availability before accepting.
take over|assume control from someone else|Who will ___ the demo if I lose my connection?|Useful in contingency planning.
keep up with|remain at the same pace as change|We read release notes to ___ the changes.|Name what is changing.
catch up on|complete work or gain information you missed|I’ll ___ the meeting notes tonight.|Use on for material and with for a person.
check in|make brief contact to see how things are going|I’ll ___ with you before the deadline.|With identifies the person.
call off|cancel a planned event|We may have to ___ the session if the hall closes.|Stronger than put off, which means postpone.
look forward to|feel pleased about something in the future|I ___ hearing from you.|Use a noun or -ing after to.
get back to|respond to someone later|I’ll ___ you by Thursday.|Give a time if you can commit to it.
reach out|contact someone|You can ___ to the coordinator for help.|Contact is often shorter in formal messages.
sum up|give the main points briefly|Could you ___ the discussion in two sentences?|Useful for a final speaker in GD.`,
`thank you for your time|show appreciation after a conversation|Before leaving, I said, “___.”|Suitable in an interview or follow-up email.
could you clarify|ask someone to make a point clearer|___ which version you want us to test?|Specify the missing detail.
may I ask|introduce a polite question|___ how the training is structured?|Often fits questions to a panel.
to confirm|signal that you are checking an agreement|Just ___, we’re meeting on Friday at nine.|Repeat the exact time and action.
my understanding is that|present your interpretation for verification|___ the report goes to the mentor first.|Invite correction when the process is unclear.
from my perspective|mark a statement as your view|___, access is the main issue.|Follow with the reason for your view.
I see your point|acknowledge someone’s argument|___ about the budget, but the delay also matters.|State which part you heard.
I agree up to a point|signal partial agreement|___: the pilot helped, but the sample was small.|Name the part you accept and the limit.
could we consider|propose an option politely|___ a smaller trial before the full launch?|Use for options the group can decide on.
building on that|add to a previous speaker’s idea|___, we could test it with one class first.|Mention the idea you are extending.
the main takeaway is|introduce the most important conclusion|___ that the offline mode works.|Use one clear takeaway.
the next step is|name the immediate action|___ to check the error logs.|Include the owner when possible.
I’m responsible for|name the work you own|___ input validation and testing.|Follow with a specific deliverable.
I contributed by|show the action you took|___ writing the test cases.|Use an -ing phrase after by.
one example is|introduce supporting evidence|___ the trial we ran with five classmates.|Use a case that actually supports the claim.
the reason is that|state why something happened or is proposed|___ we only had one working board.|Avoid repeating because after that.
as a result|state a consequence|The lab closed early. ___, we moved our test online.|Place it before the outcome.
in the meantime|describe what to do while waiting|The key arrives tomorrow. ___, I’ll test offline.|Name the waiting period explicitly when needed.
on track|progressing as planned|We’re ___ to finish by Wednesday.|Use a date or milestone to define the plan.
at risk|in danger of failing or slipping|The Friday deadline is ___ because the API is down.|Name the cause and a fallback.
out of scope|outside the work agreed for now|Payment is ___ for this prototype.|Explain scope in terms of the current milestone.
for your review|signal that feedback or checking is requested|I’ve attached the revised plan ___.|Say when feedback would help.
please let me know|request an update or response politely|___ if the slot works for you.|Add the specific information you need.
I’ll keep you updated|promise further progress information|___ as we check the failed tests.|Give the next update time if possible.
I’m happy to help|offer assistance|___ with the rehearsal if you need a reader.|Name the kind of help you can give.
what would you suggest|invite a recommendation|___ as the first test case?|Useful in mentoring conversations.
could you walk me through|ask someone to explain a sequence|___ the approval process?|Use when asking for steps or reasoning.
I’d like to add|join the discussion with an extra point|___ one example from our campus.|Keep the added point short.
to put it simply|introduce a plain-language restatement|___, the app reminds students when classes change.|Then actually remove unnecessary jargon.
in summary|signal a brief conclusion|___, we agree on a pilot but need a budget cap.|Use for synthesis, not repetition of every detail.`,
`meet a deadline|finish by an agreed time|We reduced scope to ___.|Use meet the deadline for a specific deadline.
make a decision|choose an option|The committee will ___ by Friday.|Use make, rather than do, with decision.
take responsibility|accept ownership for an action|I’ll ___ for sending the notes.|Name what you own after for.
raise a concern|bring up a potential problem|I want to ___ about data quality.|Give evidence instead of only expressing worry.
deliver a presentation|give a talk to an audience|I’ll ___ at the showcase.|Give a presentation is also natural.
gain experience|develop skill through practice|I joined the club to ___ in testing.|Use experience in something.
make progress|move toward a goal|We expect to ___ once we have the test account.|Add a milestone if you can measure progress.
set a goal|choose a specific result to work toward|Let’s ___ for this week’s rehearsal.|Use a goal you can check.
give feedback|offer information to help someone improve|Could you ___ on the project explanation?|Give feedback on a specific part.
receive feedback|get comments or advice|We’ll ___ after the trial.|Feedback is generally uncountable.
run a test|perform a test|Let’s ___ before sharing the link.|Name the condition being tested.
collect data|gather information for analysis|We’ll ___ from each lab group.|Describe what data you need.
draw a conclusion|reach a judgment based on evidence|We need a larger sample before we ___.|Avoid drawing a broader conclusion than the evidence allows.
solve a problem|find a way to remove a difficulty|We can ___ by checking which step fails.|Name the problem before the solution.
reach an agreement|arrive at a shared decision|We hope to ___ by the end of the call.|Use on for the subject of the agreement.
schedule a meeting|arrange a meeting time|Could you ___ with the placement team?|Include purpose and time when inviting people.
attend an interview|go to a job interview|I’ll ___ on Tuesday morning.|Attend takes a direct object.
share an update|tell others the latest information|I’ll ___ after the final test.|Useful for stand-ups and team messages.
review a document|read and check a written file|Please ___ before approving the change.|Specify what to look for.
identify a risk|recognize a possible problem|We’ll ___ before choosing an approach.|Say risk of what.
track progress|monitor work toward a goal|We use the board to ___.|Define a metric or milestone.
test a hypothesis|check an explanation with evidence|We changed one input to ___.|Say what would support or contradict it.
provide evidence|give facts supporting a claim|Could you ___ for the result?|Bring numbers or an observed example.
support a claim|give reasons or evidence for a statement|Use the test results to ___.|Connect the evidence directly to the claim.
state a preference|say which option you favor|Each participant can ___ before we vote.|Explain the reason if the choice affects others.
address a concern|respond to an issue someone raised|The revised plan will ___ about accessibility.|Show exactly what changes.
ask a question|request information|I’d like to ___ about the learning plan.|Use about to introduce the topic.
offer a suggestion|propose an idea for consideration|May I ___ for the next workshop?|Useful when you do not own the decision.
take notes|write down important information|Could you ___ during the discussion?|Specify decisions and actions when taking meeting notes.
follow a procedure|perform the ordered steps of a process|Please ___ when resetting the equipment.|Name the approved instructions when several exist.`
];
export const vocabulary = text.flatMap((group,g)=>group.split('\n').map((row,i)=>{
 const [term,meaning,practice,note]=row.split('|');
 return {id:'v'+(g+1)+'-'+(i+1),term,meaning,note,practice,example:practice.replace('___',term).replace(/^([\p{Ll}])/u,s=>s.toUpperCase()),answer:term,group:vocabGroups[g],stage:stages[g===0||g===2?2:1],origin:g===0?'adapted':'newly authored',source:g===0?'FinalBook.docx · Idioms & Phrases, pp. 90–93':''};
}));
