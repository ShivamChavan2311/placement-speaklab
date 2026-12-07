import { stages, type Question } from './grammar.ts';
const sets=[
`The box of cables ___ in the lab.|is|are|Box is singular.
We need ___ umbrella for the outdoor stall.|an|a|Umbrella starts with a vowel sound.
Submit your slides ___ 2 p.m. at the latest.|by|until|By states a deadline.
The mentor spoke ___ to the students.|clearly|clear|Clearly describes how the mentor spoke.`,
`When the screen froze, we ___ a new user.|were adding|are adding|Were adding describes the ongoing past action.
___ designed the new logo?|Who|Where|Who asks for the person.
The laptop has ___ repaired.|been|being|Perfect passive uses have or has been plus a participle.
If we ___ a budget, we would buy another sensor.|had|will have|The past form introduces the hypothetical condition.`,
`Which rewrite makes the request precise?|Please send slide 3 by 10 a.m.|Please do the needful.|Specify the action and time.
What phrase naturally goes with “concern”?|raise a concern|make a concern|Raise means bring it to attention.
Which reply engages with a cost argument?|I see the cost issue. Could a smaller pilot help?|I disagree with everything.|It names the argument and proposes a focused response.
Which phrase asks about an upcoming response politely?|Could you share the expected timeline?|Reply immediately.|Ask for the relevant information courteously.`];
export const checkpoints = stages.flatMap((stage,i)=>[
 {id:'grammar-check-'+i,stage,type:'Grammar',title:stage+' grammar checkpoint',questions:sets[i].split('\n').map((line,j):Question=>{
   const [prompt,answer,alt,feedback]=line.split('|');
   return { id:'check-'+i+'-'+j,prompt,answers:[answer],options:j%2?[alt,answer]:[answer,alt],feedback };
 }),activity:''},
 {id:'speaking-check-'+i,stage,type:'Speaking',title:stage+' speaking checkpoint',questions:[],activity:['check-routine','check-explain','check-panel'][i]}
]);
export const diagnostic = {id:'diagnostic',title:'Placement diagnostic',questions:checkpoints.filter(c=>c.type==='Grammar').flatMap(c=>c.questions.filter((_,i)=>i<2)),activity:'diagnostic-voice'};
export const mockSteps = ['intro','project','follow-up','gd-points'];
export const assessmentScenes = [
 ['check-routine','Foundation speaking checkpoint','A new student asks how you organise coursework. Explain two habits and ask which one they would try.','Include a time phrase; Speak in complete sentences; End with a specific question.'],
 ['check-explain','Application speaking checkpoint','Your lab device failed during a demonstration. Explain the timeline, the workaround and one measure of success.','Make the order clear; Describe your own action; Give evidence that the workaround helped.'],
 ['check-panel','Placement speaking checkpoint','A panel questions whether a student feedback survey represents the whole campus. Acknowledge the concern and propose a better sample.','Answer the exact concern; Explain a limitation; Give a practical next step.'],
 ['diagnostic-voice','Diagnostic speaking self-review','Introduce yourself and explain one task you contributed to in college. Use up to 60 seconds.','I can speak in complete thoughts.; I give a concrete example.; I can finish with a clear takeaway.']
];
